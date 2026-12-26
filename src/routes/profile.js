import express from "express";
import userAuth from "../middleware/userAuth.js";
import validateUpdateData from "../utils/validateUpdateData.js";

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

profileRoute.patch('/profile/update', userAuth, async (req, res) => {
  const user = req.user;
  try{
    if(!user) {
    res.status(401).send('user not found');
  } else{
    const isUpdateAllowed = validateUpdateData(req.body);
    if(!isUpdateAllowed) {
      res.status(400).send('Invalid update fields');
    } else{
      Object.keys(req.body).forEach(field => user[field] = req.body[field]);
      await user.save();
      return res.status(200).send(user);
    }
  }
  } catch(error) {
    res.status(500).send(error.message);
  }
})

export default profileRoute;