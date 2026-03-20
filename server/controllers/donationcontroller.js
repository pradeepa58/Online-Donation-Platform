import Donation from "../models/donation.js";

export const donate = async(req,res)=>{
  try{

    const {amount, campaignId} = req.body;

    const donation = new Donation({
      amount,
      campaignId
    });

    await donation.save();

    res.json({message:"Donation successful"});

  }catch(error){
    res.status(500).json({error:error.message});
  }
};