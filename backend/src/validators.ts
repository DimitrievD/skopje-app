import { body } from 'express-validator';

export const registerValidator = [
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password is required and must be at least 6 characters').isLength({ min: 6 }),
];

export const loginValidator = [
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password is required').exists(),
];

export const createEventValidator = [
    body('name', 'Event name is required').not().isEmpty(),
    body('date', 'A valid event date is required').optional().isISO8601(),
];