import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const [campaigns, setCampaigns] = useState([]);

  // Fetch campaigns
  const fetchCampaigns = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/campaigns");
      setCampaigns(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // ✅ Calculate Progress
  const calculateProgress = (collected, goal) => {
    return Math.min((collected / goal) * 100, 100);
  };

  // Handle Donate
  const handleDonate = async (campaignId) => {
    try {
      const amount = prompt("Enter donation amount");

      if (!amount || amount <= 0) {
        alert("Enter valid amount");
        return;
      }

      await axios.post("http://localhost:5000/api/donations", {
        amount,
        campaignId,
      });

      alert("Donation Successful ✅");

      fetchCampaigns(); // refresh data
    } catch (error) {
      console.log(error);
      alert("Donation Failed ❌");
    }
  };

  return (
    <div className="home-container">
      <h1 className="home-title">Donation Platform</h1>

      {campaigns.length === 0 ? (
        <p>No campaigns available</p>
      ) : (
        <div className="campaign-list">
          {campaigns.map((c) => (
            <div key={c._id} className="campaign-card">
              <h2>{c.title}</h2>
              <p>{c.description}</p>

              <p><b>Goal:</b> ₹{c.goalAmount}</p>
              <p><b>Collected:</b> ₹{c.collectedAmount || 0}</p>

              {/* ✅ Progress Bar */}
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{
                    width: `${calculateProgress(
                      c.collectedAmount || 0,
                      c.goalAmount
                    )}%`,
                  }}
                ></div>
              </div>

              {/* ✅ Percentage */}
              <p>
                {Math.floor(
                  calculateProgress(c.collectedAmount || 0, c.goalAmount)
                )}% Funded
              </p>

              <button onClick={() => handleDonate(c._id)}>
                Donate
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;