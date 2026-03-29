import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";

import {
    addHistory,
    removeHistory,
    getHistory
} from "../controllers/history.controller.js";

const router = express.Router();

router.post("/", authMiddleware, addHistory);

router.get("/", authMiddleware, getHistory);

router.delete("/:videoId", authMiddleware, removeHistory);

export default router;