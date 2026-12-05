import { Router } from "express";
import { auth } from "../../middleware/auth.middleware.js";
import { validateDto } from "../../middleware/validation.middleware.js";
import container from "../../lib/di/container.js";
import { CONTAINER_TOKENS } from "../../lib/constants/di-tokens.constants.js";
import type { CommentController } from "./comment.controller.js";
import {
  commentIdParamsSchema,
  createCommentDtoSchema,
  postIdParamsSchema,
  updateCommentDtoSchema,
} from "./comment.dto.js";

const commentRouter = Router();
const commentController = container.resolve<CommentController>(
  CONTAINER_TOKENS.controllers.commentController,
);

commentRouter.post(
  "/:postId",
  auth(),
  validateDto(postIdParamsSchema, "params"),
  validateDto(createCommentDtoSchema),
  commentController.createComment,
);
commentRouter.get(
  "/post/:postId",
  auth(),
  validateDto(postIdParamsSchema, "params"),
  commentController.getPostComments,
);
commentRouter.get(
  "/:commentId",
  auth(),
  validateDto(commentIdParamsSchema, "params"),
  commentController.getComment,
);
commentRouter.patch(
  "/:commentId",
  auth(),
  validateDto(commentIdParamsSchema, "params"),
  validateDto(updateCommentDtoSchema),
  commentController.updateComment,
);
commentRouter.delete(
  "/:commentId",
  auth(),
  validateDto(commentIdParamsSchema, "params"),
  commentController.deleteComment,
);

export default commentRouter;
