# Do402 Setup Guide

## Step-by-Step Setup Instructions

### 1. ✅ Install Dependencies (COMPLETED)
```bash
npm install
```

### 2. Create Environment Variables File

Create a `.env` file in the root directory with the following variables:

```env
# Database - Required
DATABASE_URL="postgresql://user:password@localhost:5432/do402?schema=public"

# NextAuth - Required
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-generate-a-random-string"

# Email Configuration - Required for authentication
SMTP_HOST="smtp.example.com"
SMTP_PORT=587
SMTP_USER="your-email@example.com"
SMTP_PASSWORD="your-email-password"

# Event APIs - Optional (for future integration)
EVENTBRITE_API_KEY="your-eventbrite-api-key"
TICKETMASTER_API_KEY="your-ticketmaster-api-key"
GOOGLE_EVENTS_API_KEY="your-google-events-api-key"
```

**Important Notes:**
- Replace `DATABASE_URL` with your actual PostgreSQL connection string
- Generate a random string for `NEXTAUTH_SECRET` (you can use: `openssl rand -base64 32` or any random string generator)
- For local development, `NEXTAUTH_URL` should be `http://localhost:3000`
- For email, you can use services like:
  - Gmail (smtp.gmail.com, port 587)
  - SendGrid
  - Mailgun
  - Or any SMTP server

### 3. Set Up Database

Generate Prisma Client and run migrations:

```bash
# Generate Prisma Client
npx prisma generate

# Create and run database migrations
npx prisma migrate dev --name init
```

**Note:** Make sure PostgreSQL is running and accessible before running migrations.

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

### 5. (Optional) View Database with Prisma Studio

To view and manage your database data:

```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555` where you can view/edit your database.

## Quick Start Checklist

- [x] Install dependencies (`npm install`)
- [ ] Create `.env` file with required variables
- [ ] Set up PostgreSQL database
- [ ] Run `npx prisma generate`
- [ ] Run `npx prisma migrate dev --name init`
- [ ] Start development server (`npm run dev`)
- [ ] Visit http://localhost:3000

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Verify your `DATABASE_URL` is correct
- Check that the database exists (or Prisma will create it)

### Authentication Issues
- Make sure `NEXTAUTH_SECRET` is set
- Verify `NEXTAUTH_URL` matches your development URL
- Check SMTP credentials are correct for email sign-in

### Build Errors
- Run `npx prisma generate` if you see Prisma-related errors
- Ensure all environment variables are set

## Next Steps After Setup

Once the app is running:
1. Visit the homepage to see featured events
2. Browse events at `/events`
3. Sign in with email to RSVP and save events
4. View your profile at `/profile` (after signing in)
