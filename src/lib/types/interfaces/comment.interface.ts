import type { Types } from "mongoose";

export interface IComment {
  content: string;
  userId: Types.ObjectId | string;
  postId: Types.ObjectId | string;
  parentId?: Types.ObjectId | string;
  reactionCounts?: number;
  isDeleted?: boolean;
}
