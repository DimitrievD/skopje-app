const { query } = require('./dist/config/database');

async function checkAllTables() {
    try {
        console.log('🔍 Checking all database tables...\n');
        
        // Get all tables
        const tables = await query("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;");
        
        console.log('📋 ALL TABLES IN DATABASE:');
        console.log('=' .repeat(50));
        
        for (const table of tables.rows) {
            console.log(`\n📊 Table: ${table.name}`);
            
            // Get table info
            const tableInfo = await query(`PRAGMA table_info(${table.name});`);
            console.log('   Columns:', tableInfo.rows.map(col => `${col.name} (${col.type})`).join(', '));
            
            // Get row count
            const count = await query(`SELECT COUNT(*) as count FROM ${table.name};`);
            console.log(`   Records: ${count.rows[0].count}`);
            
            // Show sample data for user-related tables
            if (table.name.includes('user') || table.name.includes('email') || table.name.includes('verification')) {
                const sample = await query(`SELECT * FROM ${table.name} LIMIT 3;`);
                if (sample.rows.length > 0) {
                    console.log('   Sample data:');
                    sample.rows.forEach((row, index) => {
                        console.log(`     ${index + 1}:`, JSON.stringify(row, null, 2));
                    });
                }
            }
        }
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

checkAllTables();
