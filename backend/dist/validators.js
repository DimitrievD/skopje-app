"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEventValidator = exports.loginValidator = exports.registerValidator = void 0;
const express_validator_1 = require("express-validator");
exports.registerValidator = [
    (0, express_validator_1.body)('email', 'Please include a valid email').isEmail(),
    (0, express_validator_1.body)('password', 'Password is required and must be at least 6 characters').isLength({ min: 6 }),
];
exports.loginValidator = [
    (0, express_validator_1.body)('email', 'Please include a valid email').isEmail(),
    (0, express_validator_1.body)('password', 'Password is required').exists(),
];
exports.createEventValidator = [
    (0, express_validator_1.body)('name', 'Event name is required').not().isEmpty(),
    (0, express_validator_1.body)('date', 'A valid event date is required').optional().isISO8601(),
];
//# sourceMappingURL=validators.js.map