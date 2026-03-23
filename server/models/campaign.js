import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema({
  title: String,
  description: String,
  goalAmount: Number,

  collectedAmount: {
    type: Number,
    default: 0,
  },

  // 🔐 Link user
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

export default mongoose.model("Campaign", campaignSchema);