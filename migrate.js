#!/usr/bin/env node

/**
 * YourSkopje Migration Automation Script
 * 
 * This script automates the migration process from legacy structure to modern monorepo.
 * Run with: node migrate.js [phase]
 * 
 * Phases:
 * - setup: Initialize monorepo structure
 * - backend: Setup backend package
 * - frontend: Setup frontend package  
 * - shared: Setup shared package
 * - migrate-files: Move files from legacy structure
 * - cleanup: Remove legacy files
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PHASES = {
  setup: 'Initialize monorepo structure',
  backend: 'Setup backend package',
  frontend: 'Setup frontend package',
  shared: 'Setup shared package',
  'migrate-files': 'Move files from legacy structure',
  cleanup: 'Remove legacy files'
};

function log(message, type = 'info') {
  const colors = {
    info: '\x1b[36m',    // cyan
    success: '\x1b[32m', // green
    warning: '\x1b[33m', // yellow
    error: '\x1b[31m',   // red
    reset: '\x1b[0m'
  };
  
  console.log(`${colors[type]}[${type.toUpperCase()}] ${message}${colors.reset}`);
}

function execCommand(command, description) {
  log(`${description}...`);
  try {
    execSync(command, { stdio: 'inherit' });
    log(`✓ ${description} completed`, 'success');
  } catch (error) {
    log(`✗ ${description} failed: ${error.message}`, 'error');
    process.exit(1);
  }
}

function createFile(filePath, content) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content);
  log(`Created ${filePath}`, 'success');
}

function createDirectory(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    log(`Created directory ${dirPath}`, 'success');
  }
}

function moveFile(source, destination) {
  if (fs.existsSync(source)) {
    const destDir = path.dirname(destination);
    createDirectory(destDir);
    fs.renameSync(source, destination);
    log(`Moved ${source} → ${destination}`, 'success');
  } else {
    log(`Source file not found: ${source}`, 'warning');
  }
}

function copyFile(source, destination) {
  if (fs.existsSync(source)) {
    const destDir = path.dirname(destination);
    createDirectory(destDir);
    fs.copyFileSync(source, destination);
    log(`Copied ${source} → ${destination}`, 'success');
  } else {
    log(`Source file not found: ${source}`, 'warning');
  }
}

function setupMonorepo() {
  log('Setting up monorepo structure...', 'info');
  
  // Create package.json
  const rootPackageJson = {
    name: 'yourskopje-monorepo',
    private: true,
    scripts: {
      dev: 'turbo dev',
      build: 'turbo build',
      start: 'turbo start',
      test: 'turbo test',
      lint: 'turbo lint',
      'db:migrate': 'turbo db:migrate',
      'db:push': 'turbo db:push',
      'db:seed': 'turbo db:seed',
      clean: 'turbo clean'
    },
    devDependencies: {
      turbo: '^1.11.0',
      typescript: '^5.0.0',
      prettier: '^3.0.0',
      eslint: '^8.0.0'
    },
    packageManager: 'pnpm@8.10.0'
  };
  
  createFile('package.json', JSON.stringify(rootPackageJson, null, 2));
  
  // Create pnpm-workspace.yaml
  const workspaceYaml = `packages:
  - "packages/*"
`;
  createFile('pnpm-workspace.yaml', workspaceYaml);
  
  // Create turbo.json
  const turboConfig = {
    $schema: 'https://turbo.build/schema.json',
    globalDependencies: ['**/.env.*local'],
    pipeline: {
      build: {
        dependsOn: ['^build'],
        outputs: ['dist/**', '.next/**', '!.next/cache/**']
      },
      dev: {
        cache: false,
        persistent: true
      },
      start: {
        dependsOn: ['build'],
        cache: false,
        persistent: true
      },
      test: {
        dependsOn: ['^build'],
        outputs: []
      },
      lint: {
        outputs: []
      },
      'db:migrate': {
        cache: false
      },
      'db:push': {
        cache: false
      },
      'db:seed': {
        cache: false
      }
    }
  };
  
  createFile('turbo.json', JSON.stringify(turboConfig, null, 2));
  
  // Create root tsconfig.json
  const tsConfig = {
    compilerOptions: {
      target: 'ES2020',
      lib: ['ES2020'],
      module: 'ESNext',
      moduleResolution: 'bundler',
      strict: true,
      esModuleInterop: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      declaration: true,
      declarationMap: true,
      allowImportingTsExtensions: true,
      noEmit: true,
      paths: {
        '@yourskopje/shared': ['./packages/shared/src']
      }
    }
  };
  
  createFile('tsconfig.json', JSON.stringify(tsConfig, null, 2));
  
  // Create packages directory
  createDirectory('packages');
  
  log('Monorepo structure setup completed', 'success');
}

