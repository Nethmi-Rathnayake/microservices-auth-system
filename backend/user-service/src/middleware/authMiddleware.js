const jwt = require('jsonwebtoken');

// JWT token එක verify කරන middleware එක
const protect = async (req, res, next) => {
    let token;

    // Authorization header එකෙන් token එක ගන්නවා
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            
            // Token එක verify කරනවා
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;  // decoded data එක request එකට attach කරනවා
            next();
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized, token failed'
            });
        }
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized, no token'
        });
    }
};

module.exports = { protect };