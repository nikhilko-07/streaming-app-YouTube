import channelService from "../services/channel.service.js";

export const createChannel = async (req, res, next) => {
    try {
        const channel = await channelService.createChannel(
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            data: channel,
        });
    } catch (error) {
        next(error);
    }
};

export const updateChannel = async (req, res, next) => {
    try {
        const channel = await channelService.updateChannel(
            req.user.id,
            req.body
        );

        res.json({
            success: true,
            data: channel,
        });
    } catch (error) {
        next(error);
    }
};

export const getChannelProfile = async (req, res, next) => {
    try {
        const profile = await channelService.getChannelProfile(
            req.params.handle,
            req.user?.id
        );

        res.json({
            success: true,
            data: profile,
        });
    } catch (error) {
        next(error);
    }
};

export const getChannelVideos = async (req, res, next) => {
    try {
        const { page = 1, limit = 10 } = req.query;

        const videos = await channelService.getChannelVideos(
            req.params.id,
            Number(page),
            Number(limit)
        );

        res.json({
            success: true,
            data: videos,
        });
    } catch (error) {
        next(error);
    }
};

export const getChannelStats = async (req, res, next) => {
    try {
        const stats = await channelService.getChannelStats(
            req.params.id
        );

        res.json({
            success: true,
            data: stats,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteChannel = async (req, res, next) => {
    try {
        const result = await channelService.deleteChannel(
            req.user.id
        );

        res.json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};