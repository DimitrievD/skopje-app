#!/usr/bin/env node
"use strict";
/**
 * Script runner utility for backend operations
 * Provides a unified interface to run various backend scripts
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScriptRunner = void 0;
const child_process_1 = require("child_process");
const path = __importStar(require("path"));
class ScriptRunner {
    constructor() {
        this.scripts = {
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
    }
    listScripts() {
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
    async runScript(scriptName, args = []) {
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
            const tsNodePath = path.join(__dirname, '..', '..', '..', 'node_modules', '.bin', 'ts-node');
            // Build command
            const command = `"${tsNodePath}" -r tsconfig-paths/register "${scriptPath}" ${args.join(' ')}`;
            console.log(`Executing: ${command}\n`);
            (0, child_process_1.execSync)(command, {
                stdio: 'inherit',
                cwd: path.join(__dirname, '..', '..', '..'),
                env: { ...process.env, NODE_ENV: 'development' }
            });
            console.log(`\n✅ Script '${scriptName}' completed successfully`);
        }
        catch (error) {
            console.error(`\n❌ Script '${scriptName}' failed:`, error.message);
            process.exit(1);
        }
    }
}
exports.ScriptRunner = ScriptRunner;
async function main() {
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
//# sourceMappingURL=runner.js.map