import mongoose from "mongoose";

const donationSchema = new mongoose.Schema({

  amount:{
    type:Number,
    required:true
  },

  campaignId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Campaign"
  },

  createdAt:{
    type:Date,
    default:Date.now
  }

});

const Donation = mongoose.model("Donation", donationSchema);

export default Donation;