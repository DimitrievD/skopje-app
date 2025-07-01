@echo off
REM Database migration script for unified events (Windows batch version)
echo Running database migrations to unify events and items tables...

REM Connection parameters - adjust these based on your setup
set DB_HOST=localhost
set DB_PORT=5432
set DB_NAME=yourskopje
set DB_USER=postgres

REM Run migrations in order
echo 1. Running unify_events_and_items.sql...
psql -h %DB_HOST% -p %DB_PORT% -d %DB_NAME% -U %DB_USER% -f ..\migrations\unify_events_and_items.sql

echo 2. Running create_events_tags.sql...
psql -h %DB_HOST% -p %DB_PORT% -d %DB_NAME% -U %DB_USER% -f ..\migrations\002_create_events_tags.sql

echo 3. Running create_event_images.sql...
psql -h %DB_HOST% -p %DB_PORT% -d %DB_NAME% -U %DB_USER% -f ..\migrations\003_create_event_images.sql

echo Database migrations completed!
pause
