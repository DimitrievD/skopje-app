# YourSkopje Homepage - React Frontend

A modern, responsive homepage built with React, TypeScript, and Tailwind CSS for the YourSkopje platform.

## 🚀 Features

- **Modern Design**: Clean, responsive design using Tailwind CSS
- **TypeScript Support**: Fully typed React components and API interfaces
- **Component Architecture**: Modular, reusable components
- **API Integration**: Built-in API consumption with custom hooks
- **Responsive Layout**: Mobile-first design approach
- **Performance Optimized**: Efficient data fetching and component structure

## 📋 Prerequisites

Before running this project, ensure you have:

- Node.js (version 16 or later)
- npm or yarn package manager
- A running backend API server

## 🛠️ Installation

1. **Clone the repository and navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the frontend directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000
   ```
   Replace the URL with your backend API endpoint.

## 🏃‍♂️ Running the Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── api/                    # API calling functions
│   └── homePageApi.ts      # Homepage-specific API calls
├── components/
│   ├── common/             # Reusable components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Carousel.tsx
│   │   ├── ArticleCard.tsx
│   │   └── EventCard.tsx
│   ├── layout/             # Layout components
│   │   ├── NewHeader.tsx
│   │   └── NewFooter.tsx
│   └── sections/           # Page sections
│       ├── HeroSection.tsx
│       ├── WeekendTipsCarousel.tsx
│       ├── ContentGridSection.tsx
│       └── AgendaSection.tsx
├── hooks/
│   └── useFetch.ts         # Custom data fetching hook
├── interfaces/
│   └── data-types.ts       # TypeScript interfaces
├── pages/
│   └── NewHomePage.tsx     # Main homepage component
└── index.css               # Tailwind CSS styles
```

## 🔌 API Integration

This frontend expects the following API endpoints to be available:

### Required Endpoints

1. **GET /api/hero-content**
   - Returns main banner and featured grid content
   - Response format: `HeroContentResponse`

2. **GET /api/events/weekend**
   - Returns weekend events for the carousel
   - Response format: `EventsResponse` (array of IEvent)

3. **GET /api/content-grid/:type**
   - Returns content grid items by type (discover, recreation, etc.)
   - Response format: `ContentGridResponse` (array of IArticle)

4. **GET /api/agenda/upcoming**
   - Returns upcoming agenda events
   - Response format: `AgendaResponse` (array of IEvent)

### API Response Formats

See `src/interfaces/data-types.ts` for detailed TypeScript interfaces.

## 🎨 Styling

This project uses **Tailwind CSS** for styling:

- Utility-first CSS framework
- Responsive design classes
- Custom theme configuration in `tailwind.config.js`
- Custom components and utilities in `src/index.css`

## 🧱 Components

### Core Components

- **HeroSection**: Main banner with featured grid
- **WeekendTipsCarousel**: Scrollable weekend events
- **ContentGridSection**: Reusable 2x2 content grid
- **AgendaSection**: Upcoming events and tips

### Reusable Components

- **Button**: Styled button with variants
- **Card**: Container component with hover effects
- **Carousel**: Generic carousel with navigation
- **ArticleCard**: Article display card
- **EventCard**: Event display card

## 🔧 Configuration

### Tailwind CSS

The project includes a custom Tailwind configuration with:
- Extended color palette
- Custom animations
- Typography settings
- Responsive breakpoints

### Environment Variables

- `REACT_APP_API_URL`: Backend API base URL

## 🚨 Important Notes

### Backend Compatibility

**Ensure your backend API endpoints match the expected formats defined in this frontend.** The API integration assumes specific response structures as defined in `src/interfaces/data-types.ts`.

### Development vs Production

- For development: The app expects the backend to be running on `http://localhost:5000`
- For production: Update the `REACT_APP_API_URL` environment variable

## 📱 Responsive Design

The homepage is designed to work across all device sizes:

- **Desktop**: Full layout with carousels and grids
- **Tablet**: Adapted grid layouts
- **Mobile**: Single-column layout with optimized navigation

## 🔄 Data Flow

1. Components use the `useFetch` hook for API calls
2. Data is automatically cached and loading states are managed
3. Error handling is built into each component
4. API responses are typed with TypeScript interfaces

## 🛠️ Development

### Adding New Sections

1. Create a new component in `src/components/sections/`
2. Import and use in `NewHomePage.tsx`
3. Add any new API endpoints to `src/api/homePageApi.ts`
4. Define TypeScript interfaces in `src/interfaces/data-types.ts`

### Customizing Styles

1. Update `tailwind.config.js` for theme changes
2. Add custom utilities in `src/index.css`
3. Use Tailwind classes in components

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Errors**: Verify backend is running and `REACT_APP_API_URL` is correct
2. **Missing Content**: Check that API endpoints return the expected data formats
3. **Build Errors**: Ensure all dependencies are installed (`npm install`)

### Performance

- Images are lazy-loaded with fallbacks
- Components handle loading and error states
- API calls are optimized with the `useFetch` hook

## 📄 License

This project is part of the YourSkopje platform.

---

## 🚀 Quick Start Checklist

- [ ] Install dependencies: `npm install`
- [ ] Set up environment variables in `.env`
- [ ] Ensure backend API is running
- [ ] Start development server: `npm run dev`
- [ ] Verify API endpoints match the expected formats
- [ ] Test responsive design on different screen sizes

For any issues or questions, please refer to the project documentation or contact the development team.
