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
    body('start_date', 'Start date is required').not().isEmpty().isISO8601(),
    body('end_date', 'End date is required').not().isEmpty().isISO8601(),
    body('start_time', 'Start time must be valid time format').optional().matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    body('end_time', 'End time must be valid time format').optional().matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
];