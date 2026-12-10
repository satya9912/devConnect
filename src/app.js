import express from 'express';
const app = express();
import User from './models/user.js';
import connectDB from './config/database.js';

app.use(express.json());

//signup route
app.post('/signup', async (req, res) => {
    // Handle user signup logic here
    console.log('Signup request received:', req.body);
    const userData = req.body;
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
