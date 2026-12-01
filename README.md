# Digital Bank BD

A full-stack digital banking management system built with Next.js, PostgreSQL, Prisma, and NextAuth.js.

## Live Demo

**[https://digital-bank-bd.vercel.app/](https://digital-bank-bd.vercel.app/)**

[![Live Demo](<https://img.shields.io/badge/Live-Digital%20Bank%20BD-2563eb?style=for-the-badge&logo=vercel>)](https://digital-bank-bd.vercel.app/)

## Features

### Customer

- View account balance and account details
- Transfer money between accounts
- Submit deposit and withdrawal requests
- Apply for personal, home, car, education, or business loans
- View transactions, loan repayment schedules, and notifications
- Download transaction and account statements

### Staff

- Manage customers and open accounts
- Review deposit and withdrawal requests
- Forward loan applications for admin review
- Review transaction flags and suspicious activity

### Admin

- Manage accounts and customer status
- Approve or reject deposit and withdrawal requests
- Approve or reject loans and disburse approved loans
- Configure transfer limits, transaction limits, fees, and minimum balances
- Monitor transactions, flags, notifications, and audit logs

## Tech Stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript
- **UI:** React 19, Tailwind CSS 4
- **Database:** PostgreSQL
- **ORM:** Prisma 7
- **Authentication:** Auth.js / NextAuth.js credentials provider
- **State Management:** Redux Toolkit
- **Charts:** Recharts
- **PDF:** jsPDF
- **Validation:** Zod

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- A PostgreSQL database

### Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
DIRECT_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
AUTH_SECRET="replace-with-a-random-secret"
```

Generate the Prisma client and apply the migrations:

```bash
npx prisma generate
npx prisma migrate deploy
npm run postinstall
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Run the production server
npm run lint     # Run ESLint
```

## Demo Accounts

The login page includes quick-fill buttons for demo accounts:

| Role     | Email                        | Password         |
| -------- | ---------------------------- | ---------------- |
| Admin    | `admin@digitalbank.com`    | `Admin@123`    |
| Staff    | `staff@digitalbank.com`    | `Staff@123`    |
| Customer | `customer@digitalbank.com` | `Customer@123` |

Demo credentials are intended for demonstration environments only.

## Project Structure

```text
src/
├── app/          # Routes, pages, layouts, and API endpoints
├── components/   # Shared layout and UI components
├── features/     # Role-based feature components
├── lib/          # Shared utilities and Prisma setup
├── store/        # Redux store configuration
├── auth.ts       # Authentication configuration
└── proxy.ts      # Route protection and role redirects
prisma/
├── schema.prisma # Database models and enums
└── migrations/   # Database migrations
```

## Security

- Passwords and transaction PINs are stored as bcrypt hashes
- API routes enforce authentication and role-based authorization
- Customer sessions expire after 30 minutes
- Financial values use fixed-point decimal database types
