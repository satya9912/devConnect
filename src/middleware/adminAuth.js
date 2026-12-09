const adminAuth = (req, res, next) => {
    const token = 'xyz';
    const isValidToken = token === 'xyz'; // Replace with your actual token validation logic

    if (!isValidToken) {
        return res.status(401).send('Unauthorized');
    }
    next();
}

export default adminAuth;   