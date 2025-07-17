# Frontend - Java Backend Integration

This document describes the updated frontend configuration to work with the Java Spring Boot backend.

## Overview

The frontend has been updated to connect to the Java Spring Boot backend running on port 8080. All API services have been rewritten to match the new backend structure and response formats.

## Key Changes

### 1. API Configuration
- Updated base URL from `http://localhost:8000` to `http://localhost:8080`
- Modified API interceptors for JWT token handling
- Updated CORS configuration

### 2. Type Definitions
- Updated TypeScript interfaces to match Java backend entities
- Added new types for API responses (`ApiResponse<T>`, `PaginatedResponse<T>`)
- Maintained backward compatibility with existing components

### 3. Service Layer
- Complete rewrite of API services in `src/services/api.ts`
- All services now use proper TypeScript types
- Support for all Java backend endpoints

### 4. Authentication
- Updated AuthContext to use new authService
- JWT token handling for authenticated requests
- Support for cookie-based sessions

## Available Services

### Authentication Service (`authService`)
- `login(credentials)` - User login
- `register(userData)` - User registration  
- `getProfile()` - Get current user profile
- `logout()` - User logout

### Events Service (`eventService`)
- `getEvents(params)` - List events with pagination/filtering
- `getEvent(id)` - Get single event
- `getEventBySlug(slug)` - Get event by slug
- `getFeaturedEvents()` - Get featured events
- `getRelatedEvents(id)` - Get related events
- `createEvent(data)` - Create new event
- `updateEvent(id, data)` - Update event
- `deleteEvent(id)` - Delete event
- `getEventCategories()` - Get categories
- `getEventTags()` - Get tags

### Venues Service (`venueService`)
- `getVenues(params)` - List venues with pagination/filtering
- `getVenue(id)` - Get single venue
- `createVenue(data)` - Create new venue
- `updateVenue(id, data)` - Update venue
- `deleteVenue(id)` - Delete venue
- `getVenueEvents(id)` - Get events at venue

### Categories Service (`categoryService`)
- `getCategories()` - List all categories
- `getCategory(id)` - Get single category
- `createCategory(data)` - Create new category
- `updateCategory(id, data)` - Update category
- `deleteCategory(id)` - Delete category

### Locations Service (`locationService`)
- `getLocations()` - List all locations
- `getLocation(id)` - Get single location
- `createLocation(data)` - Create new location
- `updateLocation(id, data)` - Update location
- `deleteLocation(id)` - Delete location

### Tags Service (`tagService`)
- `getTags()` - List all tags
- `getTag(id)` - Get single tag
- `createTag(data)` - Create new tag
- `updateTag(id, data)` - Update tag
- `deleteTag(id)` - Delete tag

### Users Service (`userService`)
- `getUsers(params)` - List users with pagination
- `getUser(id)` - Get single user
- `updateUser(id, data)` - Update user
- `deleteUser(id)` - Delete user

### Articles Service (`articleService`)
- `getArticles(params)` - List articles with pagination/filtering
- `getArticle(id)` - Get single article
- `getArticleBySlug(slug)` - Get article by slug
- `createArticle(data)` - Create new article
- `updateArticle(id, data)` - Update article
- `deleteArticle(id)` - Delete article

### Venue Ratings Service (`venueRatingService`)
- `getVenueRatings(venueId, params)` - Get ratings for venue
- `createVenueRating(venueId, data)` - Create rating
- `updateVenueRating(venueId, ratingId, data)` - Update rating
- `deleteVenueRating(venueId, ratingId)` - Delete rating

### Health Service (`healthService`)
- `checkHealth()` - API health check
- `getApiInfo()` - Get API information

## Usage Examples

### Authentication
```typescript
import { authService } from './services/api';

// Login
const response = await authService.login({
  email: 'user@example.com',
  password: 'password123'
});

if (response.success) {
  const user = response.data.user;
  const token = response.data.token;
}
```

### Events
```typescript
import { eventService } from './services/api';

// Get events with filtering
const events = await eventService.getEvents({
  page: 1,
  limit: 10,
  categoryId: 'category-id-123',
  search: 'music',
  featured: true
});

// Create new event
const newEvent = await eventService.createEvent({
  title: 'New Event',
  description: 'Event description',
  categoryId: 'category-id-123',
  locationId: 'location-id-123',
  startDate: '2025-08-15T19:00:00',
  endDate: '2025-08-15T23:00:00',
  price: 25.0,
  currency: 'EUR'
});
```

### Venues
```typescript
import { venueService } from './services/api';

// Get venues
const venues = await venueService.getVenues({
  page: 1,
  limit: 10,
  categoryId: 'category-id-123'
});

// Create new venue
const newVenue = await venueService.createVenue({
  name: 'New Venue',
  description: 'Venue description',
  ownerId: 'user-id-123',
  categoryId: 'category-id-123',
  locationId: 'location-id-123'
});
```

## Environment Variables

Make sure to set the correct environment variables in `.env`:

```bash
# Java Spring Boot backend URL
VITE_API_BASE_URL=http://localhost:8080/api/v1

# Google Maps API Key (if using maps)
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

## Error Handling

All services return standardized error responses:

```typescript
interface ErrorResponse {
  success: false;
  message: string;
  error?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
  timestamp: string;
}
```

## Migration Notes

1. **ID Format**: Java backend uses string UUIDs instead of numbers
2. **Date Format**: All dates are in ISO 8601 format
3. **Response Format**: All responses follow the `ApiResponse<T>` format
4. **Pagination**: Updated to match Java backend pagination structure
5. **Authentication**: Now uses JWT tokens stored in localStorage

## Next Steps

1. Update existing components to use new service methods
2. Test all API integrations
3. Implement error handling throughout the application
4. Add loading states for API calls
5. Implement OAuth integration when Java backend supports it
