import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config';
import routes from './routes';
import { startServerWithPortCleanup } from './utils/portManager';
import { EmailService } from './services/emailService';

const app = express();

// Initialize email service
EmailService.initialize();

// --- MIDDLEWARE SETUP ---
app.use(cors({ 
    origin: config.corsOrigin, 
    credentials: true 
}));
app.use(express.json());
app.use(cookieParser());

// --- ROUTES ---
app.use('/api', routes);

// --- ERROR HANDLING ---
app.use((err: any, req: any, res: any, next: any) => {
    console.error('Error:', err);
    res.status(500).json({ message: 'Internal server error' });
});

// --- SERVER START WITH AUTO PORT CLEANUP ---
const portNumber = typeof config.port === 'string' ? parseInt(config.port, 10) : config.port;

startServerWithPortCleanup(app, portNumber, () => {
    console.log(`Backend server is running on http://localhost:${portNumber}`);
    if (config.disableAuth) {
        console.warn('**************************************');
        console.warn('**  Authentication is DISABLED!     **');
        console.warn('**  Running in insecure test mode.  **');
        console.warn('**************************************');
    }
});