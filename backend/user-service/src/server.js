const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/database');
const userController = require('./controllers/userController');
const { protect } = require('./middleware/authMiddleware');

// Environment variables load කරනවා
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());                    // Cross-origin requests allow කරනවා
app.use(express.json());            // JSON data parse කරනවා
app.use(express.urlencoded({ extended: true }));  // URL encoded data parse කරනවා

// Request logging middleware (debugging සඳහා)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// ============= PUBLIC ROUTES (Auth Service එකට call කරන්න පුළුවන්) =============

// නව profile එකක් create කරනවා (Auth Service එකෙන් register වෙද්දී call වෙනවා)
app.post('/api/users/profile', userController.createProfile);

// User ID එකෙන් profile එක get කරනවා (Auth Service එකෙන් login වෙද්දී)
app.get('/api/users/:userId', userController.getProfile);

// ============= PROTECTED ROUTES (JWT token එකක් ඕන) =============

// Profile එක update කරනවා (user එකටම විතරයි)
app.put('/api/users/profile', protect, userController.updateProfile);

// All profiles get කරනවා (admin users සඳහා)
app.get('/api/users', protect, userController.getAllProfiles);

// Profile එක delete කරනවා (admin users සඳහා)
app.delete('/api/users/:userId', protect, userController.deleteProfile);

// ============= HEALTH CHECK =============
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        service: 'user-service', 
        timestamp: new Date(),
        uptime: process.uptime()
    });
});

// ============= 404 ERROR HANDLER =============
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});

// ============= GLOBAL ERROR HANDLER =============
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({ 
        success: false, 
        message: 'Something went wrong on the server!',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// ============= START SERVER =============
const startServer = async () => {
    try {
        // Database එකට connect වෙනවා
        await connectDB();
        
        // Server එක start කරනවා
        app.listen(PORT, () => {
            console.log(`\n🚀 User Service is running!`);
            console.log(`📍 URL: http://localhost:${PORT}`);
            console.log(`❤️  Health: http://localhost:${PORT}/health`);
            console.log(`📋 API Routes:`);
            console.log(`   POST   /api/users/profile   - Create profile`);
            console.log(`   GET    /api/users/:userId   - Get profile`);
            console.log(`   PUT    /api/users/profile   - Update profile (Protected)`);
            console.log(`   GET    /api/users           - Get all profiles (Protected)`);
            console.log(`   DELETE /api/users/:userId   - Delete profile (Protected)`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

// Server එක start කරනවා
startServer();