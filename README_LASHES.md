# Lashes by Ween - Eyelash Salon Booking System

A premium, production-ready booking system built with Next.js, Prisma, and Billplz for Malaysian businesses.

## Features
- **Luxury UI**: Soft pastel aesthetics with smooth animations.
- **Booking Flow**: Multi-step service, date/time, and details selection.
- **Payment Integration**: Billplz (FPX & DuitNow QR) with secure webhook verification.
- **Admin Dashboard**: Manage bookings, services, and availability.
- **Responsive**: Mobile-first design.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), Tailwind CSS 4.
- **Backend**: Next.js API Routes.
- **Database**: PostgreSQL with Prisma ORM.
- **Payment**: Billplz API.

## Setup Instructions

### 1. Environment Variables
Copy `.env.example` to `.env` and fill in your credentials:
```bash
cp .env.example .env
```

### 2. Database Setup
Initialize your PostgreSQL database and run migrations:
```bash
npx prisma db push
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Locally
```bash
npm run dev
```

## Billplz Webhook Configuration
In your Billplz Dashboard, set the Webhook URL to:
`https://your-domain.com/api/payments/webhook/billplz`

Ensure `BILLPLZ_X_SIGNATURE_KEY` is set in your `.env` to verify payments securely.

---
Built by Antigravity for Lashes by Ween.
