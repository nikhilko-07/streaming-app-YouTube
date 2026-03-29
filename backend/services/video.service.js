import mongoose from "mongoose";
import Video from "../models/Video.js";
import Channel from "../models/Channel.js";

class VideoService {
    async createVideo(data, userId) {
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            const video = await Video.create(
                [{
                    ...data,
                    owner: userId,
                    channel: data.channelId
                }],
                { session }
            );

            await Channel.findByIdAndUpdate(data.channelId, { $inc: { videosCount: 1 } }, { session });

            await session.commitTransaction();
            session.endSession();

            return video[0];
        } catch (error) {
            await session.abortTransaction();
            session.endSession();
            throw error;
        }
    }

    async getVideoById(videoId) {
        const video = await Video.findById(videoId).populate("owner", "username avatar subscribersCount");

        if (!video) throw new Error("Video not found");

        return video;
    }

    async getPublicVideos(page = 1, limit = 10) {
        const skip = (page - 1) * limit;

        const videos = await Video.find({ visibility: "public", isDeleted: false }).sort({ createdAt: -1 }).skip(skip).limit(limit);

        return videos;
    }

    async searchVideos({
        query,
        page = 1,
        limit = 10,
    }) {
        const skip = (page - 1) * limit;

        const videos = await Video.find(
            {
                $text: { $search: query },
                visibility: "public",
                isDeleted: false,
            },
            {
                score: { $meta: "textScore" },
            }
        )
            .sort({ score: { $meta: "textScore" } })
            .skip(skip)
            .limit(limit)
            .populate("owner", "username avatar");

        return videos;
    };
}

export default new VideoService();