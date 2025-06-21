import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config';
import routes from './routes';

const app = express();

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

// --- SERVER START ---
app.listen(config.port, () => {
    console.log(`Backend server is running on http://localhost:${config.port}`);
    if (config.disableAuth) {
        console.warn('**************************************');
        console.warn('**  Authentication is DISABLED!     **');
        console.warn('**  Running in insecure test mode.  **');
        console.warn('**************************************');
    }
});