function setupBackend() {
  log('Setting up backend package...', 'info');
  
  createDirectory('packages/server');
  
  const serverPackageJson = {
    name: '@yourskopje/server',
    private: true,
    scripts: {
      dev: 'tsx watch src/server.ts',
      build: 'tsc',
      start: 'node dist/server.js',
      'db:migrate': 'prisma migrate dev',
      'db:push': 'prisma db push',
      'db:seed': 'tsx src/prisma/seed.ts',
      'db:studio': 'prisma studio',
      generate: 'prisma generate'
    },
    dependencies: {
      express: '^4.18.2',
      cors: '^2.8.5',
      helmet: '^7.1.0',
      compression: '^1.7.4',
      'cookie-parser': '^1.4.6',
      'express-session': '^1.17.3',
      passport: '^0.7.0',
      'passport-jwt': '^4.0.1',
      'passport-google-oauth20': '^2.0.0',
      'passport-facebook': '^3.0.0',
      jsonwebtoken: '^9.0.2',
      bcryptjs: '^2.4.3',
      nodemailer: '^7.0.3',
      uuid: '^9.0.1',
      dotenv: '^16.3.1',
      zod: '^3.22.4',
      '@prisma/client': '^5.7.1',
      pino: '^8.16.2',
      'pino-pretty': '^10.3.1'
    },
    devDependencies: {
      prisma: '^5.7.1',
      tsx: '^4.6.2',
      nodemon: '^3.0.2',
      '@types/express': '^4.17.21',
      '@types/cors': '^2.8.17',
      '@types/bcryptjs': '^2.4.6',
      '@types/jsonwebtoken': '^9.0.5',
      '@types/passport': '^1.0.16',
      '@types/passport-jwt': '^3.0.13',
      '@types/nodemailer': '^6.4.14',
      '@types/uuid': '^9.0.7',
      typescript: '^5.0.0'
    }
  };
  
  createFile('packages/server/package.json', JSON.stringify(serverPackageJson, null, 2));
  
  const serverTsConfig = {
    extends: '../../tsconfig.json',
    compilerOptions: {
      outDir: './dist',
      rootDir: './src',
      noEmit: false,
      module: 'CommonJS',
      moduleResolution: 'node'
    },
    include: ['src/**/*'],
    exclude: ['node_modules', 'dist']
  };
  
  createFile('packages/server/tsconfig.json', JSON.stringify(serverTsConfig, null, 2));
  
  // Create directory structure
  createDirectory('packages/server/src/api/v1');
  createDirectory('packages/server/src/middleware');
  createDirectory('packages/server/src/services');
  createDirectory('packages/server/src/config');
  createDirectory('packages/server/src/utils');
  createDirectory('packages/server/prisma');
  
  log('Backend package setup completed', 'success');
}

function setupFrontend() {
  log('Setting up frontend package...', 'info');
  
  createDirectory('packages/client');
  
  const clientPackageJson = {
    name: '@yourskopje/client',
    private: true,
    scripts: {
      dev: 'vite',
      build: 'tsc && vite build',
      start: 'vite preview',
      lint: 'eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0'
    },
    dependencies: {
      react: '^18.2.0',
      'react-dom': '^18.2.0',
      'react-router-dom': '^6.20.1',
      '@tanstack/react-query': '^5.12.2',
      '@tanstack/react-query-devtools': '^5.13.3',
      zustand: '^4.4.7',
      axios: '^1.6.2',
      zod: '^3.22.4',
      '@hookform/resolvers': '^3.3.2',
      'react-hook-form': '^7.48.2',
      clsx: '^2.0.0',
      'tailwind-merge': '^2.0.0',
      'lucide-react': '^0.294.0',
      '@radix-ui/react-slot': '^1.0.2',
      '@radix-ui/react-dialog': '^1.0.5',
      '@radix-ui/react-dropdown-menu': '^2.0.6',
      'class-variance-authority': '^0.7.0'
    },
    devDependencies: {
      '@types/react': '^18.2.43',
      '@types/react-dom': '^18.2.17',
      '@vitejs/plugin-react': '^4.2.0',
      vite: '^5.0.8',
      typescript: '^5.2.2',
      autoprefixer: '^10.4.16',
      postcss: '^8.4.32',
      tailwindcss: '^3.3.6'
    }
  };
  
  createFile('packages/client/package.json', JSON.stringify(clientPackageJson, null, 2));
  
  // Create directory structure
  createDirectory('packages/client/src/components/ui');
  createDirectory('packages/client/src/components/features');
  createDirectory('packages/client/src/pages');
  createDirectory('packages/client/src/hooks');
  createDirectory('packages/client/src/services');
  createDirectory('packages/client/src/store');
  createDirectory('packages/client/src/lib');
  createDirectory('packages/client/src/types');
  
  log('Frontend package setup completed', 'success');
}

