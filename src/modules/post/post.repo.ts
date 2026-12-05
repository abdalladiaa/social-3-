import Post from "../../DB/model/post.model.js";
import type { IPost } from "../../lib/types/interfaces/post.interface.js";
import Repository from "../../lib/repository/repository.js";
import { injectable } from "tsyringe";
import type { Types } from "mongoose";

@injectable()
export class PostRepository extends Repository<IPost> {
  constructor() {
    super(Post);
  }

  listActive(userId: string) {
    return Post.find({ userId, isDeleted: false }).sort({ createdAt: -1 });
  }

  softDeleteById(id: string | Types.ObjectId, userId: string) {
    return this.update(
      { _id: id, userId, isDeleted: false },
      { isDeleted: true },
    );
  }

  adjustCommentCount(id: string | Types.ObjectId, amount: 1 | -1) {
    return Post.updateOne({ _id: id }, { $inc: { commentCounts: amount } });
  }
}
