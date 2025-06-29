const fs = require('fs');
const path = require('path');

// --- CONFIGURATION ---
// Define the name for the output file
const OUTPUT_FILENAME = 'project_structure.txt';

// Add any folders you want to ignore here.
// The output file is now automatically ignored.
const IGNORE = [
  'node_modules',
  '.git',
  'dist',
  'build',
  '.next',
  '.cache',
  '.turbo',
  '.expo',
  '.parcel-cache',
  '.output',
  '.vercel',
  '.idea',
  '.vscode',
  OUTPUT_FILENAME // Important: Ignore the file this script creates
];

// --- SCRIPT LOGIC ---

// This array will hold all the lines of our file structure.
const output = [];

function listFiles(dir, prefix = '') {
  let files;
  try {
    // Read all files and filter out the ignored ones
    files = fs.readdirSync(dir).filter(f => !IGNORE.includes(f));
  } catch (error) {
    // Handle cases where a directory can't be read
    output.push(`${prefix}└── [Error reading directory: ${error.code}]`);
    return;
  }

  files.forEach((file, idx) => {
    const fullPath = path.join(dir, file);
    const isLast = idx === files.length - 1;
    const connector = isLast ? '└── ' : '├── ';

    // MODIFICATION: Instead of console.log, we push the line to our output array.
    output.push(prefix + connector + file);

    try {
      if (fs.statSync(fullPath).isDirectory()) {
        const newPrefix = prefix + (isLast ? '    ' : '│   ');
        listFiles(fullPath, newPrefix);
      }
    } catch (error) {
      // Handle cases where a file/symlink can't be accessed
      output.push(`${prefix}${isLast ? '    ' : '│   '}└── [Error reading file: ${error.code}]`);
    }
  });
}

// --- EXECUTION ---

// Add a header to the output
output.push('Project Structure:');
output.push('==================');


// Start the recursive listing from the current directory
listFiles(__dirname);

// MODIFICATION: Write the collected output lines to a file.
// The .join('\n') method combines all array elements into a single string,
// separated by newlines.
fs.writeFileSync(OUTPUT_FILENAME, output.join('\n'));

// Provide feedback to the user in the console.
console.log(`✅ File structure successfully written to '${OUTPUT_FILENAME}'`);