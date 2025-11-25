# 💰 Personal Finance Dashboard

A full-stack finance tracker that helps you manage expenses, set budgets, and visualize spending patterns. Built with React, Supabase, and Tailwind CSS.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase)

<!-- TODO: Add live demo link once deployed -->

**[finance-dashboard-opal-three.vercel.app](https://finance-dashboard-opal-three.vercel.app)** | **[View Screenshots](#screenshots)**

---

## Why I Built This

<!-- coming soon
-->

---

## Features

- **Secure Authentication** - JWT-based auth with Row Level Security policies at the database level
- **Transaction Management** - Add, edit, and delete transactions with category tagging
- **Financial Analytics** - Automatic calculations for monthly balance, savings rate, and spending trends
- **Data Visualization** - Charts built with Recharts to see where your money goes
- **Budget Tracking** - Set spending limits per category (weekly, monthly, or yearly)
- **Custom Categories** - Make your own expense/income categories with colors and emoji
- **Dark Mode** - Full dark theme support
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Real-time Updates** - Changes reflect instantly without page refreshes
- **Clean UI** - Built with Tailwind CSS and Headless UI components

---

## Tech Stack

### Frontend

| Technology          | Purpose                         |
| ------------------- | ------------------------------- |
| **React 19**        | UI framework                    |
| **Vite**            | Build tool and dev server       |
| **Tailwind CSS v4** | Styling (with dark mode)        |
| **Recharts**        | Charts and data visualization   |
| **Headless UI**     | Accessible component primitives |
| **Heroicons**       | SVG icons                       |

### Backend & Database

| Technology             | Purpose                       |
| ---------------------- | ----------------------------- |
| **Supabase**           | Backend (PostgreSQL + Auth)   |
| **PostgreSQL**         | Database                      |
| **Row Level Security** | Database-level access control |
| **JWT**                | Token-based authentication    |

### Development

- **ESLint** for code linting
- **Git** for version control

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      React Frontend (Vite)                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Auth       │  │  Transaction │  │   Budget     │       │
│  │   Context    │  │    Hooks     │  │   Logic      │       │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│           │                 │                  │             │
│           └─────────────────┴──────────────────┘             │
│                             │                                │
└─────────────────────────────┼────────────────────────────────┘
                              │
                    Supabase Client (JWT)
                              │
┌─────────────────────────────┼────────────────────────────────┐
│                      Supabase Backend                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Auth       │  │  PostgreSQL  │  │   Storage    │       │
│  │   (JWT)      │  │   Database   │  │  (Future)    │       │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                           │                                   │
│                  Row Level Security                          │
│         (Enforces user data isolation)                       │
└───────────────────────────────────────────────────────────────┘
```

**Why I built it this way:**

- **Context API** for auth and theme - simpler than Redux for this use case
- **Custom hooks** (`useTransactions`, `useCategories`) - keeps components clean and logic reusable
- **RLS at the database** - security enforced by PostgreSQL, not just my frontend code
- **Client-side stats** - calculations happen in the browser so the dashboard updates instantly

---

## Database Schema

I designed the database with four main tables (profiles, categories, transactions, budgets) that all link back to the user:

```sql
┌─────────────────────┐
│   auth.users        │  (Supabase managed)
│─────────────────────│
│ id (PK)             │
│ email               │
│ encrypted_password  │
└──────────┬──────────┘
           │
           │ 1:1
           │
┌──────────┴──────────┐
│   profiles          │
│─────────────────────│
│ id (PK, FK)         │
│ full_name           │
│ avatar_url          │
│ created_at          │
└──────────┬──────────┘
           │
           │ 1:N
           │
     ┌─────┴─────┬──────────────────┐
     │           │                  │
┌────┴─────┐ ┌───┴──────┐ ┌────────┴────────┐
│categories│ │transactions│ │    budgets     │
│──────────│ │────────────│ │────────────────│
│id (PK)   │ │id (PK)     │ │id (PK)         │
│user_id   │ │user_id (FK)│ │user_id (FK)    │
│name      │ │category_id │ │category_id (FK)│
│type      │ │amount      │ │amount          │
│color     │ │description │ │period          │
│icon      │ │date        │ │start_date      │
└──────────┘ │type        │ │end_date        │
             └────────────┘ └────────────────┘
```

**Database features:**

- **UUIDs** instead of auto-incrementing IDs for better security
- **Timestamps** on everything to track when data was created
- **Check constraints** to prevent invalid data (negative amounts, wrong date ranges, etc.)
- **Foreign key cascades** so deleting a category doesn't leave orphaned transactions
- **Indexes** on frequently queried columns (`user_id`, dates) for better performance
- **Trigger** that auto-creates a profile when someone signs up

---

## Security

Since this app handles financial data, I made security a priority from the start.

### Row Level Security (RLS)

Every table has RLS policies that run at the PostgreSQL level. This means users can only see their own data, even if someone somehow bypassed the frontend.

**Example Policy:**

```sql
create policy "Users can view own transactions"
  on transactions for select
  using (auth.uid() = user_id);
```

If your user ID doesn't match the row's `user_id`, PostgreSQL won't return it. No conditional logic in my code needed—it's enforced by the database itself.

### Other Security Measures

- **JWT tokens** for authentication (handled by Supabase)
- **Password hashing** with bcrypt
- **Environment variables** for sensitive config (never committed to Git)
- **Database constraints** to prevent invalid data (negative amounts, wrong date ranges, etc.)

---

## Screenshots

_Screenshots coming soon_

---

## Getting Started

### Prerequisites

You'll need:

- Node.js (v18+)
- npm or yarn
- Git
- A Supabase account (free tier works fine)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/finance-dashboard.git
   cd finance-dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Supabase**

   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings → API and copy your project URL and anon key
   - In the SQL Editor, run the schema from `supabase/schema.sql`

4. **Add environment variables**

   Create a `.env` file in the project root:

   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   (Don't commit this file—it's already in `.gitignore`)

5. **Start the dev server**

   ```bash
   npm run dev
   ```

6. **Open the app**

   Go to `http://localhost:5173` and sign up!

### Build for Production

```bash
npm run build
npm run preview  # preview locally
```

The built files go in `dist/` and can be deployed to Vercel, Netlify, etc.

---

## Project Structure

```
finance-dashboard/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Categories.jsx   # Category management interface
│   │   ├── MobileNav.jsx    # Bottom navigation for mobile
│   │   ├── Sidebar.jsx      # Desktop navigation sidebar
│   │   ├── SpendingChart.jsx # Recharts visualization
│   │   ├── TopNav.jsx       # Header with user menu
│   │   ├── TransactionForm.jsx # Add/edit transactions
│   │   └── TransactionList.jsx # Transaction table
│   ├── contexts/            # React Context providers
│   │   ├── AuthContext.jsx  # Authentication state & methods
│   │   └── ThemeContext.jsx # Dark mode state
│   ├── hooks/               # Custom React hooks
│   │   ├── useCategories.js # Category CRUD operations
│   │   └── useTransactions.js # Transaction CRUD + queries
│   ├── lib/                 # Utilities and config
│   │   └── supabase.js      # Supabase client initialization
│   ├── pages/               # Page-level components
│   │   ├── Dashboard.jsx    # Main dashboard with stats
│   │   ├── Login.jsx        # Login page
│   │   └── Signup.jsx       # Registration page
│   ├── App.jsx              # Root component with routing logic
│   ├── index.css            # Global styles and Tailwind imports
│   └── main.jsx             # React app entry point
├── supabase/
│   └── schema.sql           # Complete database schema with RLS
├── .env.example             # Template for environment variables
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
└── vite.config.js           # Vite build configuration
```

---

## What I Learned

Some key takeaways from building this:

<!-- coming soon -->

## Planned Features

Ideas I'm considering for future versions:

- [ ] **Recurring Transactions** - Automate monthly bills and paychecks
- [ ] **Budget Alerts** - Email/push notifications when approaching budget limits
- [ ] **Export Reports** - Download transaction history as CSV/PDF
- [ ] **Multi-Currency Support** - Track finances in different currencies
- [ ] **Bank Integration** - Connect to banks via Plaid API for automatic transaction imports
- [ ] **Savings Goals** - Set and track progress toward financial goals
- [ ] **Shared Budgets** - Collaborate on budgets with family members
- [ ] **AI Spending Insights** - ML-powered recommendations for reducing expenses
- [ ] **Mobile App** - React Native version for iOS/Android
- [ ] **Investment Tracking** - Track stocks, crypto, and portfolio performance

---

## What I'm Proud Of

- **The security model** - RLS policies at the database level mean user data is actually isolated, not just hidden with frontend checks
- **Custom hooks** - `useTransactions` and `useCategories` clean up the components and make data fetching reusable
- **Responsive design** - Works just as well on my phone as it does on desktop
- **Real-time calculations** - Stats update instantly when you add/delete transactions
- **Actually useful** - I use this to track my own spending, which helped me find and fix bugs quickly

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Author

**Jaden Rodriguez**
Sophomore, Computer Engineering
University of South Florida

- GitHub: [@Jrodd1203](https://github.com/Jrodd1203)
- LinkedIn: [linkedin.com/in/jaden-rodriguez-9158a7249](https://linkedin.com/in/jaden-rodriguez-9158a7249)
- Email: [jrodd0305@gmail.com](jrodd0305@gmail.com)

---
