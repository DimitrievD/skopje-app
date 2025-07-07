import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

/**
 * Middleware to validate request body using Zod schema
 */
export const validateBody = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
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
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Middleware to validate query parameters using Zod schema
 */
export const validateQuery = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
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
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Middleware to validate route parameters using Zod schema
 */
export const validateParams = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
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
    } catch (error) {
      next(error);
    }
  };
};
