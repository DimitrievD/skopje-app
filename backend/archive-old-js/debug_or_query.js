const { query } = require('./dist/config/database');

async function debugParameterBinding() {
    try {
        console.log('🔍 Testing parameter binding with OR query...\n');
        
        const testValue = 'asdasd';
        
        // Test individual queries
        console.log('1. Testing email query:');
        const emailQuery = await query('SELECT * FROM users WHERE email = $1', [testValue]);
        console.log(`   Result: ${emailQuery.rows.length} users`);
        
        console.log('\n2. Testing username query:');
        const usernameQuery = await query('SELECT * FROM users WHERE username = $1', [testValue]);
        console.log(`   Result: ${usernameQuery.rows.length} users`);
        
        console.log('\n3. Testing OR query with same parameter twice:');
        const orQuery = await query('SELECT * FROM users WHERE email = $1 OR username = $1', [testValue]);
        console.log(`   Result: ${orQuery.rows.length} users`);
        
        console.log('\n4. Testing OR query with separate parameters:');
        const orQuerySeparate = await query('SELECT * FROM users WHERE email = $1 OR username = $2', [testValue, testValue]);
        console.log(`   Result: ${orQuerySeparate.rows.length} users`);
        
        console.log('\n5. Testing direct string in query:');
        const directQuery = await query(`SELECT * FROM users WHERE email = 'asdasd' OR username = 'asdasd'`);
        console.log(`   Result: ${directQuery.rows.length} users`);
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

debugParameterBinding();
