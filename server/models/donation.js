import mongoose from "mongoose";

// ✅ Schema
const donationSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
    },

    campaignId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Campaign",
      required: true,
    },

    // ✅ Optional (use if you have login/auth system)
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

// ✅ Model
const Donation = mongoose.model("Donation", donationSchema);

// ✅ Export (IMPORTANT - after model)
export default Donation;