import type { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { CONTAINER_TOKENS } from "../../lib/constants/di-tokens.constants.js";
import { successResponse } from "../../lib/utils/response/success.response.js";
import type { CommentService } from "./comment.service.js";

@injectable()
export class CommentController {
  constructor(
    @inject(CONTAINER_TOKENS.services.commentService)
    private readonly commentService: CommentService,
  ) {}

  createComment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const comment = await this.commentService.create({
        ...req.body,
        postId: req.params.postId as string,
        userId: req.user?.id as string,
      });
      successResponse({
        res,
        data: comment,
        message: "Comment created successfully",
        status: 201,
      });
    } catch (err) {
      next(err);
    }
  };

  getPostComments = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const comments = await this.commentService.listByPostId(
        req.params.postId as string,
      );
      successResponse({ res, data: comments, status: 200 });
    } catch (err) {
      next(err);
    }
  };

  getComment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const comment = await this.commentService.getById(
        req.params.commentId as string,
      );
      successResponse({ res, data: comment, status: 200 });
    } catch (err) {
      next(err);
    }
  };

  updateComment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const comment = await this.commentService.update({
        ...req.body,
        commentId: req.params.commentId as string,
        userId: req.user?.id as string,
      });
      successResponse({
        res,
        data: comment,
        message: "Comment updated successfully",
        status: 200,
      });
    } catch (err) {
      next(err);
    }
  };

  deleteComment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const comment = await this.commentService.softDelete(
        req.params.commentId as string,
        req.user?.id as string,
      );
      successResponse({
        res,
        data: comment,
        message: "Comment deleted successfully",
        status: 200,
      });
    } catch (err) {
      next(err);
    }
  };
}