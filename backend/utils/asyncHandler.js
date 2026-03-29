import videoService from "../services/video.service";

export const uploadVideo = asyncHandler(async (req, res) => {
    const video = await videoService.createVideo(req.body, req.user.id);

    res.status(201).json({
        success: true,
        data: video,
    });
});