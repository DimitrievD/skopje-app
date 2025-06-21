#!/bin/bash

# This script consolidates all relevant source code into a single text file.
# Run it from the root of the project directory in a WSL/Linux environment.

# Define the output file
OUTPUT_FILE="project_snapshot.txt"

# Clear the output file if it already exists
> "$OUTPUT_FILE"

# Function to append a file's content with a header
append_file() {
  echo "==================================================" >> "$OUTPUT_FILE"
  echo "FILE: $1" >> "$OUTPUT_FILE"
  echo "==================================================" >> "$OUTPUT_FILE"
  cat "$1" >> "$OUTPUT_FILE"
  echo -e "\n\n" >> "$OUTPUT_FILE"
}

# --- Root Configuration Files ---
append_file "docker-compose.yml"
append_file "start.sh"
append_file "consolidate_code.sh" # Including this script itself for context

# --- Backend Files ---
append_file "backend/Dockerfile"
append_file "backend/package.json"
append_file "backend/tsconfig.json"
append_file "backend/src/server.ts"
append_file "backend/src/db.ts"

# --- Frontend Files ---
# Note: Using the corrected frontend/package.json
append_file "frontend/package.json"
append_file "frontend/src/global.css"
append_file "frontend/src/App.tsx"
append_file "frontend/src/services/trackingService.ts"
append_file "frontend/src/components/Header/Header.tsx"
append_file "frontend/src/components/Header/Header.module.css"
append_file "frontend/src/components/EventsSection/EventsSection.tsx"
append_file "frontend/src/components/EventsSection/EventsSection.module.css"
append_file "frontend/src/components/Sidebar/Sidebar.tsx"
append_file "frontend/src/components/Sidebar/Sidebar.module.css"
append_file "frontend/src/App.module.css"

# --- Database Initialization File ---
append_file "initdb/init.sql"

echo "Project snapshot created at: $OUTPUT_FILE"