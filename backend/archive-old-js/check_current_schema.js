const { query } = require('./dist/config/database');

async function checkSchema() {
    try {
        const result = await query("SELECT sql FROM sqlite_master WHERE type='table' AND name IN ('events', 'locations');");
        console.log('Database schema:');
        result.rows.forEach(row => {
            console.log('\n', row.sql);
        });
        
        // Also check if events have location_id
        const eventsColumns = await query("PRAGMA table_info(events);");
        console.log('\nEvents table columns:');
        console.log(eventsColumns.rows);
        
        // Check locations table if it exists
        try {
            const locationsColumns = await query("PRAGMA table_info(locations);");
            console.log('\nLocations table columns:');
            console.log(locationsColumns.rows);
        } catch (e) {
            console.log('\nLocations table does not exist');
        }
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

checkSchema();
