"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncHandler = exports.errorHandler = void 0;
const zod_1 = require("zod");
const logger_middleware_1 = require("./logger.middleware");
const errorHandler = (error, req, res, next) => {
    let statusCode = 500;
    let message = 'Internal Server Error';
    let details = undefined;
    if (error instanceof zod_1.ZodError) {
        statusCode = 400;
        message = 'Validation Error';
        details = error.errors.map(err => ({
            path: err.path.join('.'),
            message: err.message,
        }));
    }
    else if ('statusCode' in error && error.statusCode) {
        statusCode = error.statusCode;
        message = error.message;
    }
    else if (error.name === 'JsonWebTokenError') {
        statusCode = 401;
        message = 'Invalid token';
    }
    else if (error.name === 'TokenExpiredError') {
        statusCode = 401;
        message = 'Token expired';
    }
    logger_middleware_1.logger.error({
        error: error.message,
        stack: error.stack,
        url: req.url,
        method: req.method,
    });
    res.status(statusCode).json({
        success: false,
        error: message,
        details,
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
    });
};
exports.errorHandler = errorHandler;
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};
exports.asyncHandler = asyncHandler;
