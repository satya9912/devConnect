import express from 'express';
const app = express();
import User from './models/user.js';
import connectDB from './config/database.js';

app.use(express.json());

app.post('/signup', async (req, res) => {
    // Handle user signup logic here
    const userData = {
    firstName: "virat",
    lastName: "kohli",
    email: "virat@gmail.com",
    password: "hashedPassword123",
    age: 25,
    gender: "Male"
    };
    const newUser = new User(userData);
    try{
        await newUser.save();
        res.send('User signup successful');
    } catch (error) {
        res.status(500).send('Error occurred while signing up the user');
    }
});

connectDB().then(() => {
      console.log('Connected to the database');
        app.listen(3000, () => {
        console.log('Server is running on port 3000');
        });
}).catch((error) => {
  console.error('Database connection error:', error);
});
