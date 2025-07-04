"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
const child_process_1 = require("child_process");
const util_1 = require("util");
const execAsync = (0, util_1.promisify)(child_process_1.exec);
const app = (0, express_1.default)();
// Database Pool
const pool = new pg_1.Pool({
    connectionString: config_1.config.databaseUrl,
});
// Initialize database with seed data
async function initializeDatabase() {
    try {
        console.log('🗃️  Initializing database with user profiles...');
        await execAsync('npx tsx src/prisma/simple-seed.ts');
        console.log('✅ Database initialized successfully');
        // Run dummy data seeding
        console.log('🌱 Running dummy data seeding...');
        const { seedDummyData } = await Promise.resolve().then(() => __importStar(require('./scripts/seedDummyData')));
        await seedDummyData();
    }
    catch (error) {
        console.error('❌ Database initialization failed:', error);
        // Don't crash the server if seeding fails - might be already seeded
    }
}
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
// Initialize database and start server
async function startServer() {
    await initializeDatabase();
    (0, portManager_1.startServerWithPortCleanup)(app, portNumber, () => {
        console.log(`Backend server is running on http://localhost:${portNumber}`);
        if (config_1.config.disableAuth) {
            console.warn('**************************************');
            console.warn('**  Authentication is DISABLED!     **');
            console.warn('**  Running in insecure test mode.  **');
            console.warn('**************************************');
        }
    });
}
startServer().catch(console.error);