function setupShared() {
  log('Setting up shared package...', 'info');
  
  createDirectory('packages/shared');
  
  const sharedPackageJson = {
    name: '@yourskopje/shared',
    private: true,
    main: './dist/index.js',
    types: './dist/index.d.ts',
    scripts: {
      build: 'tsc',
      dev: 'tsc --watch'
    },
    dependencies: {
      zod: '^3.22.4'
    },
    devDependencies: {
      typescript: '^5.0.0'
    }
  };
  
  createFile('packages/shared/package.json', JSON.stringify(sharedPackageJson, null, 2));
  
  const sharedTsConfig = {
    extends: '../../tsconfig.json',
    compilerOptions: {
      outDir: './dist',
      rootDir: './src',
      noEmit: false,
      declaration: true,
      declarationMap: true
    },
    include: ['src/**/*'],
    exclude: ['node_modules', 'dist']
  };
  
  createFile('packages/shared/tsconfig.json', JSON.stringify(sharedTsConfig, null, 2));
  
  // Create directory structure
  createDirectory('packages/shared/src/validators');
  createDirectory('packages/shared/src/types');
  
  log('Shared package setup completed', 'success');
}

function migrateFiles() {
  log('Migrating files from legacy structure...', 'info');
  
  // Create legacy backup
  if (!fs.existsSync('legacy-backup')) {
    createDirectory('legacy-backup');
  }
  
  // Move backend files
  if (fs.existsSync('backend/src')) {
    log('Migrating backend files...', 'info');
    
    // Copy service files
    if (fs.existsSync('backend/src/services')) {
      fs.readdirSync('backend/src/services').forEach(file => {
        if (file.endsWith('.ts')) {
          copyFile(
            `backend/src/services/${file}`,
            `packages/server/src/services/${file}`
          );
        }
      });
    }
    
    // Copy types
    if (fs.existsSync('backend/src/types')) {
      fs.readdirSync('backend/src/types').forEach(file => {
        if (file.endsWith('.ts')) {
          copyFile(
            `backend/src/types/${file}`,
            `packages/shared/src/types/${file}`
          );
        }
      });
    }
  }
  
  // Move frontend files
  if (fs.existsSync('frontend/src')) {
    log('Migrating frontend files...', 'info');
    
    // Copy components
    if (fs.existsSync('frontend/src/components')) {
      fs.readdirSync('frontend/src/components').forEach(file => {
        if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
          copyFile(
            `frontend/src/components/${file}`,
            `packages/client/src/components/${file}`
          );
        }
      });
    }
    
    // Copy pages
    if (fs.existsSync('frontend/src/pages')) {
      fs.readdirSync('frontend/src/pages').forEach(file => {
        if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
          copyFile(
            `frontend/src/pages/${file}`,
            `packages/client/src/pages/${file}`
          );
        }
      });
    }
    
    // Copy public assets
    if (fs.existsSync('frontend/public')) {
      copyFile('frontend/public', 'packages/client/public');
    }
  }
  
  log('File migration completed', 'success');
}

function cleanup() {
  log('Cleaning up legacy files...', 'warning');
  
  const legacyItems = [
    'backend',
    'frontend',
    'scripts',
    'react-big-calendar',
    'database_setup.sql',
    'list-files.js'
  ];
  
  legacyItems.forEach(item => {
    if (fs.existsSync(item)) {
      // Move to backup instead of deleting
      const backupPath = `legacy-backup/${item}`;
      moveFile(item, backupPath);
    }
  });
  
  log('Legacy cleanup completed - files moved to legacy-backup/', 'success');
}

function main() {
  const phase = process.argv[2];
  
  if (!phase) {
    log('Available phases:', 'info');
    Object.entries(PHASES).forEach(([key, description]) => {
      console.log(`  ${key}: ${description}`);
    });
    process.exit(0);
  }
  
  if (!PHASES[phase]) {
    log(`Unknown phase: ${phase}`, 'error');
    process.exit(1);
  }
  
  log(`Starting migration phase: ${phase}`, 'info');
  
  switch (phase) {
    case 'setup':
      setupMonorepo();
      break;
    case 'backend':
      setupBackend();
      break;
    case 'frontend':
      setupFrontend();
      break;
    case 'shared':
      setupShared();
      break;
    case 'migrate-files':
      migrateFiles();
      break;
    case 'cleanup':
      cleanup();
      break;
    default:
      log(`Phase ${phase} not implemented yet`, 'warning');
  }
  
  log(`Migration phase ${phase} completed successfully!`, 'success');
}

if (require.main === module) {
  main();
}

module.exports = {
  setupMonorepo,
  setupBackend,
  setupFrontend,
  setupShared,
  migrateFiles,
  cleanup
};
