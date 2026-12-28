import express from "express"
import userAuth from "../middleware/userAuth.js";
import connectionRequestModel from "../models/connectionRequest.js";

const userRouter = express.Router();

userRouter.get('/user/requests/received', userAuth, async (req, res) => {
    const loggedinUser = req.user;
    try{
        const requests = await connectionRequestModel.find({
        receiverId : loggedinUser._id,
        status: "interested"
        }).populate("senderId", "firstName lastName")
        res.status(200).send({message: "data fetched successfully" , data: requests})
    } catch(error){
        res.status(400).send({message: 'error in fetching connection requests ', error: error.message})
    }
});

export default userRouter;