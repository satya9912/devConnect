import express from "express";
import validateSignupData from "./utils/validateSignupData.js";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
import User from "./models/user.js";
import connectDB from "./config/database.js";
import jsonwebtoken from "jsonwebtoken";
import userAuth from "./middleware/userAuth.js";

const app = express();

app.use(express.json());
app.use(cookieParser());


//signup route
app.post("/signup", async (req, res) => {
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

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
   if(!user){
    return res.status(404).json({ message: "User not found" });
  }
  
  const hashedpassword = user.password;
  
  try{
    const isPasswordValid = await bcrypt.compare(password, hashedpassword);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    } else {
    const jwt = jsonwebtoken.sign({ userId: user._id }, "satya@9556", { expiresIn: '7d' });
    res.cookie('token', jwt, { expire: new Date(Date.now() + 3600000), httpOnly: true });
    res.status(200).json({ message: "Login successful" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error occurred while logging in", error: error.message });
  }
});

// profile route

app.get('/profile', userAuth,  async (req, res) => {
    const user = req.user;
    if(!user ) {
      res.status(401).send('user not found');
    } else {
      res.status(200).send(user);
    }
})

// sendConnectionRequest route

app.get('/sendConnectionRequest', userAuth, async (req, res) => {
  const user = req.user;
  if(!user) {
    return res.status(401).json({ message: "targetUserId is required" });
  } else{
    res.status(200).json({message: "Connection request sent successfully " + user.firstName});
  }
})

connectDB()
  .then(() => {
    console.log("Connected to the database");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((error) => {
    console.error("Database connection error:", error);
  });
