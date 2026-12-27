import schema from "mongoose";

const connectionRequestSchema = new schema({
    senderId: {
        type: schema.Types.ObjectId,
        required: true
    },
    receiverId: {
        type: schema.Types.ObjectId,
        required: true  
    },
    status: {
        required: true,
        type: String,
        enum: ["interested", "ignored", "accepted", "rejected"],
        required: true,
        message: "Connection request status is not supported"
    },
}, { timestamps: true });

const connectionRequestModel = schema.model("connectionRequest", connectionRequestSchema);

export default connectionRequestModel;
