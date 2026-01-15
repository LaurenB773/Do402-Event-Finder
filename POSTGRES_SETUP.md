# PostgreSQL Setup Guide for Do402

## Your PostgreSQL Installation Details

- **Installation Directory**: `C:\Program Files\PostgreSQL\18`
- **Data Directory**: `C:\Program Files\PostgreSQL\18\data`
- **Port**: `5433` (Note: This is NOT the default 5432)
- **Superuser**: `postgres`
- **Service**: `postgresql-x64-18`

## Step 1: Set PostgreSQL Password

When you installed PostgreSQL, you should have set a password for the `postgres` superuser. If you don't remember it, you can reset it:

1. Open **pgAdmin 4** (installed with PostgreSQL)
2. Connect to the server (you'll be prompted for the password)
3. Or use the command line (see below)

## Step 2: Update .env File

The `.env` file has been updated with port **5433**. You need to:

1. Open the `.env` file
2. Replace `YOUR_PASSWORD` in the `DATABASE_URL` with your actual PostgreSQL password
3. The connection string should look like:
   ```
   DATABASE_URL="postgresql://postgres:your_actual_password@localhost:5433/do402?schema=public"
   ```

## Step 3: Create the Database (Optional)

You can either:
- **Option A**: Let Prisma create it automatically (recommended)
- **Option B**: Create it manually using pgAdmin or command line

### Option A: Let Prisma Create It (Easiest)
Just run the Prisma commands - it will create the database if it doesn't exist:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Option B: Create Manually via pgAdmin
1. Open **pgAdmin 4**
2. Connect to your PostgreSQL server
3. Right-click on "Databases" → "Create" → "Database"
4. Name: `do402`
5. Click "Save"

### Option B: Create Manually via Command Line
Open PowerShell or Command Prompt and run:
```bash
# Navigate to PostgreSQL bin directory
cd "C:\Program Files\PostgreSQL\18\bin"

# Create database (you'll be prompted for password)
.\psql.exe -U postgres -p 5433 -c "CREATE DATABASE do402;"
```

## Step 4: Test Connection

You can test if your connection works by running:
```bash
npx prisma db pull
```

If this works without errors, your connection is good!

## Step 5: Initialize Database Schema

Once the database is ready, run:
```bash
# Generate Prisma Client
npx prisma generate

# Create and run migrations
npx prisma migrate dev --name init
```

This will:
- Create all the necessary tables (User, Account, Session, VerificationToken, SavedEvent, RSVP)
- Set up the database schema
- Generate the Prisma Client

## Troubleshooting

### "Connection refused" or "Cannot connect"
- Make sure PostgreSQL service is running:
  - Open Services (Win+R → `services.msc`)
  - Find `postgresql-x64-18`
  - Ensure it's "Running"
- Verify the port is **5433** (not 5432)
- Check your password is correct

### "Database does not exist"
- Either create it manually (Option B above)
- Or ensure Prisma can create it (check user permissions)

### "Password authentication failed"
- Double-check your password in the `.env` file
- Make sure there are no extra spaces or quotes
- Try connecting via pgAdmin first to verify the password

### Finding Your PostgreSQL Password
If you forgot your password:
1. Open pgAdmin 4
2. Try to connect - it will prompt you for the password
3. Or check if you saved it during installation

## Next Steps

After the database is set up:
1. ✅ Update `.env` with your PostgreSQL password
2. ✅ Run `npx prisma generate`
3. ✅ Run `npx prisma migrate dev --name init`
4. ✅ Start the app: `npm run dev`

## Useful PostgreSQL Commands

```bash
# Connect to PostgreSQL via command line
cd "C:\Program Files\PostgreSQL\18\bin"
.\psql.exe -U postgres -p 5433

# List all databases
\l

# Connect to do402 database
\c do402

# List all tables
\dt

# Exit psql
\q
```
