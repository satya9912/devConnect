import mongoose from "mongoose";
const { Schema } = mongoose;
import validator from "validator";
import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcrypt"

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

userSchema.methods.getJWT = function(){
    const user = this;
    const JWT = jsonwebtoken.sign({ userId: user._id }, "satya@9556", { expiresIn: '7d' });
    return JWT;
    },

userSchema.methods.checkIsPasswordValid = async function (passwordFromUser) {
      const user = this;
      const isPasswordValid = await bcrypt.compare(passwordFromUser, user.password);
      return isPasswordValid;
    }

const User = mongoose.model("User", userSchema);
export default User;
