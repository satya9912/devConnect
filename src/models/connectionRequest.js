import mongoose from 'mongoose';
import User from './user.js';

const connectionRequestSchema = new mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: User
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true  
    },
    status: {
        type: String,
        enum: ["interested", "ignored", "accepted", "rejected"],
        required: true,
        message: "Connection request status is not supported"
    },
}, { timestamps: true });

connectionRequestSchema.index({senderId:1 , receiverId:1});

connectionRequestSchema.pre("save", function() {
    const connectionRequest = this;
    if(connectionRequest.senderId.equals(connectionRequest.receiverId)){
        throw new Error("senderId and receiver's ids are same");
    }
});

const connectionRequestModel = mongoose.model("connectionRequest", connectionRequestSchema);

export default connectionRequestModel;
