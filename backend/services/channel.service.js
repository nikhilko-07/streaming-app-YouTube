import Channel from "../models/Channel.js";
import Video from "../models/Video.js";
import Subscription from "../models/Subscription.js";

class ChannelService {

    async createChannel(userId, data) {
        const existing = await Channel.findOne({ owner: userId });

        if (existing) {
            throw new Error("User already has a channel");
        }

        const channel = await Channel.create({
            owner: userId,
            ...data,
        });

        return channel;
    }

    async updateChannel(userId, data) {
        const channel = await Channel.findOne({ owner: userId });

        if (!channel) throw new Error("Channel not found");

        Object.assign(channel, data);

        await channel.save();

        return channel;
    }

    async getChannelProfile(handle, currentUserId) {
        const channel = await Channel.findOne({
            handle: handle.toLowerCase(),
            isActive: true,
        }).lean();

        if (!channel) throw new Error("Channel not found");

        let isSubscribed = false;

        if (currentUserId) {
            const sub = await Subscription.findOne({
                subscriber: currentUserId,
                channel: channel._id,
            });

            isSubscribed = !!sub;
        }

        return {
            ...channel,
            isSubscribed,
        };
    }

    async getChannelVideos(channelId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;

        const videos = await Video.find({
            channel: channelId,
            visibility: "public",
        })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        return videos;
    }

    async getChannelStats(channelId) {
        const channel = await Channel.findById(channelId);

        if (!channel) throw new Error("Channel not found");

        return {
            subscribers: channel.subscribersCount,
            videos: channel.videosCount,
            totalViews: channel.totalViews,
        };
    }

    async deleteChannel(userId) {
        const channel = await Channel.findOne({ owner: userId });

        if (!channel) throw new Error("Channel not found");

        await Channel.deleteOne({ _id: channel._id });

        return { message: "Channel deleted successfully" };
    }
}

export default new ChannelService();