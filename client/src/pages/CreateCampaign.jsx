import React, { useState } from "react";
import axios from "axios";
// import "./CreateCampaign.css";

const CreateCampaign = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goalAmount, setGoalAmount] = useState("");

  // ✅ THIS FUNCTION WAS MISSING
  const handleCreate = async () => {
    try {
      await axios.post("http://localhost:5000/api/campaigns/create", {
        title,
        description,
        goalAmount,
      });

      alert("Campaign Created Successfully ✅");

      // clear fields
      setTitle("");
      setDescription("");
      setGoalAmount("");

    } catch (error) {
      console.log(error);
      alert("Creation Failed ❌");
    }
  };

  return (
    <div className="page-container">
      <div className="form-container">
        <h2>Create Campaign</h2>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Goal Amount"
          value={goalAmount}
          onChange={(e) => setGoalAmount(e.target.value)}
        />

        <button className="create-btn" onClick={handleCreate}>Create</button>
      </div>
    </div>
  );
};

export default CreateCampaign;