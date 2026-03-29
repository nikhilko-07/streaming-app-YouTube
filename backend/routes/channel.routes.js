import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import { optionalAuth } from "../middlewares/auth.middleware.js";

import {
    createChannel,
    updateChannel,
    getChannelProfile,
    getChannelVideos,
    getChannelStats,
    deleteChannel,
} from "../controllers/channel.controller.js";

const router = express.Router();

router.post("/", authMiddleware, createChannel);

router.put("/", authMiddleware, updateChannel);

router.get("/:handle", optionalAuth, getChannelProfile);

router.get("/:id/videos", getChannelVideos);

router.get("/:id/stats", getChannelStats);

router.delete("/", authMiddleware, deleteChannel);

export default router;