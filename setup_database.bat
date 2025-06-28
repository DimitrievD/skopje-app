@echo off
echo ===============================================
echo  YourSkopje Database Setup and Population
echo ===============================================
echo.

REM Set database connection parameters
set DB_HOST=localhost
set DB_PORT=5432
set DB_NAME=yourskopje
set DB_USER=postgres

echo Connecting to database: %DB_NAME% on %DB_HOST%:%DB_PORT%
echo User: %DB_USER%
echo.

echo Running database setup and population script...
echo This will:
echo  - Create necessary tables
echo  - Clear existing data
echo  - Insert sample events and data
echo  - Create helpful database views
echo.

REM Run the database setup script
psql -h %DB_HOST% -p %DB_PORT% -d %DB_NAME% -U %DB_USER% -f database_setup.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ===============================================
    echo  Database setup completed successfully!
    echo ===============================================
    echo.
    echo Sample data has been inserted:
    echo  - 10 events with proper dates and times
    echo  - 8 locations in Skopje
    echo  - 4 hero cards for homepage
    echo  - 7 menu items for navigation
    echo.
    echo You can now start the application and test:
    echo  - Homepage with populated events
    echo  - Calendar with clickable events
    echo  - Event details pages
    echo  - Agenda section functionality
    echo.
) else (
    echo.
    echo ===============================================
    echo  Database setup failed!
    echo ===============================================
    echo Please check:
    echo  - Database is running
    echo  - Connection parameters are correct
    echo  - You have necessary permissions
    echo.
)

pause
