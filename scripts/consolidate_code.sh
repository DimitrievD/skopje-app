#!/bin/bash

# ==============================================================================
# Project Code Compiler Script
# ==============================================================================
# This script finds all relevant source files in the project and concatenates
# them into a single text file for easy copying and sharing.

# The name of the final output file.
OUTPUT_FILE="full_project_code.txt"

# A list of all files to be included in the output.
# Add or remove files here as the project evolves.
FILES_TO_COPY=(
    "README.md"
    "docker-compose.yml"
    ".env"
    "start.sh"
    "stop.sh"
    "initdb/init.sql"
    "backend/package.json"
    "backend/tsconfig.json"
    "backend/Dockerfile"
    "backend/src/db.ts"
    "backend/src/middleware.ts"
    "backend/src/validators.ts"
    "backend/src/server.ts"
    "frontend/package.json"
    "frontend/tsconfig.json"
    "frontend/Dockerfile"
    "frontend/public/index.html"
    "frontend/src/index.css"
    "frontend/src/index.tsx"
    "frontend/src/App.tsx"
    "frontend/src/App.module.css"
    "frontend/src/AuthContext.tsx"
    "frontend/src/services/apiService.ts"
    "frontend/src/pages/HomePage.tsx"
    "frontend/src/pages/LoginPage.tsx"
    "frontend/src/components/ProtectedRoute.tsx"
    "frontend/src/components/Header/Header.tsx"
    "frontend/src/components/Header/Header.module.css"
    "frontend/src/components/EventsSection/EventsSection.tsx"
    "frontend/src/components/EventsSection/EventsSection.module.css"
    "frontend/src/components/Sidebar/Sidebar.tsx"
    "frontend/src/components/Sidebar/Sidebar.module.css"
)

# Start with a clean slate by overwriting the output file if it exists.
# Add a header to the file.
echo "==========================================================" > "$OUTPUT_FILE"
echo "==       YourSkopje Full-Stack Application Code         ==" >> "$OUTPUT_FILE"
echo "==========================================================" >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"


# Loop through the array of files.
for FILE_PATH in "${FILES_TO_COPY[@]}"; do
    # Check if the file actually exists before trying to copy it.
    if [ -f "$FILE_PATH" ]; then
        echo "Copying content of: $FILE_PATH"

        # Append a separator and the filename header to the output file.
        echo "==========================================================" >> "$OUTPUT_FILE"
        echo "--- FILE: $FILE_PATH" >> "$OUTPUT_FILE"
        echo "==========================================================" >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"

        # Append the content of the current file to the output file.
        cat "$FILE_PATH" >> "$OUTPUT_FILE"

        # Add a couple of newlines for spacing between files.
        echo "" >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
    else
        # Print a warning to the console if a file in the list is not found.
        echo -e "\033[33mWarning: File not found, skipping: $FILE_PATH\033[0m"
    fi
done

echo ""
echo -e "\033[32m✅ Success! All project code has been copied into '$OUTPUT_FILE'.\033[0m"