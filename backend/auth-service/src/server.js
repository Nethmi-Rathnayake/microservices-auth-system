const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/database');
const authController = require('./controllers/authController');
const { validateRegister, validateLogin } = require('./utils/validation');
const { protect } = require('./middleware/authMiddleware');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.post('/api/auth/register', validateRegister, authController.register);
app.post('/api/auth/login', validateLogin, authController.login);
app.get('/api/auth/verify', protect, (req, res) => {
    res.json({ success: true, user: req.user });
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', service: 'auth-service', timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        message: 'Something went wrong!' 
    });
});

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`\n🚀 Auth Service is running!`);
        console.log(`📍 URL: http://localhost:${PORT}`);
        console.log(`❤️  Health: http://localhost:${PORT}/health`);
        console.log(`📋 API Routes:`);
        console.log(`   POST   /api/auth/register - Register user`);
        console.log(`   POST   /api/auth/login    - Login user`);
        console.log(`   GET    /api/auth/verify   - Verify token`);
    });
};

startServer();