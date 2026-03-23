import express from "express";
import {
  createCampaign,
  getCampaigns
} from "../controllers/campaigncontroller.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", authMiddleware, createCampaign); // 🔐 protected
router.get("/", getCampaigns);

export default router;