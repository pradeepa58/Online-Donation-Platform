import Campaign from "../models/campaign.js";

export const createCampaign = async(req,res)=>{

  try{

    const {title,description,goalAmount} = req.body;

    const campaign = new Campaign({
      title,
      description,
      goalAmount
    });

    await campaign.save();

    res.json({message:"Campaign created successfully"});

  }catch(error){
    res.status(500).json({error:error.message});
  }

};

export const getCampaigns = async(req,res)=>{

  try{

    const campaigns = await Campaign.find();

    res.json(campaigns);

  }catch(error){
    res.status(500).json({error:error.message});
  }

};