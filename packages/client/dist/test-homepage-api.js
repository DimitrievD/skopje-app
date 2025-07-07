// Test script to verify homepage API calls are working
async function testHomepageAPIs() {
    const apiBase = 'http://localhost:8000/api/v1';
    
    console.log('Testing Homepage APIs...');
    
    // Test hero content
    try {
        const heroResponse = await fetch(`${apiBase}/homepage/hero-content`);
        const heroData = await heroResponse.json();
        console.log('✅ Hero Content API working:', heroData);
    } catch (error) {
        console.error('❌ Hero Content API failed:', error);
    }
    
    // Test featured events
    try {
        const eventsResponse = await fetch(`${apiBase}/homepage/featured-events`);
        const eventsData = await eventsResponse.json();
        console.log('✅ Featured Events API working:', eventsData);
    } catch (error) {
        console.error('❌ Featured Events API failed:', error);
    }
    
    // Test venues
    try {
        const venuesResponse = await fetch(`${apiBase}/venues`);
        const venuesData = await venuesResponse.json();
        console.log('✅ Venues API working:', venuesData);
    } catch (error) {
        console.error('❌ Venues API failed:', error);
    }
    
    // Test see and do
    try {
        const seeAndDoResponse = await fetch(`${apiBase}/see-and-do/events`);
        const seeAndDoData = await seeAndDoResponse.json();
        console.log('✅ See and Do Events API working:', seeAndDoData);
    } catch (error) {
        console.error('❌ See and Do Events API failed:', error);
    }
}

// Run the test
testHomepageAPIs();
