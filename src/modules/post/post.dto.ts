import { z } from "zod";
import postError from "./post.error.js";
import { objectIdValidate } from "../../lib/validation/validators.js";
import type { MulterFileType } from "../../lib/types/multerFile.type.js";

const postContentSchema = z
  .string()
  .trim()
  .min(1, { error: postError.contentRequired })
  .max(200, { error: postError.contentLengthInvalid });

export const createPostDtoSchema = z.object({
  content: postContentSchema,
}).strict();

export const updatePostDtoSchema = z.object({
  content: postContentSchema.optional(),
}).strict();

export const postIdParamsSchema = z.object({
  postId: objectIdValidate,
});

export type CreatePostDto = z.infer<typeof createPostDtoSchema> &
  MulterFileType & { userId: string };
export type UpdatePostDto = z.infer<typeof updatePostDtoSchema> &
  MulterFileType & { postId: string; userId: string };
