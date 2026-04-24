const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { createProxyMiddleware } = require('http-proxy-middleware');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
    windowMs: process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000, // 15 minutes
    max: process.env.RATE_LIMIT_MAX_REQUESTS || 100, // limit each IP to 100 requests per windowMs
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again later.'
    }
});
app.use('/api', limiter);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        service: 'API Gateway',
        timestamp: new Date(),
        services: {
            auth: process.env.AUTH_SERVICE_URL,
            user: process.env.USER_SERVICE_URL
        }
    });
});

// API Routes với proxy

// Auth Service routes
app.use('/api/auth', createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: {
        '^/api/auth': '/api/auth'
    },
    onProxyReq: (proxyReq, req, res) => {
        console.log(`[AUTH Service] ${req.method} ${req.url}`);
    },
    onError: (err, req, res) => {
        console.error('Auth Service Error:', err);
        res.status(503).json({
            success: false,
            message: 'Auth Service is unavailable'
        });
    }
}));

// User Service routes
app.use('/api/users', createProxyMiddleware({
    target: process.env.USER_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: {
        '^/api/users': '/api/users'
    },
    onProxyReq: (proxyReq, req, res) => {
        console.log(`[User Service] ${req.method} ${req.url}`);
        // Forward authorization header
        if (req.headers.authorization) {
            proxyReq.setHeader('Authorization', req.headers.authorization);
        }
    },
    onError: (err, req, res) => {
        console.error('User Service Error:', err);
        res.status(503).json({
            success: false,
            message: 'User Service is unavailable'
        });
    }
}));

// Root route
app.get('/', (req, res) => {
    res.json({
        name: 'API Gateway',
        version: '1.0.0',
        status: 'running',
        endpoints: {
            health: 'GET /health',
            auth: 'POST /api/auth/register, POST /api/auth/login, GET /api/auth/verify',
            users: 'GET /api/users/:userId, PUT /api/users/profile'
        },
        services: {
            auth_service: process.env.AUTH_SERVICE_URL,
            user_service: process.env.USER_SERVICE_URL
        }
    });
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
    console.error('Gateway Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal Gateway Error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════════════╗
║                    API GATEWAY STARTED                    ║
╠══════════════════════════════════════════════════════════╣
║  Gateway URL: http://localhost:${PORT}                      ║
║  Auth Service: ${process.env.AUTH_SERVICE_URL}             ║
║  User Service: ${process.env.USER_SERVICE_URL}             ║
╠══════════════════════════════════════════════════════════╣
║  Available Routes:                                        ║
║  POST   /api/auth/register  - Register user              ║
║  POST   /api/auth/login     - Login user                 ║
║  GET    /api/auth/verify    - Verify token               ║
║  GET    /api/users/:id      - Get user profile           ║
║  PUT    /api/users/profile  - Update profile             ║
║  GET    /api/users          - Get all users (admin)      ║
╚══════════════════════════════════════════════════════════╝
    `);
});