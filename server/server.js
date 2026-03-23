import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import donationRoutes from "./routes/donationroutes.js";

import userRoutes from "./routes/userroutes.js";
import campaignRoutes from "./routes/campaignroutes.js";

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/donation_platform")
  .then(() => console.log("MongoDB Connected"));

app.use("/api/users", userRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/donations", donationRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});