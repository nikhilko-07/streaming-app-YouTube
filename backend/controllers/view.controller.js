import ViewService from "../services/view.service.js";

export const addView = async (req, res, next) => {
    try {
        const { watchTime } = req.body;

        if (watchTime < 30) {
            return res.status(200).json({
                success: true,
                message: "Watch time too low"
            });
        }
        await ViewService.addView(
            req.params.id,
            req.user?.id,
            req.ip
        );

        res.status(200).json({
            success: true,
            message: "View added successfully"
        });
    } catch (error) {
        next(error);
    }
};