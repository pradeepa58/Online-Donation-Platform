import express from "express";
import {createCampaign,getCampaigns} from "../controllers/campaigncontroller.js";

const router = express.Router();

router.post("/create",createCampaign);
router.get("/",getCampaigns);

export default router;