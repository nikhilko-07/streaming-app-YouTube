import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
    channel: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Channel",
        required: true,
        index: true
    },
    title: {
        type: String,
        required: true,
        trim: true,
        maxLength: 150
    },
    description: {
        type: String,
        default: "",
        maxLength: 5000
    },
    videoUrl: {
        type: String,
        required: true
    },
    publicId: {
        type: String,
        required: true,
        index: true
    },
    thumbnail: {
        type: String,
        required: true
    },
    duration: {
        type: Number,
        default: 0,
        min: 0
    },
    views: {
        type: Number,
        default: 0,
        min: 0,
        index: true
    },
    likesCount: {
        type: Number,
        default: 0,
        min: 0
    },
    commentCount: {
        type: Number,
        default: 0,
        min: 0
    },
    category: {
        type: String,
        default: "general",
        index: true
    },
    tags: {
        type: [String],
        validate: {
            validator: function (value) {
                return value.length <= 15;
            },
            message: "Maximum 15 tags allowed"
        },
        set: (tags) => tags.map((tag) => tag.trim().toLowerCase().slice(0, 30))
    },
    visibility: {
        type: String,
        enum: ["public", "private", "unlisted"],
        default: "public",
        index: true
    },
    isPublished: {
        type: Boolean,
        default: false,
        index: true
    },
    isDeleted: {
        type: Boolean,
        default: false,
        index: true
    }

}, { timestamps: true })

export default mongoose.model("Video", videoSchema);