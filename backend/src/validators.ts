import { body } from 'express-validator';

export const registerValidator = [
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password is required and must be at least 6 characters').isLength({ min: 6 }),
    body('firstName', 'First name should be between 2 and 50 characters').optional().isLength({ min: 2, max: 50 }),
    body('lastName', 'Last name should be between 2 and 50 characters').optional().isLength({ min: 2, max: 50 }),    body('username', 'Username should be between 3 and 50 characters and alphanumeric').optional()
        .isLength({ min: 3, max: 50 })
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can only contain letters, numbers and underscores'),
];

export const loginValidator = [
    body('email', 'Please provide email/username and password').not().isEmpty(),
    body('password', 'Password is required').exists(),
];

export const passwordResetRequestValidator = [
    body('email', 'Please include a valid email').isEmail(),
];

export const passwordResetValidator = [
    body('token', 'Reset token is required').not().isEmpty(),
    body('password', 'Password is required and must be at least 6 characters').isLength({ min: 6 }),
];

export const resendVerificationValidator = [
    body('email', 'Please include a valid email').isEmail(),
];

export const createEventValidator = [
    body('name', 'Event name is required').not().isEmpty(),
    body('start_date', 'Start date is required').not().isEmpty().isISO8601(),
    body('end_date', 'End date is required').not().isEmpty().isISO8601(),    body('start_time').optional()
        .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
        .withMessage('Start time must be valid time format'),
    body('end_time').optional()
        .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
        .withMessage('End time must be valid time format'),
];