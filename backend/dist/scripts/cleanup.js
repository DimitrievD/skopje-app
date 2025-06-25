#!/usr/bin/env node
"use strict";
/**
 * Cleanup script to remove old JavaScript files and organize the backend
 * This script will move old JS files to an archive folder before deletion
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
exports.BackendCleanup = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class BackendCleanup {
    constructor() {
        this.backendDir = path.join(__dirname, '..', '..');
        this.archiveDir = path.join(this.backendDir, 'archive-old-js');
    }
    ensureArchiveDir() {
        if (!fs.existsSync(this.archiveDir)) {
            fs.mkdirSync(this.archiveDir, { recursive: true });
            console.log('📁 Created archive directory:', this.archiveDir);
        }
    }
    getJavaScriptFiles() {
        const jsFiles = [];
        const items = fs.readdirSync(this.backendDir);
        for (const item of items) {
            const itemPath = path.join(this.backendDir, item);
            const stat = fs.statSync(itemPath);
            // Skip directories and the archive directory itself
            if (stat.isDirectory() || item === 'archive-old-js') {
                continue;
            }
            // Include .js files but exclude package-lock.json and other non-script files
            if (item.endsWith('.js') &&
                !item.includes('package') &&
                !item.includes('node_modules')) {
                jsFiles.push(item);
            }
        }
        return jsFiles;
    }
    async moveToArchive(files) {
        console.log(`📦 Moving ${files.length} JavaScript files to archive...\n`);
        for (const file of files) {
            try {
                const sourcePath = path.join(this.backendDir, file);
                const targetPath = path.join(this.archiveDir, file);
                fs.renameSync(sourcePath, targetPath);
                console.log(`✅ Moved: ${file}`);
            }
            catch (error) {
                console.error(`❌ Error moving ${file}:`, error.message);
            }
        }
    }
    async cleanup() {
        console.log('🧹 Starting backend cleanup...\n');
        this.ensureArchiveDir();
        const jsFiles = this.getJavaScriptFiles();
        if (jsFiles.length === 0) {
            console.log('✅ No JavaScript files to clean up!');
            return;
        }
        console.log('📋 Found JavaScript files to archive:');
        jsFiles.forEach(file => console.log(`  - ${file}`));
        console.log('');
        await this.moveToArchive(jsFiles);
        console.log(`\n✅ Cleanup completed! ${jsFiles.length} files archived.`);
        console.log(`📁 Archived files are in: ${this.archiveDir}`);
        console.log('\n💡 You can safely delete the archive folder once you verify everything works.');
    }
    listConvertedFiles() {
        console.log('📋 Converted TypeScript Scripts:\n');
        const scriptDirs = [
            'src/scripts/setup',
            'src/scripts/migrations',
            'src/scripts/debug',
            'src/scripts/testing'
        ];
        scriptDirs.forEach(dir => {
            const fullPath = path.join(this.backendDir, dir);
            if (fs.existsSync(fullPath)) {
                const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.ts'));
                console.log(`📁 ${dir}:`);
                files.forEach(file => {
                    console.log(`  - ${file}`);
                });
                console.log('');
            }
        });
        console.log('🚀 Use npm run script to see available commands!');
    }
}
exports.BackendCleanup = BackendCleanup;
async function main() {
    const cleanup = new BackendCleanup();
    const args = process.argv.slice(2);
    if (args.includes('--list')) {
        cleanup.listConvertedFiles();
    }
    else if (args.includes('--help')) {
        console.log('Backend Cleanup Script');
        console.log('');
        console.log('Usage:');
        console.log('  npm run cleanup           - Archive old JavaScript files');
        console.log('  npm run cleanup --list    - List converted TypeScript files');
        console.log('  npm run cleanup --help    - Show this help');
    }
    else {
        await cleanup.cleanup();
    }
}
if (require.main === module) {
    main().catch(console.error);
}
//# sourceMappingURL=cleanup.js.map