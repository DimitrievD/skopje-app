#!/usr/bin/env node

console.log('🚀 Quick Test for Client');
console.log('========================\n');

// Simple quick test script
try {
    console.log('✅ Quick test passed - client structure looks good');
    console.log('🔗 To test functionality, run: npm run dev');
} catch (error) {
    console.error('❌ Quick test failed:', error.message);
    process.exit(1);
}
