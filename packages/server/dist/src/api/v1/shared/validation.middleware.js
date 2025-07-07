"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateParams = exports.validateQuery = exports.validateBody = void 0;
/**
 * Middleware to validate request body using Zod schema
 */
const validateBody = (schema) => {
    return (req, res, next) => {
        try {
            const validationResult = schema.safeParse(req.body);
            if (!validationResult.success) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid input data',
                    details: validationResult.error.errors
                });
            }
            // Replace req.body with validated data
            req.body = validationResult.data;
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.validateBody = validateBody;
/**
 * Middleware to validate query parameters using Zod schema
 */
const validateQuery = (schema) => {
    return (req, res, next) => {
        try {
            const validationResult = schema.safeParse(req.query);
            if (!validationResult.success) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid query parameters',
                    details: validationResult.error.errors
                });
            }
            // Replace req.query with validated data
            req.query = validationResult.data;
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.validateQuery = validateQuery;
/**
 * Middleware to validate route parameters using Zod schema
 */
const validateParams = (schema) => {
    return (req, res, next) => {
        try {
            const validationResult = schema.safeParse(req.params);
            if (!validationResult.success) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid route parameters',
                    details: validationResult.error.errors
                });
            }
            // Replace req.params with validated data
            req.params = validationResult.data;
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.validateParams = validateParams;
