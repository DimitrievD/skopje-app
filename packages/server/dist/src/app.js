"use strict";
// packages/server/src/app.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const config_1 = require("./config");
const emailService_1 = require("./services/emailService");
const pg_1 = require("pg");
const v1_1 = __importDefault(require("./api/v1"));
// --- SWAGGER IMPORTS ---
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_1 = require("./config/swagger");
const app = (0, express_1.default)();
// Database Pool
const pool = new pg_1.Pool({
    connectionString: config_1.config.databaseUrl,
});
// Initialize email service
emailService_1.EmailService.initialize();
// --- CORE MIDDLEWARE SETUP ---
// This must come before any routes.
const corsOptions = {
    origin: [
        'http://localhost:3000',
        'http://localhost:5173',
        config_1.config.corsOrigin,
        config_1.config.frontendUrl,
    ].filter(Boolean),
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
    maxAge: 86400,
};
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
// Request logging middleware
if (process.env.NODE_ENV !== 'test') {
    app.use((req, res, next) => {
        console.log(`📨 ${req.method} ${req.url} - ${new Date().toISOString()}`);
        if (req.body && Object.keys(req.body).length > 0) {
            console.log('📋 Body:', req.body);
        }
        next();
    });
}
// --- SWAGGER UI ROUTE ---
// This is the crucial part. It must be defined here, after core middleware
// but BEFORE your main API routes and error handlers.
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec));
// --- API ROUTES ---
// Your application's routes are defined after the swagger route.
app.use('/api/v1', v1_1.default);
app.use('/api', v1_1.default); // Backward compatibility
// --- FINAL ERROR HANDLING ---
// This must be the LAST middleware added.
app.use((err, req, res, next) => {
    console.error('Error:', err);
    // Avoid sending a response if one has already been sent
    if (!res.headersSent) {
        res.status(500).json({ message: 'Internal server error' });
    }
});
exports.default = app;
