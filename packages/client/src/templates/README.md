# API Templates

This folder contains JSON templates for all the API endpoints in the YourSkopje application. These templates serve as examples of the expected request and response formats for the Java Spring Boot backend.

## Files Overview

- **articles.json** - Article creation and response templates
- **auth.json** - Authentication (login, register, profile) templates
- **categories.json** - Category management templates
- **events.json** - Event creation, update, and listing templates
- **locations.json** - Location management templates
- **tags.json** - Tag management templates
- **users.json** - User management templates
- **venues.json** - Venue management templates
- **venue-ratings.json** - Venue rating system templates
- **api-responses.json** - Common API response templates (health, errors, etc.)

## Usage

These templates can be used for:
1. API documentation
2. Frontend development reference
3. Testing with tools like Postman
4. Mock data generation
5. Understanding the expected data structure

## API Base URL

The backend Java Spring Boot API runs on: `http://localhost:8080/api/v1`

## Common Response Format

All API responses follow this general structure:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ },
  "timestamp": "2025-07-17T10:00:00"
}
```

For errors:

```json
{
  "success": false,
  "message": "Error description",
  "error": "ERROR_CODE",
  "timestamp": "2025-07-17T10:00:00"
}
```

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```
