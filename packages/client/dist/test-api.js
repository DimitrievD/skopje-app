// Simple test to check if the See and Do API is working
const testSeeAndDoAPI = async () => {
    try {
        console.log('Testing See and Do API...');
        
        // Test categories endpoint
        const categoriesResponse = await fetch('/api/categories');
        console.log('Categories response status:', categoriesResponse.status);
        
        if (categoriesResponse.ok) {
            const categoriesData = await categoriesResponse.json();
            console.log('Categories data:', categoriesData);
        } else {
            console.error('Categories request failed:', categoriesResponse.statusText);
        }
        
        // Test items endpoint
        const itemsResponse = await fetch('/api/items');
        console.log('Items response status:', itemsResponse.status);
        
        if (itemsResponse.ok) {
            const itemsData = await itemsResponse.json();
            console.log('Items data:', itemsData);
        } else {
            console.error('Items request failed:', itemsResponse.statusText);
        }
        
    } catch (error) {
        console.error('API test error:', error);
    }
};

// Run the test
testSeeAndDoAPI();
