import { injectable } from "tsyringe";
import type { Types } from "mongoose";
import Comment from "../../DB/model/comment.model.js";
import type { IComment } from "../../lib/types/interfaces/comment.interface.js";
import Repository from "../../lib/repository/repository.js";

@injectable()
export class CommentRepository extends Repository<IComment> {
  constructor() {
    super(Comment);
  }

  listActiveByPostId(postId: string | Types.ObjectId) {
    return Comment.find({ postId, isDeleted: false }).sort({ createdAt: -1 });
  }

  softDeleteById(id: string | Types.ObjectId) {
    return Comment.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { returnDocument: "after" },
    );
  }
}