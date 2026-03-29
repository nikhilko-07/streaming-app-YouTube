import historyService from "../services/history.service.js";

export const addHistory = async (req, res, next) => {

    try {

        const { videoId, watchedDuration } = req.body;

        const history = await historyService.addToHistory(
            req.user.id,
            videoId,
            watchedDuration
        );

        res.json({
            success: true,
            data: history
        });

    } catch (err) {
        next(err);
    }
};



export const removeHistory = async (req, res, next) => {

    try {

        const result = await historyService.removeFromHistory(
            req.user.id,
            req.params.videoId
        );

        res.json({
            success: true,
            data: result
        });

    } catch (err) {
        next(err);
    }
};



export const getHistory = async (req, res, next) => {

    try {

        const { page = 1, limit = 10 } = req.query;

        const history = await historyService.getUserHistory(
            req.user.id,
            Number(page),
            Number(limit)
        );

        res.json({
            success: true,
            data: history
        });

    } catch (err) {
        next(err);
    }
};