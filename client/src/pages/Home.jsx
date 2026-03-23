import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch campaigns
  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/campaigns");
      setCampaigns(res.data);
    } catch (error) {
      console.log("Error fetching campaigns:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // ✅ Progress calculation
  const calculateProgress = (collected, goal) => {
    if (!goal || goal === 0) return 0;
    return Math.min((collected / goal) * 100, 100);
  };

  // ✅ Donate function (FIXED)
  const handleDonate = async (campaignId) => {
    try {
      const input = prompt("Enter donation amount");

      if (!input) {
        alert("Donation cancelled");
        return;
      }

      const amount = Number(input); // 🔥 FIX

      if (isNaN(amount) || amount <= 0) {
        alert("Enter valid amount ❌");
        return;
      }

      await axios.post("http://localhost:5000/api/donations", {
        amount,
        campaignId,
      });

      alert("Donation Successful ✅");

      // Refresh campaigns
      fetchCampaigns();

    } catch (error) {
      console.log("Donation Error:", error.response?.data || error.message);
      alert("Donation Failed ❌");
    }
  };

  return (
    <div className="home-container">
      <h1 className="home-title">Donation Platform</h1>

      {loading ? (
        <p>Loading campaigns...</p>
      ) : campaigns.length === 0 ? (
        <p>No campaigns available</p>
      ) : (
        <div className="campaign-list">
          {campaigns.map((c) => {
            const progress = calculateProgress(
              c.collectedAmount || 0,
              c.goalAmount
            );

            return (
              <div key={c._id} className="campaign-card">
                
                {/* Title */}
                <h2>{c.title || "No Title"}</h2>

                {/* Description */}
                <p>{c.description || "No Description"}</p>

                {/* Goal */}
                <p><b>Goal:</b> ₹{c.goalAmount}</p>

                {/* Collected */}
                <p><b>Collected:</b> ₹{c.collectedAmount || 0}</p>

                {/* Progress Bar */}
                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                <p>{Math.floor(progress)}% Funded</p>

                {/* Donate Button */}
                <button onClick={() => handleDonate(c._id)}>
                  Donate
                </button>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Home;