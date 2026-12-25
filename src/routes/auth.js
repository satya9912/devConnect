import express from 'express';
import User from "../models/user.js";
import bcrypt from "bcrypt";
import validateSignupData from "../utils/validateSignupData.js";

const authRoute = express.Router();

//signup route
authRoute.post("/signup", async (req, res) => {
  // Handle user signup logic here
  console.log("Signup request received:", req.body);
  try {
    const userData = req.body;
    validateSignupData(userData);

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser = new User({ ...userData, password: hashedPassword });
    await newUser.save();
    res.send("User signup successful");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

//login route

authRoute.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
   if(!user){
    return res.status(404).json({ message: "User not found" });
  }

  try{
    const isPasswordValid = user.checkIsPasswordValid(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    } else {
    const jwt = user.getJWT();
    res.cookie('token', jwt, { expire: new Date(Date.now() + 3600000), httpOnly: true });
    res.status(200).json({ message: "Login successful" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error occurred while logging in", error: error.message });
  }
});

authRoute.post("/logout", (req, res) => {
    res.cookie('token', null, { expire: new Date(Date.now()), httpOnly: true });
    res.status(200).json({ message: "Logout successful" });
});

export default authRoute;