// packages/server/src/config/swagger.ts

import swaggerJsdoc from 'swagger-jsdoc';
import path from 'path';

// Read package.json safely
let packageJson;
try {
  packageJson = require('../../package.json');
} catch (error) {
  packageJson = { version: '1.0.0' };
}

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'YourSkopje API',
      version: packageJson.version,
      description: 'Official API documentation for the YourSkopje platform, covering authentication, events, articles, and more.',
      contact: {
        name: 'YourSkopje Support',
        url: 'https://yourskopje.com',
      },
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 8000}/api/v1`,
        description: 'Development Server V1',
      },
    ],
    // Add security definitions for JWT
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter JWT token',
        },
      },
      // Schemas will be defined directly in the DTO files
      schemas: {},
    },
    // Apply security globally to all endpoints that don't override it
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  // Path to the API docs files - use absolute paths to be safe
  apis: [
    path.join(__dirname, '../api/v1/**/*.routes.ts'),
    path.join(__dirname, '../api/v1/**/*.dto.ts'),
  ],
};

export const swaggerSpec = swaggerJsdoc(options);