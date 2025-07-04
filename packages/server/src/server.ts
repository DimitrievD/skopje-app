import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config';
import { startServerWithPortCleanup } from './utils/portManager';
import { EmailService } from './services/emailService';
import { Pool } from 'pg';
import apiV1Routes from './api/v1';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const app = express();

// Database Pool
const pool = new Pool({
    connectionString: config.databaseUrl,
});

// Initialize database with seed data
async function initializeDatabase() {
    try {
        console.log('🗃️  Initializing database with user profiles...');
        await execAsync('npx tsx src/prisma/simple-seed.ts');
        console.log('✅ Database initialized successfully');
        
        // Run dummy data seeding
        console.log('🌱 Running dummy data seeding...');
        const { seedDummyData } = await import('./scripts/seedDummyData');
        await seedDummyData();
        
    } catch (error) {
        console.error('❌ Database initialization failed:', error);
        // Don't crash the server if seeding fails - might be already seeded
    }
}

// Initialize email service
EmailService.initialize();

// --- MIDDLEWARE SETUP ---
// CORS Configuration for Public Development
const corsOptions = {
  origin: [
    'http://localhost:3000', // Local development
    'http://localhost:5173', // Vite default port
    config.corsOrigin, // Public frontend URL from environment
    config.frontendUrl, // Alternative frontend URL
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

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`📨 ${req.method} ${req.url} - ${new Date().toISOString()}`);
    if (req.body && Object.keys(req.body).length > 0) {
        console.log('📋 Body:', req.body);
    }
    next();
});

// --- ROUTES ---
app.use('/api/v1', apiV1Routes);

// Backward compatibility - expose v1 routes directly under /api
app.use('/api', apiV1Routes);

// --- ERROR HANDLING ---
app.use((err: any, req: any, res: any, next: any) => {
    console.error('Error:', err);
    res.status(500).json({ message: 'Internal server error' });
});

// --- SERVER START WITH AUTO PORT CLEANUP ---
const portNumber = typeof config.port === 'string' ? parseInt(config.port, 10) : config.port;

// Initialize database and start server
async function startServer() {
    await initializeDatabase();
    
    startServerWithPortCleanup(app, portNumber, () => {
        console.log(`Backend server is running on http://localhost:${portNumber}`);
        if (config.disableAuth) {
            console.warn('**************************************');
            console.warn('**  Authentication is DISABLED!     **');
            console.warn('**  Running in insecure test mode.  **');
            console.warn('**************************************');
        }
    });
}

startServer().catch(console.error);