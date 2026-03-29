import historyService from "../services/history.service.js";

export const watchVideo = async (req, res, next) => {

    try {

        const { watchTime } = req.body;

        await historyService.trackView(
            req.params.videoId,
            req.user?.id,
            req.ip,
            watchTime
        );

        await historyService.updateWatchTime(
            req.params.videoId,
            watchTime
        );

        res.json({
            success: true
        });

    } catch (err) {
        next(err);
    }
};