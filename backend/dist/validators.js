"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEventValidator = exports.resendVerificationValidator = exports.passwordResetValidator = exports.passwordResetRequestValidator = exports.loginValidator = exports.registerValidator = void 0;
const express_validator_1 = require("express-validator");
exports.registerValidator = [
    (0, express_validator_1.body)('email', 'Please include a valid email').isEmail(),
    (0, express_validator_1.body)('password', 'Password is required and must be at least 6 characters').isLength({ min: 6 }),
    (0, express_validator_1.body)('firstName', 'First name should be between 2 and 50 characters').optional().isLength({ min: 2, max: 50 }),
    (0, express_validator_1.body)('lastName', 'Last name should be between 2 and 50 characters').optional().isLength({ min: 2, max: 50 }), (0, express_validator_1.body)('username', 'Username should be between 3 and 50 characters and alphanumeric').optional()
        .isLength({ min: 3, max: 50 })
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can only contain letters, numbers and underscores'),
];
exports.loginValidator = [
    (0, express_validator_1.body)('email', 'Please provide email/username and password').not().isEmpty(),
    (0, express_validator_1.body)('password', 'Password is required').exists(),
];
exports.passwordResetRequestValidator = [
    (0, express_validator_1.body)('email', 'Please include a valid email').isEmail(),
];
exports.passwordResetValidator = [
    (0, express_validator_1.body)('token', 'Reset token is required').not().isEmpty(),
    (0, express_validator_1.body)('password', 'Password is required and must be at least 6 characters').isLength({ min: 6 }),
];
exports.resendVerificationValidator = [
    (0, express_validator_1.body)('email', 'Please include a valid email').isEmail(),
];
exports.createEventValidator = [
    (0, express_validator_1.body)('name', 'Event name is required').not().isEmpty(),
    (0, express_validator_1.body)('start_date', 'Start date is required').not().isEmpty().isISO8601(),
    (0, express_validator_1.body)('end_date', 'End date is required').not().isEmpty().isISO8601(), (0, express_validator_1.body)('start_time').optional()
        .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
        .withMessage('Start time must be valid time format'),
    (0, express_validator_1.body)('end_time').optional()
        .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
        .withMessage('End time must be valid time format'),
];
//# sourceMappingURL=validators.js.map