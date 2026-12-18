import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/user.js";
const userAuth = async (req, res, next) => {
    // const isPasswordValid = await bcrypt.compare(password, hashedpassword);
    //     if (!isPasswordValid) {
    //       return res.status(401).json({ message: "Invalid credentials" });
    //     } else {
    //     const jwt = jsonwebtoken.sign({ userId: user._id }, "satya@9556");
    //     res.cookie('token', jwt);
    //     res.status(200).json({ message: "Login successful" });
    //     }
    const token = req.cookies.token;
    if(!token){
       return res.status(401).json({message: "Unauthorized: No token provided"});
    }
    const jwt = jsonwebtoken.verify(token, "satya@9556");
    const user = await User.findById(jwt.userId);

    if(!user){
        return res.status(404).json({message: 'user not found'});
    }
    req.user = user;
    next();   
}

export default userAuth;