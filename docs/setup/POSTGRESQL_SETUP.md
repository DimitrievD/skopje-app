# PostgreSQL Setup for YourSkopje

## Quick Setup with Docker (Recommended)

### 1. Install Docker Desktop
Download and install Docker Desktop for Windows from: https://www.docker.com/products/docker-desktop/

### 2. Start PostgreSQL Container
```bash
# Run this command in your project root directory
docker run --name yourskopje-postgres -e POSTGRES_DB=yourskopje -e POSTGRES_USER=yourskopje -e POSTGRES_PASSWORD=yourskopje123 -p 5432:5432 -d postgres:15

# To check if it's running
docker ps

# To view logs
docker logs yourskopje-postgres

# To stop the container
docker stop yourskopje-postgres

# To start it again later
docker start yourskopje-postgres

# To remove the container (will lose data)
docker rm yourskopje-postgres
```

### 3. Update Environment Variables
Uncomment and update the DATABASE_URL in your backend/.env file:
```
DATABASE_URL=postgres://yourskopje:yourskopje123@localhost:5432/yourskopje
```

## Option 2: Install PostgreSQL Directly on Windows

### 1. Download PostgreSQL
- Go to https://www.postgresql.org/download/windows/
- Download the installer (version 15+ recommended)
- Run the installer as administrator

### 2. Installation Steps
- Choose default installation directory
- Select components (PostgreSQL Server, pgAdmin, Command Line Tools)
- Set a password for the postgres superuser (remember this!)
- Use default port 5432
- Use default locale

### 3. Create Database and User
Open pgAdmin or use psql command line:
```sql
-- Connect as postgres superuser first
CREATE DATABASE yourskopje;
CREATE USER yourskopje WITH PASSWORD 'yourskopje123';
GRANT ALL PRIVILEGES ON DATABASE yourskopje TO yourskopje;
```

### 4. Update Environment Variables
```
DATABASE_URL=postgres://yourskopje:yourskopje123@localhost:5432/yourskopje
```

## Option 3: Use Cloud PostgreSQL (Production Ready)

### Free Options:
1. **Neon** (https://neon.tech/) - Free tier with good performance
2. **Supabase** (https://supabase.com/) - Free tier with additional features
3. **ElephantSQL** (https://www.elephantsql.com/) - Free 20MB tier

### Setup Steps:
1. Create account on any of the above services
2. Create a new PostgreSQL database
3. Copy the connection string they provide
4. Update your DATABASE_URL in .env

## Testing the Connection

After setting up PostgreSQL, test the connection:

```bash
# In your backend directory
npm run build
node dist/config/database.js

# Or create a simple test script
node -e "
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: 'postgres://yourskopje:yourskopje123@localhost:5432/yourskopje'
});
pool.query('SELECT NOW()', (err, res) => {
  if (err) console.error('Connection failed:', err);
  else console.log('Connected! Time:', res.rows[0].now);
  pool.end();
});
"
```

## Initialize Database Schema

Once PostgreSQL is running and connected:

```bash
# Run the database initialization
cd backend
npm run build
node -e "
const { query } = require('./dist/config/database');
const fs = require('fs');
const sql = fs.readFileSync('../initdb/init.sql', 'utf8');
query(sql).then(() => {
  console.log('Database initialized!');
  process.exit(0);
}).catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
"
```

I recommend starting with **Docker** as it's the easiest and most consistent across different development environments.
