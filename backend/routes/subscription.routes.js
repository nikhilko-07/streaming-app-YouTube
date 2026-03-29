import express from "express";
import { getSubscribedChannels, toggleSubscription } from "../controllers/subscription.controller";


const router = express.Router();

router.post("/:channelId", toggleSubscription);
router.get("/:channelId/subscribes", getSubscribedChannels);

export default router;