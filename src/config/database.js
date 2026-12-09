const dbString = 'mongodb+srv://satyakarri22_db_user:82u3dsRrjFq4ybJj@devconnect.hzor5do.mongodb.net/devConnect';
import mongoose from 'mongoose';

const connectDB = async () => {
    await mongoose.connect(dbString);
}

export default connectDB;