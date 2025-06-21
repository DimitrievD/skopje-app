// Test the compiled TypeScript database queries
const { query } = require('./dist/config/database');

async function testTypescriptQueries() {
    try {
        console.log('Testing TypeScript database queries...\n');
        
        console.log('1. Testing menu items query...');
        const menuResult = await query(`
            SELECT 
                mi.id, mi.label, mi.parent_id, mi.url, mi.icon, 
                mi.order_index, mi.is_active, mi.created_at
            FROM menu_items mi
            WHERE mi.is_active = true
            ORDER BY CASE WHEN mi.parent_id IS NULL THEN 0 ELSE 1 END, mi.order_index ASC
        `);
        console.log('Menu items result:', {
            hasRows: !!menuResult.rows,
            isArray: Array.isArray(menuResult.rows),
            count: menuResult.rows ? menuResult.rows.length : 0
        });

        console.log('2. Testing hero cards query...');
        const heroResult = await query(`
            SELECT id, title, subtitle, link, image_url, background_color, 
                   order_index, is_active, created_at
            FROM hero_cards
            WHERE is_active = true
            ORDER BY order_index ASC
        `);
        console.log('Hero cards result:', {
            hasRows: !!heroResult.rows,
            isArray: Array.isArray(heroResult.rows),
            count: heroResult.rows ? heroResult.rows.length : 0
        });

        console.log('3. Testing categories query...');
        const categoriesResult = await query(`
            SELECT id, name, description, icon, color, created_at
            FROM categories
            ORDER BY name ASC
        `);
        console.log('Categories result:', {
            hasRows: !!categoriesResult.rows,
            isArray: Array.isArray(categoriesResult.rows),
            count: categoriesResult.rows ? categoriesResult.rows.length : 0
        });

        console.log('\nTest completed successfully!');
    } catch (error) {
        console.error('Error testing TypeScript queries:', error);
    }
}

testTypescriptQueries();
