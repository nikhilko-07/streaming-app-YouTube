import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
    {
        subscriber: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        channel: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Channel",
            required: true,
            index: true,
        },
    },
    { timestamps: true }
);

// Prevent duplicate subscription
subscriptionSchema.index(
    { subscriber: 1, channel: 1 },
    { unique: true }
);

export default mongoose.model("Subscription", subscriptionSchema);