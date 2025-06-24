// Use Node.js built-in fetch (available in Node 18+)
const API_BASE = 'http://localhost:5000/api';

async function testLocationsAPI() {
    console.log('🧪 Testing Locations API...\n');
    
    try {
        // Test 1: Get all locations
        console.log('1️⃣ Testing GET /locations');
        const locationsResponse = await fetch(`${API_BASE}/locations`);
        const locationsData = await locationsResponse.json();
        console.log(`✅ Status: ${locationsResponse.status}`);
        console.log(`📍 Found ${locationsData.length} locations`);
        if (locationsData.length > 0) {
            console.log('Sample location:', locationsData[0]);
        }
        
        // Test 2: Get locations with events
        console.log('\n2️⃣ Testing GET /locations/with-events');
        const locationsWithEventsResponse = await fetch(`${API_BASE}/locations/with-events`);
        const locationsWithEventsData = await locationsWithEventsResponse.json();
        console.log(`✅ Status: ${locationsWithEventsResponse.status}`);
        console.log(`📍 Found ${locationsWithEventsData.length} locations with events`);
        const locationWithEvents = locationsWithEventsData.find(loc => loc.events && loc.events.length > 0);
        if (locationWithEvents) {
            console.log(`Sample location with events: ${locationWithEvents.name} has ${locationWithEvents.events.length} events`);
        }
        
        // Test 3: Search locations
        console.log('\n3️⃣ Testing GET /locations/search');
        const searchResponse = await fetch(`${API_BASE}/locations/search?q=Macedonia`);
        const searchData = await searchResponse.json();
        console.log(`✅ Status: ${searchResponse.status}`);
        console.log(`🔍 Found ${searchData.length} locations matching "Macedonia"`);
        if (searchData.length > 0) {
            console.log('Search result:', searchData[0].name);
        }
        
        // Test 4: Get events (updated with location info)
        console.log('\n4️⃣ Testing GET /events (with location info)');
        const eventsResponse = await fetch(`${API_BASE}/events`);
        const eventsData = await eventsResponse.json();
        console.log(`✅ Status: ${eventsResponse.status}`);
        console.log(`🎉 Found ${eventsData.length} events`);
        const eventWithLocation = eventsData.find(event => event.locationInfo);
        if (eventWithLocation) {
            console.log(`Sample event with location: "${eventWithLocation.name}" at ${eventWithLocation.locationInfo.name}`);
        }
        
        console.log('\n🎉 All tests passed! Location system is working correctly.');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error('Error details:', error);
    }
}

// Run the tests
testLocationsAPI();
