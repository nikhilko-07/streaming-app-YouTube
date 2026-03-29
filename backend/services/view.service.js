import Video from "../models/Video.js";
import { redisClient } from "../config/redis.js";

class ViewService {
    async addView(videoId, userId, ip) {
        const identifier = userId || ip;

        const key = `view:${videoId}:${identifier}`;

        const exists = await redisClient.get(key);
        if (exists) return;

        await redisClient.set(key, "1", {
            EX: 1800
        });

        await Video.findByIdAndUpdate(videoId, { $inc: { views: 1 } });
    }
}

export default new ViewService();