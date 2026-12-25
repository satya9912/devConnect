import express from 'express';
import userAuth from "../middleware/userAuth.js";


const requestRoute = express.Router();

// sendConnectionRequest route

requestRoute.get('/sendConnectionRequest', userAuth, async (req, res) => {
  const user = req.user;
  if(!user) {
    return res.status(401).json({ message: "targetUserId is required" });
  } else{
    res.status(200).json({message: "Connection request sent successfully " + user.firstName});
  }
})

export default requestRoute;
