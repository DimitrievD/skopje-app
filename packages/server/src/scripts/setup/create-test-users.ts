#!/usr/bin/env node

/**
 * Test user creation and management script
 * Creates or updates test users for development purposes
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
  role: string;
  is_email_verified: boolean;
}

interface CreateUserOptions {
  email: string;
  username: string;
  password: string;
  role?: string;
  verified?: boolean;
}

class UserManager {
  async createOrUpdateUser(options: CreateUserOptions): Promise<void> {
    const { email, username, password, role = 'user', verified = true } = options;
    
    try {
      console.log(`🔍 Creating/updating user: ${email}\n`);
      
      // Check if user already exists
      const existingUser = await query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );
      
      // Hash the password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      
      if (existingUser.rows.length > 0) {
        await this.updateExistingUser(email, username, hashedPassword, verified);
      } else {
        await this.createNewUser(email, username, hashedPassword, role, verified);
      }
      
      // Test login capability
      await this.testLogin(username);
      
    } catch (error: any) {
      console.error('❌ Error:', error.message);
      throw error;
    }
  }

  private async updateExistingUser(
    email: string, 
    username: string, 
    hashedPassword: string, 
    verified: boolean
  ): Promise<void> {
    const user = (await query('SELECT * FROM users WHERE email = $1', [email])).rows[0] as User;
    
    console.log('👤 Found existing user:');
    console.log(`   ID: ${user.id}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Current username: ${user.username || 'null'}`);
    
    const updateResult = await query(
      `UPDATE users 
       SET username = $1, password = $2, is_email_verified = $3 
       WHERE email = $4 
       RETURNING id, email, username, role, is_email_verified`,
      [username, hashedPassword, verified, email]
    );
    
    console.log('\n✅ User updated successfully:');
    console.log(updateResult.rows[0]);
  }

  private async createNewUser(
    email: string, 
    username: string, 
    hashedPassword: string, 
    role: string, 
    verified: boolean
  ): Promise<void> {
    const insertResult = await query(
      `INSERT INTO users (email, username, password, role, is_email_verified) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, email, username, role, is_email_verified`,
      [email, username, hashedPassword, role, verified]
    );
    
    console.log('\n✅ User created successfully:');
    console.log(insertResult.rows[0]);
  }

  private async testLogin(usernameOrEmail: string): Promise<void> {
    const testLogin = await query(
      'SELECT id, email, username, role FROM users WHERE email = $1 OR username = $1',
      [usernameOrEmail]
    );
    
    console.log(`\n🔑 Login test: ${testLogin.rows.length} user(s) found`);
    if (testLogin.rows.length > 0) {
      console.log('   User can login with username or email');
    }
  }

  async createTestUsers(): Promise<void> {
    const testUsers: CreateUserOptions[] = [
      {
        email: 'test@example.com',
        username: 'testuser',
        password: 'password123',
        role: 'user',
        verified: true
      },
      {
        email: 'admin@example.com',
        username: 'admin',
        password: 'admin123',
        role: 'admin',
        verified: true
      },
      {
        email: 'damjan.d3268@gmail.com',
        username: 'asdasd',
        password: 'asdasd',
        role: 'admin',
        verified: true
      }
    ];

    console.log('👥 Creating test users...\n');
    
    for (const userOptions of testUsers) {
      await this.createOrUpdateUser(userOptions);
      console.log('\n' + '='.repeat(50) + '\n');
    }
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const userManager = new UserManager();
  
  if (args.length === 0) {
    // Create default test users
    await userManager.createTestUsers();
  } else if (args.length >= 3) {
    // Create specific user: email username password [role]
    const [email, username, password, role] = args;
    await userManager.createOrUpdateUser({
      email,
      username,
      password,
      role: role || 'user',
      verified: true
    });
  } else {
    console.log('Usage:');
    console.log('  npm run create:user                              - Create default test users');
    console.log('  npm run create:user <email> <username> <password> [role] - Create specific user');
    process.exit(1);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

export { UserManager };
