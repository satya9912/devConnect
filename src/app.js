const express = require('express');
const app = express();

app.use('/test', (req, res) => {
    res.send('Hello, World!');
});

app.get('/hello', (req, res) => {
    res.send('Welcome to the DevLink Backend!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});