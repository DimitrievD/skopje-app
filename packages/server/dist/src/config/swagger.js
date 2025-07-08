"use strict";
// packages/server/src/config/swagger.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const path_1 = __importDefault(require("path"));
// Read package.json safely
let packageJson;
try {
    packageJson = require('../../package.json');
}
catch (error) {
    packageJson = { version: '1.0.0' };
}
const options = {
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
        path_1.default.join(__dirname, '../api/v1/**/*.routes.ts'),
        path_1.default.join(__dirname, '../api/v1/**/*.dto.ts'),
    ],
};
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(options);
