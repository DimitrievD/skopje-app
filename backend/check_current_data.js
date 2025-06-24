const { query } = require('./dist/config/database');

async function checkData() {
    try {
        console.log('=== LOCATIONS DATA ===');
        const locations = await query("SELECT * FROM locations ORDER BY id;");
        console.log('Locations:', JSON.stringify(locations.rows, null, 2));
        
        console.log('\n=== EVENTS DATA ===');
        const events = await query("SELECT id, name, location, address, latitude, longitude, location_id FROM events ORDER BY id;");
        console.log('Events:', JSON.stringify(events.rows, null, 2));
        
        console.log('\n=== EVENTS WITH LOCATIONS ===');
        const eventsWithLocations = await query(`
            SELECT 
                e.id as event_id, 
                e.name as event_name, 
                e.location as event_location,
                e.latitude as event_lat,
                e.longitude as event_lng,
                e.location_id,
                l.id as location_id_actual,
                l.name as location_name,
                l.latitude as location_lat,
                l.longitude as location_lng
            FROM events e 
            LEFT JOIN locations l ON e.location_id = l.id 
            ORDER BY e.id;
        `);
        console.log('Events with locations:', JSON.stringify(eventsWithLocations.rows, null, 2));
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

checkData();
