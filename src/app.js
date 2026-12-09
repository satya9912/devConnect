const express = require('express');
const app = express();
const adminAuth = require('./middleware/adminAuth');
const userAuth = require('./middleware/userAuth');

// app.use('/test', (req, res) => {
//     res.send('Hello, World! test');
// });..............

app.use('/admin', adminAuth);

app.get('/admin', (req, res) => {
    res.send('Hello, Admin!');
});

app.get('/admin/getAllUsers', (req, res) => {
    // Handle the GET request to retrieve all users
    res.send('List of all users');
});

app.post('/admin/createUser', (req, res) => {
    // Handle the POST request to create a new user
    res.send('User created successfully');
});

app.get('/user/login', (req, res) => {
    console.log('handling user get request')
    res.send('login successful');
});

app.get('/user', userAuth, (req, res) => {
    console.log('handling user get request')
    res.send('Hello, User!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});