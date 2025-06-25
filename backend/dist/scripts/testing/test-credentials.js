#!/usr/bin/env node
"use strict";
/**
 * Test script for verifying user credentials
 * Checks if a specific username/email and password combination works
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.testCredentials = testCredentials;
const database_1 = require("@/config/database");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables
dotenv_1.default.config();
async function testCredentials(usernameOrEmail, password) {
    try {
        console.log(`🔍 Testing credentials for username/email: ${usernameOrEmail}\n`);
        // Check if user exists with username or email
        const userResult = await (0, database_1.query)('SELECT * FROM users WHERE username = $1 OR email = $1', [usernameOrEmail]);
        if (userResult.rows.length === 0) {
            console.log(`❌ No user found with username/email: ${usernameOrEmail}`);
            return;
        }
        const user = userResult.rows[0];
        console.log('👤 User found:');
        console.log(`   ID: ${user.id}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Username: ${user.username}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Email Verified: ${user.is_email_verified}`);
        // Test password
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        console.log(`\n🔐 Password test: ${isMatch ? '✅ MATCH' : '❌ NO MATCH'}`);
        if (isMatch) {
            console.log('\n✅ Credentials should work! If login fails, check:');
            console.log('   1. Server not restarted after code changes');
            console.log('   2. Frontend using wrong endpoint');
            console.log('   3. Validation error in request');
            console.log('   4. CORS configuration');
        }
        else {
            console.log('\n❌ Password does not match stored hash');
        }
    }
    catch (error) {
        console.error('❌ Error:', error.message);
    }
}
// Main execution
async function main() {
    const args = process.argv.slice(2);
    if (args.length < 2) {
        console.log('Usage: npm run test:credentials <username_or_email> <password>');
        console.log('Example: npm run test:credentials asdasd asdasd');
        process.exit(1);
    }
    const [usernameOrEmail, password] = args;
    await testCredentials(usernameOrEmail, password);
}
if (require.main === module) {
    main().catch(console.error);
}
//# sourceMappingURL=test-credentials.js.map