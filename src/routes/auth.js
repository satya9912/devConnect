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

authRoute.post('/forgot-password' , async (req, res) => {
    res.status
})

//login route

authRoute.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
   if(!user){
    return res.status(404).json({ message: "User not found" });
  }

  try{
    const isPasswordValid = await user.checkIsPasswordValid(password);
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

//logout route

authRoute.post("/logout", (req, res) => {
    res.cookie('token', null, { expire: new Date(Date.now()), httpOnly: true });
    res.status(200).json({ message: "Logout successful" });
});

//forgot-password route

authRoute.post("/forgot-password", async (req, res) => {
  const { email, newPassword } = req.body;
  try {
    const user = await User.findOne({ email});
    if(!user){
      return res.status(404).json({ message: "User not found" });
    } else{
      const oldPassword = user.password;
      const isSamePassword = await bcrypt.compare(newPassword, oldPassword);
      if(isSamePassword){
        return res.status(400).json({ message: "New password cannot be same as old password" });
      } else{
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();
        res.status(200).json({ message: "Password updated successfully" });
      }
    }
  } catch (error) {
    res.status(500).json({ message: "Error occurred while updating password", error: error.message });
  }
});

export default authRoute;