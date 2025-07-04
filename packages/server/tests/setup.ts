import { config } from 'dotenv';

// Load environment variables from .env file
config();

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-key';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'file:./data/app.db';

// Test timeout is configured in jest.config.js
