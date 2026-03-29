import LikeService from "../services/like.service.js";

export const toggleLike = async (req, res, next) => {
    try {
        const { targetType, targetId } = req.body;

        const result = await LikeService.toggleLike(
            req.user.id,
            targetType,
            targetId
        );

        res.status(200).json({
            success: true,
            ...result
        });

    } catch (err) {
        next(err);
    }
}