import express from "express";
import userAuth from "../middleware/userAuth.js";

const profileRoute = express.Router();

// profile route

profileRoute.get('/profile/view', userAuth,  async (req, res) => {
    const user = req.user;
    if(!user ) {
      res.status(401).send('user not found');
    } else {
      res.status(200).send(user);
    }
})

export default profileRoute;