import Donation from "../models/donation.js";
import Campaign from "../models/campaign.js";

export const createDonation = async (req, res) => {
  try {
    const { amount, campaignId } = req.body;

    // ✅ Validation
    if (!amount || !campaignId) {
      return res.status(400).json({ error: "All fields required" });
    }

    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    // ✅ Check campaign exists
    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ error: "Campaign not found" });
    }

    // ✅ Save donation
    const donation = await Donation.create({
      amount: Number(amount),
      campaignId,
      // userId: req.user?.id  // (enable if using auth)
    });

    // ✅ Update campaign
    campaign.collectedAmount += Number(amount);
    await campaign.save();

    res.json({
      message: "Donation successful",
      donation,
    });

  } catch (error) {
    console.error(error); // 🔥 important for debugging
    res.status(500).json({ error: error.message });
  }
};