import express from "express";
import { receiveWebhook } from "../controllers/webhookController.js";

const router = express.Router();

router.post("/", receiveWebhook);

export default router;