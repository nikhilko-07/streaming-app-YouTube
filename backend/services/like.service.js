import mongoose from "mongoose";
import Like from "../models/Like.js";
import Video from "../models/Video.js";

class LikeService {
    async toggleLike(userId, targetType, targetId) {
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            const existing = await Like.findOne({
                user: userId,
                targetType,
                targetId
            }).session(session);

            if (existing) {
                await Like.deleteOne({ _id: existing._id }).session(session);

                if (targetType === "video") {
                    await Video.findByIdAndUpdate(targetId, { $inc: { likesCount: -1 } }).session(session);
                }

                await session.commitTransaction();
                session.endSession();
                return { liked: false };
            }

            await Like.create([
                {
                    user: userId,
                    targetType,
                    targetId
                }
            ], { session });

            if (targetType === "video") {
                await Video.findByIdAndUpdate(targetId, { $inc: { likesCount: 1 } }).session(session);
            }

            await session.commitTransaction();
            session.endSession();
            return { liked: true };
        } catch (error) {
            await session.abortTransaction();
            session.endSession();
            throw error;
        }
    }
}

export default new LikeService();