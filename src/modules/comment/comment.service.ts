import { inject, injectable } from "tsyringe";
import { CONTAINER_TOKENS } from "../../lib/constants/di-tokens.constants.js";
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from "../../lib/error/exception.error.js";
import type { CommentRepository } from "./comment.repo.js";
import type { PostRepository } from "../post/post.repo.js";
import type { CreateCommentDto, UpdateCommentDto } from "./comment.dto.js";
import commentError from "./comment.error.js";
import AppError from "../../pkg/error/error.js";

@injectable()
export class CommentService {
  constructor(
    @inject(CONTAINER_TOKENS.repositories.commentRepository)
    private readonly commentRepository: CommentRepository,
    @inject(CONTAINER_TOKENS.repositories.postRepository)
    private readonly postRepository: PostRepository,
  ) {}

  create = async (createCommentDto: CreateCommentDto) => {
    const { content, postId, userId } = createCommentDto;
    const post = await this.getActivePost(postId);
    if (!post.allowsComments) {
      throw new BadRequestException(commentError.commentsDisabled);
    }

    const comment = await this.commentRepository.create({
      content,
      postId,
      userId,
      reactionCounts: 0,
      isDeleted: false,
    });

    if (!comment) {
      throw new AppError(commentError.commentCreationFailed, 500, false);
    }

    const countUpdate = await this.postRepository.adjustCommentCount(postId, 1);
    if (countUpdate.matchedCount === 0) {
      await this.commentRepository.softDeleteById(comment._id);
      throw new NotFoundException(commentError.postNotFound);
    }

    return comment;
  };

  listByPostId = async (postId: string) => {
    await this.getActivePost(postId);
    return this.commentRepository.listActiveByPostId(postId);
  };

  getById = async (commentId: string) => {
    const comment = await this.getActiveComment(commentId);
    await this.getActivePost(comment.postId.toString());
    return comment;
  };

  update = async (updateCommentDto: UpdateCommentDto) => {
    const { commentId, userId, content } = updateCommentDto;
    const comment = await this.getActiveComment(commentId);
    await this.getActivePost(comment.postId.toString());

    if (comment.userId.toString() !== userId) {
      throw new ForbiddenException(commentError.forbidden);
    }

    const updatedComment = await this.commentRepository.update(
      { _id: commentId, isDeleted: false },
      { content },
    );
    if (!updatedComment) {
      throw new NotFoundException(commentError.commentNotFound);
    }

    return updatedComment;
  };

  softDelete = async (commentId: string, userId: string) => {
    const comment = await this.getActiveComment(commentId);
    const post = await this.postRepository.findById(comment.postId);
    if (!post) {
      throw new NotFoundException(commentError.postNotFound);
    }

    if (
      comment.userId.toString() !== userId &&
      post.userId.toString() !== userId
    ) {
      throw new ForbiddenException(commentError.forbidden);
    }

    const deletedComment = await this.commentRepository.softDeleteById(
      commentId,
    );
    if (!deletedComment) {
      throw new NotFoundException(commentError.commentNotFound);
    }

    const countUpdate = await this.postRepository.adjustCommentCount(
      comment.postId,
      -1,
    );
    if (countUpdate.matchedCount === 0) {
      throw new NotFoundException(commentError.postNotFound);
    }

    return deletedComment;
  };

  private getActiveComment = async (commentId: string) => {
    const comment = await this.commentRepository.findById(commentId);
    if (!comment || comment.isDeleted) {
      throw new NotFoundException(commentError.commentNotFound);
    }

    return comment;
  };

  private getActivePost = async (postId: string) => {
    const post = await this.postRepository.findById(postId);
    if (!post || post.isDeleted) {
      throw new NotFoundException(commentError.postNotFound);
    }

    return post;
  };
}