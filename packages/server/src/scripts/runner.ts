#!/usr/bin/env node

/**
 * Script runner utility for backend operations
 * Provides a unified interface to run various backend scripts
 */

import { execSync } from 'child_process';
import * as path from 'path';

interface ScriptInfo {
  name: string;
  description: string;
  file: string;
  args?: string[];
}

class ScriptRunner {
  private scripts: Record<string, ScriptInfo> = {
    // Setup scripts
    'init-db': {
      name: 'Initialize Database',
      description: 'Initialize database schema from SQL files',
      file: 'setup/init-database.ts'
    },
    'populate-db': {
      name: 'Populate Database',
      description: 'Populate database with sample data',
      file: 'setup/populate-database.ts'
    },
    'create-users': {
      name: 'Create Test Users',
      description: 'Create test users for development',
      file: 'setup/create-test-users.ts'
    },

    // Migration scripts
    'migrate-username': {
      name: 'Add Username Column',
      description: 'Add username column to users table',
      file: 'migrations/add-username-column.ts'
    },

    // Debug scripts
    'check-db': {
      name: 'Check Database',
      description: 'Check database content and row counts',
      file: 'debug/check-sqlite-database.ts'
    },
    'check-schema': {
      name: 'Check Schema',
      description: 'Display database schema information',
      file: 'debug/check-schema.ts'
    },

    // Testing scripts
    'test-creds': {
      name: 'Test Credentials',
      description: 'Test user login credentials',
      file: 'testing/test-credentials.ts',
      args: ['<username_or_email>', '<password>']
    }
  };

  listScripts(): void {
    console.log('📋 Available Scripts:\n');
    
    const categories = {
      setup: '🛠️  Setup & Initialization',
      migrations: '🔄 Database Migrations',
      debug: '🔍 Debug & Inspection',
      testing: '🧪 Testing'
    };

    Object.entries(categories).forEach(([category, title]) => {
      console.log(title);
      console.log('─'.repeat(title.length - 4));
      
      Object.entries(this.scripts)
        .filter(([_, script]) => script.file.startsWith(category))
        .forEach(([key, script]) => {
          const argsStr = script.args ? ` ${script.args.join(' ')}` : '';
          console.log(`  ${key}${argsStr.padEnd(20)} - ${script.description}`);
        });
      
      console.log('');
    });

    console.log('Usage: npm run script <script-name> [args...]');
    console.log('Example: npm run script test-creds asdasd asdasd');
  }

  async runScript(scriptName: string, args: string[] = []): Promise<void> {
    const script = this.scripts[scriptName];
    
    if (!script) {
      console.error(`❌ Script '${scriptName}' not found.`);
      this.listScripts();
      process.exit(1);
    }

    console.log(`🚀 Running: ${script.name}`);
    console.log(`📝 Description: ${script.description}\n`);

    try {
      const scriptPath = path.join(__dirname, script.file);
      
      // Use tsx instead of ts-node for better compatibility
      const tsxPath = path.join(__dirname, '..', '..', 'node_modules', '.bin', 'tsx');
      
      // Build command
      const command = `"${tsxPath}" "${scriptPath}" ${args.join(' ')}`;
      
      console.log(`Executing: ${command}\n`);
      
      execSync(command, {
        stdio: 'inherit',
        cwd: path.join(__dirname, '..', '..'),
        env: { ...process.env, NODE_ENV: 'development' }
      });
      
      console.log(`\n✅ Script '${scriptName}' completed successfully`);
      
    } catch (error: any) {
      console.error(`\n❌ Script '${scriptName}' failed:`, error.message);
      process.exit(1);
    }
  }
}

async function main(): Promise<void> {
  const runner = new ScriptRunner();
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    runner.listScripts();
    return;
  }
  
  const [scriptName, ...scriptArgs] = args;
  await runner.runScript(scriptName, scriptArgs);
}

if (require.main === module) {
  main().catch(console.error);
}

export { ScriptRunner };
