import express from "express";
import userAuth from "../middleware/userAuth.js";
import User from "../models/user.js";
import ConnectionRequest from "../models/connectionRequest.js";

const requestRoute = express.Router();

requestRoute.post("/request/send/:status/:userId", userAuth, async (req, res) => {
  const { status, userId } = req.params;
  const senderId = req.user._id;
  const receiverId = userId;
  const reqStatus = status

  if (!["interested", "ignored"].includes(reqStatus)) {
    return res.status(400).json({ message: "Invalid request status" });
  }
  
  try {
    const targetUser = await User.findById(receiverId);
    if (!targetUser) {
      return res.status(404).json({ message: "Target user not found" });
    }
    const existingRequest = await ConnectionRequest.findOne({
      $or : [
        {senderId, receiverId},
        {senderId: receiverId, receiverId: receiverId}
      ]
    });

    if (existingRequest) {
      return res.status(409).json({ message: "A connection request already exists" });
    }

    await ConnectionRequest.create({ senderId, receiverId, status });
    return res.status(200).json({ message: "Connection request sent successfully" });
  } catch (error) {
    return res.status(400).json({ message: "Error sending connection request", error: error.message });
  }

});

requestRoute.post('/request/review/:status/:reqId', userAuth, async (req, res) => {
  const {status, reqId} = req.params;
  const loggedinUser = req.user;
  try{
    const allowedStatus = ["accepted","rejected"];
    if(!allowedStatus.includes(status)){
    return res.status(400).json({message: "status is not valid"});
    }
    const connectionRequest = await ConnectionRequest.findOne({
      _id : reqId,
      receiverId: loggedinUser._id,
      status: "interested"
    })

    console.log(connectionRequest);

    if(!connectionRequest){
      return res.status(400).json({message: "connection request is not valid"});
    }
    connectionRequest.status = status;
    const data = await connectionRequest.save();
    return res.status(200).json({message: "connection request accepted successfully", data});
  } catch (error){
    return res.status(500).send({message: "error accepting connection request", error: error.message});
  }
})

export default requestRoute;
