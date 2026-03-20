import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userroutes from "./routes/userroutes.js";
import campaignRoutes from "./routes/campaignroutes.js";
import donationRoutes from "./routes/donationroutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userroutes);
app.use("/api/campaigns",campaignRoutes);
app.use("/api/donations", donationRoutes);

app.get("/", (req,res)=>{
res.send("Online Donation Platform API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
console.log(`Server running on port ${PORT}`);
});