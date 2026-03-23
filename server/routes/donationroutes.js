import express from "express";
import { createDonation } from "../controllers/donationcontroller.js";

const router = express.Router();

// POST donation
router.post("/", createDonation);

export default router;