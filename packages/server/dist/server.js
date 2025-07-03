"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const config_1 = require("./config");
const portManager_1 = require("./utils/portManager");
const emailService_1 = require("./services/emailService");
const pg_1 = require("pg");
const v1_1 = __importDefault(require("./api/v1"));
const app = (0, express_1.default)();
// Database Pool
const pool = new pg_1.Pool({
    connectionString: config_1.config.databaseUrl,
});
// Initialize email service
emailService_1.EmailService.initialize();
// --- MIDDLEWARE SETUP ---
// CORS Configuration for Public Development
const corsOptions = {
    origin: [
        'http://localhost:3000', // Local development
        'http://localhost:5173', // Vite default port
        config_1.config.corsOrigin, // Public frontend URL from environment
        config_1.config.frontendUrl, // Alternative frontend URL
    ].filter(Boolean), // Remove undefined values
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
        'Origin',
        'X-Requested-With',
        'Content-Type',
        'Accept',
        'Authorization',
        'Cache-Control',
    ],
    exposedHeaders: ['set-cookie'],
    maxAge: 86400, // 24 hours
};
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
// Request logging middleware
app.use((req, res, next) => {
    console.log(`📨 ${req.method} ${req.url} - ${new Date().toISOString()}`);
    if (req.body && Object.keys(req.body).length > 0) {
        console.log('📋 Body:', req.body);
    }
    next();
});
// --- ROUTES ---
app.use('/api/v1', v1_1.default);
// Backward compatibility - expose v1 routes directly under /api
app.use('/api', v1_1.default);
// --- ERROR HANDLING ---
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ message: 'Internal server error' });
});
// --- SERVER START WITH AUTO PORT CLEANUP ---
const portNumber = typeof config_1.config.port === 'string' ? parseInt(config_1.config.port, 10) : config_1.config.port;
(0, portManager_1.startServerWithPortCleanup)(app, portNumber, () => {
    console.log(`Backend server is running on http://localhost:${portNumber}`);
    if (config_1.config.disableAuth) {
        console.warn('**************************************');
        console.warn('**  Authentication is DISABLED!     **');
        console.warn('**  Running in insecure test mode.  **');
        console.warn('**************************************');
    }
});
