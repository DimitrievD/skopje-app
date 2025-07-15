const fs = require('fs');
const path = require('path');

// --- CONFIGURATION ---

// 1. !!! IMPORTANT !!! SET THE PATH TO YOUR JAVA PROJECT FOLDER HERE.
//    If your pom.xml is in a subfolder like 'backend', set it to './backend'.
//    If it's in the current directory, set it to '.'.
const PROJECT_ROOT = './project'; // <--- CHANGE THIS IF NEEDED

// 2. Define the name for the output file.
const OUTPUT_FILENAME = 'project_manifest.txt';

// 3. Set the maximum depth for directory traversal to prevent infinite loops.
const MAX_DEPTH = 50;

// 4. Specify directories and files to completely ignore in the tree.
const IGNORE_PATTERNS = [
  'node_modules',
  '.git',
  '.idea',
  '.vscode',
  'target', // Maven build output
  'build',  // Gradle build output
  '.mvn',
  '.gradle',
  '*.iml',
  '*.log',
  '.DS_Store',
  OUTPUT_FILENAME
];

// 5. Specify file patterns whose CONTENT should be included in the output.
const INCLUDE_CONTENT_PATTERNS = [
  '.java',
  '.sql',
  'pom.xml',
  'application.properties',
  'application.yml',
  'application.yaml',
  'Dockerfile',
  '.md',
  '.bat',
  '.ps1',
  '.sh',
  '.json',
  '.js',
  '.ts',
  '.tsx',
  '.html',
  '.css',
  '.scss'
];

// --- SCRIPT LOGIC (No need to edit below this line) ---

const output = [];
const projectRootPath = path.resolve(process.cwd(), PROJECT_ROOT);

function isIgnored(filePath) {
  const baseName = path.basename(filePath);
  return IGNORE_PATTERNS.some(pattern => {
    if (pattern.startsWith('*.')) {
      return baseName.endsWith(pattern.substring(1));
    }
    return baseName === pattern;
  });
}

function shouldIncludeContent(filename) {
  return INCLUDE_CONTENT_PATTERNS.some(pattern => {
    if (pattern.startsWith('.')) {
      return filename.endsWith(pattern);
    }
    return filename === pattern;
  });
}

function generateManifest(dir, prefix = '', currentDepth = 0) {
  if (currentDepth > MAX_DEPTH) {
    output.push(prefix + '└── [Max depth reached]');
    return;
  }

  let files;
  try {
    files = fs.readdirSync(dir).filter(f => !isIgnored(path.join(dir, f)));
    console.log(`Processing directory: ${dir}`); // Debug log
  } catch (error) {
    console.error(`Error reading directory: ${dir}`, error); // Debug log
    return;
  }

  files.forEach((file, idx) => {
    const fullPath = path.join(dir, file);
    const isLast = idx === files.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    const newPrefix = prefix + (isLast ? '    ' : '│   ');

    try {
      const stats = fs.statSync(fullPath);
      const relativePath = path.relative(projectRootPath, fullPath);
      output.push(prefix + connector + path.basename(relativePath));

      if (stats.isDirectory()) {
        generateManifest(fullPath, newPrefix, currentDepth + 1);
      } else if (shouldIncludeContent(file)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        const lang = path.extname(file).slice(1) || 'text';

        output.push(newPrefix + '```' + lang);
        output.push(content.trim());
        output.push(newPrefix + '```');
        output.push('');
      }
    } catch (error) {
      console.error(`Error processing file: ${fullPath}`, error); // Debug log
    }
  });
}

function main() {
  if (!fs.existsSync(projectRootPath) || !fs.statSync(projectRootPath).isDirectory()) {
    console.error(`Error: The specified PROJECT_ROOT folder "${PROJECT_ROOT}" does not exist or is not a directory.`);
    console.error(`Please update the PROJECT_ROOT variable in the script.`);
    return;
  }

  output.push('Project Manifest');
  output.push('================');
  output.push(`Project Root: ${PROJECT_ROOT}`);
  output.push(`Generated on: ${new Date().toUTCString()}`);
  output.push('');

  generateManifest(projectRootPath);

  fs.writeFileSync(OUTPUT_FILENAME, output.join('\n'));

  console.log(`✅ Project manifest successfully written to '${OUTPUT_FILENAME}'`);
  console.log(`   Processed project from: ${projectRootPath}`);
}

main();