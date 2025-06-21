import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { query } from './db';
import { validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Import middlewares and validators
import { protect, authorize } from './middleware';
import { registerValidator, loginValidator, createEventValidator } from './validators';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key-that-should-be-in-env';

// --- MIDDLEWARE SETUP ---
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(cookieParser());

// --- AUTH ROUTES ---
app.post('/api/auth/register', registerValidator, async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    try {
        let user = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length > 0) return res.status(400).json({ message: 'User already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUserResult = await query(
            'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, role',
            [email, hashedPassword]
        );
        res.status(201).json(newUserResult.rows[0]);
    } catch (err) {
        console.error((err as Error).message);
        res.status(500).send('Server error');
    }
});

app.post('/api/auth/login', loginValidator, async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    try {
        let userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) return res.status(400).json({ message: 'Invalid credentials' });
        
        const user = userResult.rows[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
        
        const payload = { id: user.id, role: user.role };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 24 * 60 * 60 * 1000, // 1 day
            sameSite: 'strict',
        });
        
        res.json({ id: user.id, email: user.email, role: user.role });
    } catch (err) {
        console.error((err as Error).message);
        res.status(500).send('Server error');
    }
});

app.post('/api/auth/logout', (req, res) => {
    res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
    res.status(200).json({ message: 'Logged out successfully' });
});

app.get('/api/auth/me', protect, async (req, res) => {
    try {
        const userResult = await query('SELECT id, email, role FROM users WHERE id = $1', [req.user!.id]);
        if (userResult.rows.length === 0) return res.status(404).json({ message: 'User not found' });
        res.json(userResult.rows[0]);
    } catch (err) {
        res.status(500).send('Server error');
    }
});


// --- EVENT ROUTES ---
app.post('/api/events', protect, authorize('creator'), createEventValidator, async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, description, date } = req.body;
    try {
        const newEvent = await query(
            'INSERT INTO events (name, description, date, creator_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, description, date, req.user!.id]
        );
        res.status(201).json(newEvent.rows[0]);
    } catch (err) {
        console.error((err as Error).message);
        res.status(500).send('Server Error');
    }
});

app.get('/api/events', async (req, res) => {
    try {
        const events = await query('SELECT * FROM events ORDER BY date DESC');
        res.json(events.rows);
    } catch (err) {
        console.error((err as Error).message);
        res.status(500).send('Server Error');
    }
});

// --- TRACKING ROUTE (remains the same) ---
// Note: We will use the existing tracking endpoint without changes.

// --- SERVER START ---
app.listen(port, () => {
    console.log(`Backend server is running on http://localhost:${port}`);
    if(process.env.DISABLE_AUTH === 'true') {
        console.warn('**************************************');
        console.warn('**  Authentication is DISABLED!     **');
        console.warn('**  Running in insecure test mode.  **');
        console.warn('**************************************');
    }
});