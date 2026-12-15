import express from "express";
import validator from "validator";
const app = express();
import User from "./models/user.js";
import connectDB from "./config/database.js";

app.use(express.json());

//signup route
app.post("/signup", async (req, res) => {
  // Handle user signup logic here
  console.log("Signup request received:", req.body);
  const userData = req.body;
  const newUser = new User(userData);
  try {
    await newUser.save();
    res.send("User signup successful");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Route for getting all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Error occurred while fetching users",
      error: error.message,
    });
  }
});

//Route for getting user by email

app.get("/getUserByEmail", async (req, res) => {
  const { email } = req.body;
  try {
    const userEmail = await User.find({ email });
    if (userEmail.length === 0) {
      return res.status(404).json("user not found");
    } else {
      return res.status(200).json(userEmail);
    }
  } catch (error) {
    return res.status(500).json({
      message: "Error occurred while fetching the user",
      error: error.message,
    });
  }
});

//route for getting user by Id
app.get("/getUserById", async (req, res) => {
  const { _id } = req.body;
  try {
    const user = await User.findById(_id);
    if (!user) {
      return res.status(404).json("user not found");
    } else {
      return res.status(200).json(user);
    }
  } catch (error) {
    return res.status(500).json({
      message: "Error occurred while fetching the user",
      error: error.message,
    });
  }
});

//route for deleting user by Id in db
app.delete("/deleteUserById", async (req, res) => {
  const { _id } = req.body;
  try {
    const user = await User.findByIdAndDelete(_id);
    if (!user) {
      return res.status(404).json("user not found..!");
    } else {
      return res.status(200).json("user deleted successfully..!");
    }
  } catch (error) {
    return res.status(500).json({
      message: "Error occurred while deleting the user",
      error: error.message,
    });
  }
});

//route for updating user in db

app.patch("/updateUserById/:userId", async (req, res) => {
  const { userId } = req.params;
  const userData = req.body;
  try {
    const ALLOWED_UPDATES = [
      "firstName",
      "lastName",
      "password",
      "age",
      "photoUrl",
      "about",
      "skills",
    ];
    const isUpdateAllowed = Object.keys(userData).every((k) =>
      ALLOWED_UPDATES.includes(k),
    );

    if (!isUpdateAllowed) {
      return res.status(400).json({
        message: "Update is not allowed",
      });
    }
    const user = await User.findByIdAndUpdate(userId, userData, {
      runValidators: true,
      returnDocument: "after",
    });
    if (!user) {
      return res.status(404).json("user not found");
    } else {
      return res.status(200).json({
        message: "user has been updated successfully",
        data: user,
      });
    }
  } catch (error) {
    return res.status(500).json({
      message: "Error occurred while updating the user",
      error: error.message,
    });
  }
});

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
