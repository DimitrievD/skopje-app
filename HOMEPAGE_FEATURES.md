# Enhanced Homepage Features Implementation

This implementation adds comprehensive homepage features including a hero section, featured events, and article content management to your YourSkopje application.

## 🎯 Features Implemented

### 1. Database Schema Enhancements

**New Tables:**
- `locations` - Store venue information for events
- `articles` - Store featured stories and blog posts  
- Enhanced `events` table with `location_id` foreign key

**Migration File:** `backend/migrations/add_homepage_tables.sql`

### 2. Backend API Endpoints

**Featured Events Endpoint:**
```
GET /api/events/featured?limit=4
```
Returns featured upcoming events with location information.

**Featured Articles Endpoint:**
```
GET /api/articles/featured?limit=3  
```
Returns featured articles for the homepage.

**Full Articles CRUD:**
- `GET /api/articles` - List all articles
- `GET /api/articles/:slug` - Get article by slug
- `POST /api/articles` - Create article (protected)
- `PUT /api/articles/:id` - Update article (protected)
- `DELETE /api/articles/:id` - Delete article (protected)

### 3. Frontend Components

**New UI Components:**
- `Hero.tsx` - Reusable full-width hero section
- `EventCard.tsx` - Event display cards with date/location
- `ArticleCard.tsx` - Article preview cards
- `ContentGrid.tsx` - Responsive grid layout with section headers

**New Pages:**
- `ArticlesPage` - Lists all articles with hero section
- `ArticlePage` - Individual article view with breadcrumbs

### 4. Enhanced Homepage

The homepage now includes:
1. **Hero Section** - Welcome message with background image
2. **What's On Section** - Grid of featured upcoming events
3. **Discover Our Stories Section** - Grid of featured articles
4. **Responsive Design** - Mobile-optimized layouts
5. **Loading States** - Skeleton loading for better UX

## 🚀 Setup Instructions

### 1. Run Database Migration

```bash
cd backend
node run-migration.js
```

### 2. Install Dependencies & Build

Windows:
```batch
setup-homepage-features.bat
```

Manual:
```bash
# Backend
cd backend
npm install

# Frontend  
cd frontend
npm install
npm run build
```

### 3. Restart Development Server

```bash
# If using Docker
docker-compose down
docker-compose up

# If running locally
npm start
```

## 📊 Sample Data

The migration includes sample data:

**Locations:**
- Strijp-S, Eindhoven
- Macedonia Square, Skopje
- Skopje Fair
- National Theatre

**Articles:**
- "A Weekend in Strijp-S: The Creative Heart of Eindhoven"
- "Exploring Skopje's Old Bazaar: A Journey Through Time"
- "Food Culture in Skopje: Traditional Dishes You Must Try"
- "Art and Culture: Museums and Galleries in Skopje"

## 🎨 Design Features

- **Consistent Visual Language** - Matches existing app design
- **Responsive Grids** - Auto-fit layouts that work on all devices
- **Smooth Animations** - Fade-in effects and hover interactions
- **Loading States** - Skeleton placeholders during data fetch
- **Error Handling** - Graceful fallbacks when APIs fail

## 🔧 Technical Architecture

### Backend Services
- `EventService.getFeaturedEvents()` - Fetch featured events with locations
- `ArticleService` - Full CRUD operations for articles
- TypeScript interfaces for type safety

### Frontend Services  
- `homepageApi` - Centralized API calls for homepage data
- Error handling with fallback content
- Optimistic loading strategies

### Styling
- CSS Modules for component isolation
- Responsive design with mobile-first approach
- CSS Grid and Flexbox for layouts
- Consistent color scheme and typography

## 🚀 Usage

### Adding New Articles

1. **Via API** (for developers):
```javascript
POST /api/articles
{
  "title": "Article Title",
  "slug": "article-slug", 
  "excerpt": "Brief description...",
  "full_content": "<p>Full HTML content...</p>",
  "image_url": "https://example.com/image.jpg"
}
```

2. **Via Database** (direct):
```sql
INSERT INTO articles (title, slug, excerpt, full_content, image_url) 
VALUES ('Title', 'slug', 'Excerpt', 'Content', 'Image URL');
```

### Featuring Events

Update events to be featured:
```sql
UPDATE events SET is_featured = true WHERE id = your_event_id;
```

## 🔍 File Structure

```
backend/
├── migrations/
│   └── add_homepage_tables.sql
├── src/
│   ├── controllers/
│   │   └── articleController.ts
│   ├── services/
│   │   ├── eventService.ts (enhanced)
│   │   └── articleService.ts
│   └── routes/
│       ├── articleRoutes.ts
│       └── index.ts (updated)

frontend/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Hero.tsx
│   │   │   └── Hero.module.css
│   │   ├── cards/
│   │   │   ├── EventCard.tsx
│   │   │   ├── EventCard.module.css
│   │   │   ├── ArticleCard.tsx
│   │   │   └── ArticleCard.module.css
│   │   └── layout/
│   │       ├── ContentGrid.tsx
│   │       └── ContentGrid.module.css
│   ├── pages/
│   │   ├── HomePage.tsx (enhanced)
│   │   ├── ArticlesPage/
│   │   └── ArticlePage/
│   └── services/
│       └── homepageApi.ts
```

## 🐛 Troubleshooting

**Migration Issues:**
- Ensure PostgreSQL is running
- Check database credentials in environment variables
- Verify database name matches configuration

**API Errors:**
- Check backend server is running
- Verify CORS settings for frontend domain
- Check network connectivity between frontend/backend

**Styling Issues:**
- Clear browser cache
- Rebuild frontend: `npm run build`
- Check CSS module imports

## 🔄 Next Steps

1. **Content Management** - Add admin interface for managing articles
2. **SEO Enhancement** - Add meta tags and structured data
3. **Analytics** - Track user interactions with new features
4. **Performance** - Add caching for featured content
5. **Internationalization** - Multi-language support

---

## 📈 Performance Considerations

- Featured content is cached for optimal loading
- Images lazy load on scroll
- API calls are debounced and error-handled
- Responsive images with fallbacks
- Minimal bundle size impact with tree shaking
