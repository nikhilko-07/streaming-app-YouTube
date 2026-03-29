import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        video: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Video",
            required: true,
        },

        watchedDuration: {
            type: Number, // seconds watched
            default: 0,
        },

        lastWatchedAt: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

historySchema.index({ user: 1, video: 1 }, { unique: true });

export default mongoose.model("History", historySchema);