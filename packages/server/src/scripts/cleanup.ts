#!/usr/bin/env node

/**
 * Cleanup script to remove old JavaScript files and organize the backend
 * This script will move old JS files to an archive folder before deletion
 */

import * as fs from 'fs';
import * as path from 'path';

class BackendCleanup {
  private backendDir: string;
  private archiveDir: string;

  constructor() {
    this.backendDir = path.join(__dirname, '..', '..');
    this.archiveDir = path.join(this.backendDir, 'archive-old-js');
  }

  private ensureArchiveDir(): void {
    if (!fs.existsSync(this.archiveDir)) {
      fs.mkdirSync(this.archiveDir, { recursive: true });
      console.log('📁 Created archive directory:', this.archiveDir);
    }
  }

  private getJavaScriptFiles(): string[] {
    const jsFiles: string[] = [];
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

  async moveToArchive(files: string[]): Promise<void> {
    console.log(`📦 Moving ${files.length} JavaScript files to archive...\n`);

    for (const file of files) {
      try {
        const sourcePath = path.join(this.backendDir, file);
        const targetPath = path.join(this.archiveDir, file);

        fs.renameSync(sourcePath, targetPath);
        console.log(`✅ Moved: ${file}`);
      } catch (error: any) {
        console.error(`❌ Error moving ${file}:`, error.message);
      }
    }
  }

  async cleanup(): Promise<void> {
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

  listConvertedFiles(): void {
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

async function main(): Promise<void> {
  const cleanup = new BackendCleanup();
  const args = process.argv.slice(2);

  if (args.includes('--list')) {
    cleanup.listConvertedFiles();
  } else if (args.includes('--help')) {
    console.log('Backend Cleanup Script');
    console.log('');
    console.log('Usage:');
    console.log('  npm run cleanup           - Archive old JavaScript files');
    console.log('  npm run cleanup --list    - List converted TypeScript files');
    console.log('  npm run cleanup --help    - Show this help');
  } else {
    await cleanup.cleanup();
  }
}

if (require.main === module) {
  main().catch(console.error);
}

export { BackendCleanup };
