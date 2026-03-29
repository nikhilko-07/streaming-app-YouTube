import subscriptionService from "../services/subscription.service.js";

export const toggleSubscription = async (req, res, next) => {
    try {
        const result = await subscriptionService.toggleSubscription(req.user?.id, req.params.channelId);

        res.status(200).json({
            success: true,
            ...result
        });
    } catch (error) {
        next(error);
    }
};

export const getSubscribedChannels = async (req, res, next) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        const result = await subscriptionService.getSubscribedChannels(req.user?.id, Number(page), Number(limit));

        res.status(200).json({
            success: true,
            ...result
        });
    } catch (error) {
        next(error);
    }
};