# Google Maps Integration Setup

## Overview
The YourSkopje app now includes Google Maps integration for displaying event locations. When users click "More Info" on any event, they'll see a detailed event page with an interactive map showing the exact location.

## Features
- **Interactive Map**: Shows event location with a custom marker
- **Geocoding**: Automatically converts location names/addresses to coordinates
- **Fallback Support**: Works even without Google Maps API (shows location info + Google Maps link)
- **Responsive Design**: Optimized for all device sizes

## Setup Instructions

### 1. Get Google Maps API Key
1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - **Maps JavaScript API**
   - **Geocoding API**
4. Create credentials (API Key)
5. Optionally, restrict the API key to your domain for security

### 2. Configure the Application
1. Copy your API key
2. Open `frontend/.env` file
3. Replace `your_google_maps_api_key_here` with your actual API key:
   ```
   REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyC4R6AN7SmxjMCzaFv2KI...
   ```

### 3. Test the Integration
1. Start the application: `npm start`
2. Navigate to any event details page
3. Scroll down to see the "Event Location" section with the map

## Without API Key
If no API key is configured, the app will show:
- Location information (venue name and address)
- A "View on Google Maps" link that opens Google Maps in a new tab
- A note explaining that map view requires API configuration

## Map Features
- **Custom Markers**: Red markers with the app's branding
- **Geocoding**: Automatic conversion of location names to coordinates
- **Default Location**: Falls back to Skopje city center if geocoding fails
- **Zoom Level**: Optimized at level 15 for venue visibility
- **Styling**: Custom map styling that matches the app's design

## File Structure
```
frontend/src/components/Map/
├── Map.tsx              # Main map component
├── Map.module.css       # Map styling
└── index.ts            # Export file
```

## Integration Points
- **EventDetailsPage**: Shows map for each event
- **Location Data**: Uses `event.location` and `event.address` fields
- **Responsive**: Adapts to mobile, tablet, and desktop screens

## API Usage
- **Maps JavaScript API**: For rendering the interactive map
- **Geocoding API**: For converting addresses to coordinates
- **Rate Limits**: Google provides generous free tier quotas

## Security Notes
- API key is configured as environment variable
- Consider adding domain restrictions in Google Cloud Console
- Monitor API usage in Google Cloud Console
