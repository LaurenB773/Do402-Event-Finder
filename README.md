# Do402 - Phoenix Area Event Discovery

A modern event discovery platform for the Phoenix metropolitan area, inspired by Do512 with an Arizona-themed design.

## Features

- Event discovery for Phoenix, Mesa, Chandler, Scottsdale, and surrounding areas
- Event filtering by date, category, location, and price
- RSVP functionality
- User profiles and saved events
- Beautiful Arizona-inspired design using 60-30-10 color rule

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Prisma (PostgreSQL)
- NextAuth.js

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Set up the database:
```bash
npx prisma generate
npx prisma migrate dev
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Design System

- **60% White**: Primary backgrounds and content areas
- **30% Navy Blue**: Navigation, headers, and secondary elements
- **10% Sunset Orange**: Accent color for CTAs and highlights
