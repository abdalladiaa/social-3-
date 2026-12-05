import { z } from "zod";
import { objectIdValidate } from "../../lib/validation/validators.js";
import commentError from "./comment.error.js";

const commentContentSchema = z
  .string()
  .trim()
  .min(1, { error: commentError.contentRequired })
  .max(200, { error: commentError.contentLengthInvalid });

export const createCommentDtoSchema = z
  .object({
    content: commentContentSchema,
  })
  .strict();

export const updateCommentDtoSchema = z
  .object({
    content: commentContentSchema,
  })
  .strict();

export const postIdParamsSchema = z.object({
  postId: objectIdValidate,
});

export const commentIdParamsSchema = z.object({
  commentId: objectIdValidate,
});

export type CreateCommentDto = z.infer<typeof createCommentDtoSchema> & {
  postId: string;
  userId: string;
};
export type UpdateCommentDto = z.infer<typeof updateCommentDtoSchema> & {
  commentId: string;
  userId: string;
};
