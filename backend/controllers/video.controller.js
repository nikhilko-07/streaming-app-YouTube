import videoService from "../services/video.service.js";


export const uploadVideo = async (req, res, next) => {
    try {
        const video = await videoService.createVideo(
            req.body,
            req.user.id
        );
        return res.status(201).json({
            success: true,
            message: "Video uploaded successfully",
            data: video
        })
    } catch (error) {
        next(error);
    }
}

export const getVideo = async (req, res, next) => {
    try {
        const video = await videoService.getVideoById(
            req.params.id
        );

        res.status(200).json({
            success: true,
            video,
        });
    } catch (error) {
        next(error);
    }
};

export const getVideos = async (req, res, next) => {
    try {
        const { page, limit } = req.query;

        const videos = await videoService.getPublicVideos(
            parseInt(page),
            parseInt(limit)
        );

        res.status(200).json({
            success: true,
            videos,
        });
    } catch (error) {
        next(error);
    }
};

export const search = async (req, res, next) => {
    try {
        const { q, page, limit } = req.query;

        if (!q) {
            return res.status(400).json({
                success: false,
                message: "Search query required",
            });
        }

        const videos = await videoService.searchVideos({
            query: q,
            page: parseInt(page) || 1,
            limit: parseInt(limit) || 10,
        });

        res.status(200).json({
            success: true,
            videos,
        });
    } catch (error) {
        next(error);
    }
};