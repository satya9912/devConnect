import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "./config/database.js";
//routes
import authRoute from "./routes/auth.js";
import profileRoute from "./routes/profile.js";
import requestRoute from "./routes/request.js";
import userRouter from "./routes/user.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/", authRoute);
app.use("/", profileRoute);
app.use("/", requestRoute);
app.use("/", userRouter);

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




