import { inject, injectable } from "tsyringe";
import { CONTAINER_TOKENS } from "../../lib/constants/di-tokens.constants.js";
import type { PostService } from "./post.service.js";
import type { Request, Response, NextFunction } from "express";
import { successResponse } from "../../lib/utils/response/success.response.js";
@injectable()
export class PostController {
  constructor(
    @inject(CONTAINER_TOKENS.services.postService)
    private readonly postService: PostService,
  ) {}

  createPost = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const post = await this.postService.createPost({
        ...req.body,
        userId: req.user?.id as string,
        ...(req.file ? { file: req.file } : {}),
      });

      successResponse({
        res,
        status: 201,
        message: "Post created successfully",
        data: post,
      });
    } catch (err) {
      next(err);
    }
  };

  getPosts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const posts = await this.postService.list(req.user?.id as string);
      successResponse({ res, data: posts, status: 200 });
    } catch (err) {
      next(err);
    }
  };

  getPost = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const post = await this.postService.getById(req.params.postId as string);
      successResponse({ res, data: post, status: 200 });
    } catch (err) {
      next(err);
    }
  };

  updatePost = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const post = await this.postService.update({
        ...req.body,
        postId: req.params.postId as string,
        userId: req.user?.id as string,
        ...(req.file ? { file: req.file } : {}),
      });
      successResponse({
        res,
        data: post,
        message: "Post updated successfully",
        status: 200,
      });
    } catch (err) {
      next(err);
    }
  };

  deletePost = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const post = await this.postService.softDelete(
        req.params.postId as string,
        req.user?.id as string,
      );
      successResponse({
        res,
        data: post,
        message: "Post deleted successfully",
        status: 200,
      });
    } catch (err) {
      next(err);
    }
  };
}
