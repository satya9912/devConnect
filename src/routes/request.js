import express from "express";
import userAuth from "../middleware/userAuth.js";
import User from "../models/user.js";
import ConnectionRequest from "../models/connectionRequest.js";

const requestRoute = express.Router();

requestRoute.post("/request/send/:status/:userId", userAuth, async (req, res) => {
  const { status, userId } = req.params;
  if (!["interested", "ignored"].includes(status)) {
    return res.status(400).json({ message: "Invalid request status" });
  }
  if (req.user._id.equals(userId)) {
    return res.status(400).json({ message: "You cannot send a request to yourself" });
  }

  try {
    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ message: "Target user not found" });
    }
      const existingRequest = await ConnectionRequest.findOne({
      senderId: req.user._id,
      receiverId: targetUser._id,
      status: { $in: ["interested", "accepted"] },
    });

    if (existingRequest) {
      return res.status(409).json({ message: "A connection request already exists" });
    }

    await ConnectionRequest.create({ senderId: req.user._id, receiverId: targetUser._id, status });
    return res.status(200).json({ message: "Connection request sent successfully" });
  } catch (error) {
    return res.status(400).json({ message: "Error sending connection request", error: error.message });
  }
});

export default requestRoute;
