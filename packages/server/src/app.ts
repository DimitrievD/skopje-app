// packages/server/src/app.ts

import express, { Express } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config';
import { EmailService } from './services/emailService';
import { Pool } from 'pg';
import apiV1Routes from './api/v1';

// --- SWAGGER IMPORTS ---
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';

const app: Express = express();

// Database Pool
const pool = new Pool({
    connectionString: config.databaseUrl,
});

// Initialize email service
EmailService.initialize();

// --- CORE MIDDLEWARE SETUP ---
// This must come before any routes.
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    config.corsOrigin,
    config.frontendUrl,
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

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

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
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// --- API ROUTES ---
// Your application's routes are defined after the swagger route.
app.use('/api/v1', apiV1Routes);
app.use('/api', apiV1Routes); // Backward compatibility

// --- FINAL ERROR HANDLING ---
// This must be the LAST middleware added.
app.use((err: any, req: any, res: any, next: any) => {
    console.error('Error:', err);
    // Avoid sending a response if one has already been sent
    if (!res.headersSent) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

export default app;