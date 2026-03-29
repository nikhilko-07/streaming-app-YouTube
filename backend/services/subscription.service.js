import Subscription from "../models/Subscription.js";
import Channel from "../models/Channel.js";
import mongoose from "mongoose";

class SubscriptionService {
    async toggleSubscription(userId, channelId) {
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            if (!mongoose.Types.ObjectId.isValid(channelId)) {
                throw new Error("Invalid channel ID");
            }

            const existing = await Subscription.findOne({
                subscriber: userId,
                channel: channelId
            }).session(session);

            if (existing) {
                await Subscription.deleteOne({ _id: existing._id }).session(session);

                await Channel.findByIdAndUpdate(channelId, { $inc: { subscribersCount: -1 } }).session(session);

                await session.commitTransaction();
                session.endSession();
                return { subscribed: false };
            }

            await Subscription.create([
                {
                    subscriber: userId,
                    channel: channelId
                }
            ], { session });

            await Channel.findByIdAndUpdate(channelId, { $inc: { subscribersCount: 1 } }).session(session);

            await session.commitTransaction();
            session.endSession();
            return { subscribed: true };
        } catch (error) {
            await session.abortTransaction();
            session.endSession();
            throw error;
        }
    }

    async getSubscribedChannels(userId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;

        return await Subscription.find({ subscriber: userId })
            .populate("channel", "username avatar")
            .skip(skip)
            .limit(limit)
            .lean();
    }
}

export default new SubscriptionService();
