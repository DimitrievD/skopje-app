@echo off
echo "🚀 Setting up new homepage features..."

echo "📦 Installing backend dependencies..."
cd backend
call npm install

echo "🗄️ Running database migration..."
node run-migration.js

echo "🏗️ Building frontend..."
cd ..\frontend
call npm install
call npm run build

echo "✅ Setup complete! New homepage features are ready."
echo "📖 Features added:"
echo "   - Enhanced Hero Section"
echo "   - What's On (Featured Events)"
echo "   - Discover Our Stories (Articles)"
echo "   - New API endpoints: /api/events/featured and /api/articles/featured"
echo ""
echo "🔄 Please restart your development server to see the changes."
echo "   - Stop the current server (Ctrl+C)"
echo "   - Run: npm start or docker-compose up"

pause
