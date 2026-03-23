import Campaign from "../models/campaign.js";

// CREATE (Protected)
export const createCampaign = async (req, res) => {
  try {
    const { title, description, goalAmount } = req.body;

    const campaign = await Campaign.create({
      title,
      description,
      goalAmount,
      createdBy: req.userId, // 🔐 from token
    });

    res.json({ message: "Campaign created", campaign });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET
export const getCampaigns = async (req, res) => {
  const campaigns = await Campaign.find().populate("createdBy", "name");
  res.json(campaigns);
};