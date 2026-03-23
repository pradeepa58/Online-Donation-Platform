import React, { useState } from "react";
import axios from "axios";
import "./CreateCampaign.css";

const CreateCampaign = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [message, setMessage] = useState("");

const handleCreate = async () => {
  if (!title || !description || !goalAmount) {
    alert("All fields are required ❌");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first ❌");
      return;
    }

    await axios.post(
      "http://localhost:5000/api/campaigns/create",
      {
        title,
        description,
        goalAmount,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Campaign Created Successfully ✅"); // 🔥 changed

    // clear fields
    setTitle("");
    setDescription("");
    setGoalAmount("");

  } catch (error) {
    alert("Error creating campaign ❌");
  }
};

  return (
    <div className="card-container">
      <div className="card">
        <h2>Create Campaign</h2>

        {message && <p className="message">{message}</p>}

        <input
          type="text"
          placeholder="Campaign Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Campaign Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Goal Amount"
          value={goalAmount}
          onChange={(e) => setGoalAmount(e.target.value)}
        />

        <button onClick={handleCreate}>Create Campaign</button>
      </div>
    </div>
  );
};

export default CreateCampaign;