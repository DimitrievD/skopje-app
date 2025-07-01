#!/usr/bin/env node

/**
 * Test script for verifying user credentials
 * Checks if a specific username/email and password combination works
 */

import { query } from '@/config/database';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

interface User {
  id: number;
  email: string;
  username: string;
  password: string;
  role: string;
  is_email_verified: boolean;
}

async function testCredentials(usernameOrEmail: string, password: string): Promise<void> {
  try {
    console.log(`🔍 Testing credentials for username/email: ${usernameOrEmail}\n`);
    
    // Check if user exists with username or email
    const userResult = await query(
      'SELECT * FROM users WHERE username = $1 OR email = $1',
      [usernameOrEmail]
    );
    
    if (userResult.rows.length === 0) {
      console.log(`❌ No user found with username/email: ${usernameOrEmail}`);
      return;
    }
    
    const user = userResult.rows[0] as User;
    console.log('👤 User found:');
    console.log(`   ID: ${user.id}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Username: ${user.username}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Email Verified: ${user.is_email_verified}`);
    
    // Test password
    const isMatch = await bcrypt.compare(password, user.password);
    console.log(`\n🔐 Password test: ${isMatch ? '✅ MATCH' : '❌ NO MATCH'}`);
    
    if (isMatch) {
      console.log('\n✅ Credentials should work! If login fails, check:');
      console.log('   1. Server not restarted after code changes');
      console.log('   2. Frontend using wrong endpoint');
      console.log('   3. Validation error in request');
      console.log('   4. CORS configuration');
    } else {
      console.log('\n❌ Password does not match stored hash');
    }
    
  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
}

// Main execution
async function main(): Promise<void> {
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

export { testCredentials };
