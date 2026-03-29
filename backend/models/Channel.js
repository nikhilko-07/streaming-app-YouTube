import mongoose from "mongoose";

const channelSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
            index: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 100,
        },

        handle: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: /^[a-z0-9_]+$/,
            index: true,
        },

        description: {
            type: String,
            default: "",
            maxlength: 1000,
        },

        avatar: {
            type: String,
            default: "",
        },

        banner: {
            type: String,
            default: "",
        },

        subscribersCount: {
            type: Number,
            default: 0,
            index: true,
        },

        videosCount: {
            type: Number,
            default: 0,
        },

        totalViews: {
            type: Number,
            default: 0,
            index: true,
        },

        isVerified: {
            type: Boolean,
            default: false,
        },

        isActive: {
            type: Boolean,
            default: true,
            index: true,
        },
    },
    { timestamps: true }
);

// Text search support
channelSchema.index({
    name: "text",
    handle: "text",
    description: "text",
});

export default mongoose.model("Channel", channelSchema);