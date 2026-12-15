import mongoose from "mongoose";
const { Schema } = mongoose;
import validator from "validator";

const userSchema = new Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: String,
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate(value) {
      if (!validator.isEmail(value)) {
        throw new Error("Email is not valid");
      }
    },
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    min: 18,
  },
  gender: {
    type: String,
    validate: (value) => {
      if (!["male", "female", "others"].includes(value)) {
        throw new Error("Gender is not valid");
      }
    },
    required: true,
  },
  photoUrl: {
    type: String,
    default:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWLov4CmhznFs5K8nJncA3VDBrPPbK8zVRoPoYwBy3YQ&s=10",
  },
  about: String,
  skills: {
    type: [String],
  },
});

const User = mongoose.model("User", userSchema);
export default User;
