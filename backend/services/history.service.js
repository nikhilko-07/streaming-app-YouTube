import History from "../models/History.js";
import Video from "../models/Video.js";
import Channel from "../models/Channel.js";
import { redisClient } from "../config/redis.js";

class HistoryService {

    async addToHistory(userId, videoId, watchedDuration) {

        const history = await History.findOneAndUpdate(
            { user: userId, video: videoId },
            {
                $set: {
                    watchedDuration,
                    lastWatchedAt: new Date()
                }
            },
            {
                upsert: true,
                new: true
            }
        );

        return history;
    }


    async removeFromHistory(userId, videoId) {

        await History.deleteOne({
            user: userId,
            video: videoId
        });

        return { message: "Removed from history" };
    }


    async getUserHistory(userId, page = 1, limit = 10) {

        const skip = (page - 1) * limit;

        const history = await History.find({ user: userId })
            .populate("video")
            .sort({ lastWatchedAt: -1 })
            .skip(skip)
            .limit(limit);

        return history;
    }



    async trackView(videoId, userId, ip, watchTime) {

        if (watchTime < 30) return;

        const identifier = userId || ip;

        const redisKey = `view:${videoId}:${identifier}`;

        const exists = await redisClient.get(redisKey);

        if (exists) return;

        await redisClient.set(redisKey, "1", {
            EX: 1800
        });

        await Video.findByIdAndUpdate(videoId, {
            $inc: { views: 1 }
        });

    }



    async updateWatchTime(videoId, watchTime) {

        const video = await Video.findById(videoId);

        if (!video) return;

        await Channel.findByIdAndUpdate(video.channel, {
            $inc: { totalViews: 1 }
        });

    }

}

export default new HistoryService();