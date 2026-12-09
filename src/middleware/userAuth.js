const userAuth = (req, res, next) => {
    const token = 'xyz';
    const isValidToken = token === 'xyz'; // Replace with your actual token validation logic

    console.log('User authentication middleware executed');

    if (!isValidToken) {
        return res.status(401).send('Unauthorized');
    }
    next();
}

module.exports = userAuth;