const axios = require('axios');

const validateToken = async (req, res, next) => {
    const token = req.headers.authorization;
    
    if (!token && req.path.includes('/users/')) {
        return next(); // Public user routes
    }
    
    if (!token && req.path === '/api/users/profile') {
        return res.status(401).json({
            success: false,
            message: 'No token provided'
        });
    }
    
    try {
        const response = await axios.get(`${process.env.AUTH_SERVICE_URL}/api/auth/verify`, {
            headers: { Authorization: token }
        });
        
        if (response.data.success) {
            req.user = response.data.user;
            next();
        } else {
            res.status(401).json({
                success: false,
                message: 'Invalid token'
            });
        }
    } catch (error) {
        res.status(401).json({
            success: false,
            message: 'Token verification failed'
        });
    }
};

module.exports = { validateToken };