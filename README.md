# 🚀 BI Dashboard - Performance Analytics

<div align="center">

![Dashboard Preview](./docs/images/dashboard-full.png)

**A modern, real-time Business Intelligence dashboard for visualizing performance metrics across multiple data sources**

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Enabled-green)](https://supabase.com/)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [Configuration](#-configuration)
- [User Management](#-user-management)
- [Data Sync](#-data-sync)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Project Structure](#-project-structure)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## 🎯 Overview

The BI Dashboard - Performance Analytics is a comprehensive, production-ready dashboard solution that provides real-time insights into marketing campaign performance. It aggregates data from multiple sources (Supabase, Postgres, and external APIs) and presents it through an intuitive, interactive interface.

### Key Highlights

- ✨ **Modern UI/UX**: Polished interface with smooth animations and responsive design
- 📊 **Real-time Analytics**: Live data visualization with interactive charts
- 🔐 **Secure Authentication**: Role-based access control (Admin/Analyst)
- 🚀 **High Performance**: Optimized queries and efficient data aggregation
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

---

## ✨ Features

### Core Functionality

- **📈 KPI Dashboard**: Real-time visualization of 8 key metrics:
  - Revenue, Clicks, Conversions, Leads
  - CTR (Click-Through Rate), EPC (Earnings Per Click)
  - ROI (Return on Investment), Cost

- **📊 Interactive Charts**:
  - Revenue & Cost Over Time (Line Chart)
  - Performance by Source (Stacked Bar Chart)
  - Performance by Campaign (Stacked Bar Chart)

- **🔍 Advanced Filtering**:
  - Date range selection (Start/End dates)
  - Source filtering (SMS, Email, Social, etc.)
  - Campaign filtering with drill-down capability
  - Sub-ID level filtering

- **📋 Detailed Performance Table**:
  - Sortable, filterable data table
  - Click-to-filter functionality
  - Export-ready data formatting

- **🔄 Automated Data Sync**:
  - Manual sync via UI (Admin only)
  - Scheduled sync via cron jobs
  - API-triggered sync endpoints

- **👥 Role-Based Access Control**:
  - **Admin**: Full access + sync capabilities
  - **Analyst**: Read-only access to all data

---

## 📸 Screenshots

### Login Page

![Login Page](./docs/images/login-page.png)

**Features:**
- Clean, modern authentication interface
- Auto-focus on email field
- Password autocomplete support
- "Forgot password" link (ready for implementation)
- Smooth error handling and loading states

### Main Dashboard

![Dashboard Full View](./docs/images/dashboard-full.png)

**Dashboard Sections:**
1. **Header & Filters**: Date range and campaign/source filters
2. **KPI Cards**: 8 key metrics with color-coded values
3. **Charts Section**: Interactive visualizations
4. **Performance Table**: Detailed campaign metrics

---

## 🛠 Tech Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: React 18
- **Charts**: [Nivo](https://nivo.rocks/) (Line & Bar charts)
- **Styling**: CSS with modern design patterns

### Backend
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **Authentication**: Supabase Auth
- **API**: Next.js API Routes + tRPC
- **Data Layer**: TypeScript services with type safety

### Development Tools
- **Package Manager**: npm
- **Type Checking**: TypeScript strict mode
- **Code Quality**: ESLint, Prettier, Knip
- **Scripts**: TypeScript execution via tsx

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** 9.x or higher (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **Supabase Account** ([Sign up](https://supabase.com/))

---

## 🚀 Quick Start

### Step 1: Clone the Repository

```bash
git clone https://github.com/bantoinese83/BI-Dashboard-Performance-Analytics.git
cd BI-Dashboard-Performance-Analytics
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Environment Setup

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Optional: External API Configuration
EXTERNAL_API_KEY=your_api_key
EXTERNAL_API_BASE_URL=https://api.example.com
```

**Where to find these values:**
1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Navigate to **Settings** → **API**
4. Copy the **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
5. Copy the **anon/public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Copy the **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` ⚠️ **Keep this secret!**

### Step 4: Database Setup

The database schema is already configured. If you need to apply it manually:

1. Open your Supabase project dashboard
2. Go to **SQL Editor**
3. Copy and paste the contents of `supabase/schema.sql`
4. Run the SQL script

**Database includes:**
- ✅ `campaigns` table
- ✅ `performance_metrics` table
- ✅ `user_profiles` table with RLS policies
- ✅ `api_sync_log` table
- ✅ Helper functions (CTR, EPC, ROI calculations)
- ✅ `kpi_summary` view for aggregated metrics

### Step 5: Create Test Users

```bash
npm run create-users
```

This will create the following test accounts:

**👑 Admin Account:**
- Email: `admin@dashboard.com`
- Password: `admin123`

**👤 Analyst Accounts:**
- Email: `analyst@dashboard.com` | Password: `analyst123`
- Email: `john.doe@example.com` | Password: `password123`
- Email: `jane.smith@example.com` | Password: `password123`

### Step 6: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 7: Login

Use one of the test accounts created in Step 5 to log in.

---

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | ✅ Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key | ✅ Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (for admin operations) | ✅ Yes |
| `EXTERNAL_API_KEY` | External API key (if using external data sources) | ❌ No |
| `EXTERNAL_API_BASE_URL` | External API base URL | ❌ No |

### Database Configuration

The dashboard uses Supabase (PostgreSQL) with the following key tables:

- **`campaigns`**: Stores campaign metadata
- **`performance_metrics`**: Stores daily/hourly performance data
- **`user_profiles`**: User roles and permissions
- **`api_sync_log`**: Sync operation logs

All tables have Row Level Security (RLS) enabled for data protection.

---

## 👥 User Management

### Creating Users

#### Option 1: Using the Script (Recommended)

```bash
npm run create-users
```

#### Option 2: Via Supabase Dashboard

1. Go to **Authentication** → **Users**
2. Click **Add User**
3. Enter email and password
4. Create user profile in `user_profiles` table:

```sql
INSERT INTO user_profiles (id, email, role)
VALUES ('user-uuid', 'user@example.com', 'analyst');
```

### Setting User Roles

**Make a user an Admin:**

```sql
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'user@example.com';
```

**Make a user an Analyst:**

```sql
UPDATE user_profiles 
SET role = 'analyst' 
WHERE email = 'user@example.com';
```

### Role Permissions

| Feature | Admin | Analyst |
|---------|-------|---------|
| View Dashboard | ✅ | ✅ |
| View All Data | ✅ | ✅ |
| Filter Data | ✅ | ✅ |
| Trigger Data Sync | ✅ | ❌ |
| Export Data | ✅ | ✅ |

---

## 🔄 Data Sync

### Manual Sync (Admin Only)

**Via UI:**
1. Log in as an admin user
2. Click the **"Sync Data"** button in the dashboard header
3. Wait for sync completion

**Via API:**

```bash
curl -X POST http://localhost:3000/api/sync \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "mode": "full",
    "days_back": 30
  }'
```

**Sync Modes:**
- `full`: Sync campaigns + metrics
- `campaigns`: Sync campaigns only
- `metrics`: Sync metrics only

### Automated Sync

**Using Cron (Linux/Mac):**

```bash
# Edit crontab
crontab -e

# Add these lines:
# Hourly metrics sync
0 * * * * cd /path/to/project && npm run sync -- metrics 1

# Daily full sync at 2 AM
0 2 * * * cd /path/to/project && npm run sync -- full 30
```

**Using npm scripts:**

```bash
# Sync campaigns only
npm run sync -- campaigns

# Sync metrics for last 7 days
npm run sync -- metrics 7

# Full sync for last 30 days
npm run sync -- full 30
```

### External API Integration

To integrate with external APIs, update `lib/api-client.ts`:

```typescript
// Example implementation
export class ExternalApiClient {
  async fetchMetrics(startDate: string, endDate: string) {
    const response = await fetch(`${API_BASE_URL}/metrics`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
      },
      // ... your API logic
    })
    return response.json()
  }
}
```

---

## 📡 API Documentation

### REST API Endpoints

#### GET `/api/kpis`

Fetch KPI data with optional filters.

**Query Parameters:**
- `start_date` (string, required): Start date in `YYYY-MM-DD` format
- `end_date` (string, required): End date in `YYYY-MM-DD` format
- `campaign_id` (string, optional): Filter by campaign ID
- `source` (string, optional): Filter by source name
- `sub_id` (string, optional): Filter by sub-ID
- `group_by` (string, optional): `'day'` or `'hour'` (default: `'day'`)

**Example:**
```bash
curl "http://localhost:3000/api/kpis?start_date=2025-10-18&end_date=2025-11-17&source=sms_provider_1"
```

#### GET `/api/campaigns`

List all campaigns, optionally filtered by source.

**Query Parameters:**
- `source` (string, optional): Filter by source name

**Example:**
```bash
curl "http://localhost:3000/api/campaigns?source=email_provider"
```

#### GET `/api/aggregates`

Get aggregated metrics grouped by dimension.

**Query Parameters:**
- `start_date` (string, required): Start date
- `end_date` (string, required): End date
- `group_by` (string, required): `'campaign'`, `'source'`, `'sub_id'`, or `'overall'`

**Example:**
```bash
curl "http://localhost:3000/api/aggregates?start_date=2025-10-18&end_date=2025-11-17&group_by=campaign"
```

#### POST `/api/sync`

Trigger a data sync (Admin only).

**Request Body:**
```json
{
  "mode": "full" | "campaigns" | "metrics",
  "days_back": 7
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/sync \
  -H "Content-Type: application/json" \
  -d '{"mode": "full", "days_back": 30}'
```

### tRPC API

The dashboard also uses tRPC for type-safe API calls. Endpoints are available at `/api/trpc/[trpc]`.

**Available Procedures:**
- `kpis.list`: Get KPI data
- `campaigns.list`: Get campaigns list
- `sync.trigger`: Trigger data sync (admin only)

---

## 🚢 Deployment

### Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click **"Add New Project"**
   - Import your GitHub repository
   - Configure environment variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
   - Click **"Deploy"**

3. **Post-Deployment:**
   - Update Supabase RLS policies if needed
   - Verify environment variables are set
   - Test authentication flow

### Other Platforms

**Build the application:**
```bash
npm run build
npm start
```

**Environment Variables:**
Ensure all required environment variables are set in your hosting platform's configuration.

**Recommended Platforms:**
- Vercel (Recommended for Next.js)
- Netlify
- AWS Amplify
- Railway
- Render

---

## 📁 Project Structure

```
dashboard-upwork/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── aggregates/           # Aggregated metrics endpoint
│   │   ├── campaigns/            # Campaigns endpoint
│   │   ├── kpis/                 # KPI data endpoint
│   │   ├── sync/                 # Data sync endpoint
│   │   └── trpc/                 # tRPC API handler
│   ├── login/                    # Login page
│   │   └── page.tsx
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main dashboard page
│   └── globals.css               # Global styles
│
├── components/                    # React components
│   ├── DashboardHeader.tsx       # Header with filters
│   ├── KPICards.tsx              # KPI cards grid
│   ├── KPICard.tsx               # Individual KPI card
│   ├── RevenueChart.tsx         # Revenue/Cost line chart
│   ├── PerformanceChart.tsx     # Performance bar charts
│   ├── MetricsTable.tsx         # Detailed metrics table
│   ├── TableRow.tsx             # Table row component
│   ├── DateRangeInput.tsx       # Date picker component
│   ├── FilterSelect.tsx         # Filter dropdown component
│   ├── SyncButton.tsx           # Sync button (admin only)
│   ├── EmptyState.tsx           # Empty state component
│   ├── LoadingSpinner.tsx       # Loading indicator
│   └── Skeleton*.tsx             # Skeleton loaders
│
├── lib/                          # Core libraries
│   ├── supabase.ts              # Supabase client configuration
│   ├── trpc/                    # tRPC setup
│   │   ├── client.ts            # tRPC client
│   │   ├── server.ts            # tRPC server
│   │   ├── provider.tsx         # tRPC React provider
│   │   ├── root.ts              # Root router
│   │   └── routers/             # tRPC routers
│   │       ├── campaigns.router.ts
│   │       ├── kpis.router.ts
│   │       └── sync.router.ts
│   ├── contexts/                # React contexts
│   │   └── DashboardContext.tsx # Dashboard state management
│   ├── hooks/                   # Custom React hooks
│   │   ├── useAuth.ts           # Authentication hook
│   │   ├── useKPIs.ts           # KPI data hook
│   │   ├── useCampaigns.ts      # Campaigns hook
│   │   └── useSync.ts           # Sync hook
│   ├── services/                # Business logic
│   │   ├── api.service.ts       # API service layer
│   │   └── auth.service.ts       # Authentication service
│   ├── middleware/              # Middleware functions
│   │   ├── auth.ts              # Authentication middleware
│   │   ├── analytics.ts         # Analytics tracking
│   │   ├── rate-limit.ts        # Rate limiting
│   │   └── feature-flags.ts     # Feature flags
│   └── utils/                    # Utility functions
│       ├── chart.utils.ts       # Chart data processing
│       ├── date.utils.ts        # Date formatting
│       ├── format.utils.ts      # Number/currency formatting
│       ├── metrics.utils.ts     # Metrics calculations
│       └── table.utils.ts       # Table data processing
│
├── scripts/                      # Utility scripts
│   ├── create-users.ts          # Create test users
│   └── sync-data.ts             # Data sync script
│
├── supabase/                     # Database schema
│   └── schema.sql               # Complete database schema
│
├── docs/                         # Documentation
│   └── images/                  # Screenshots and images
│       ├── dashboard-full.png
│       └── login-page.png
│
├── middleware.ts                 # Next.js middleware
├── next.config.js                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

---

## 🔧 Troubleshooting

### Common Issues

#### 1. RLS Policy Errors

**Problem:** "new row violates row-level security policy"

**Solution:**
1. Ensure user is authenticated
2. Verify user profile exists in `user_profiles` table
3. Check RLS policies in Supabase dashboard
4. Ensure `SUPABASE_SERVICE_ROLE_KEY` is set for admin operations

#### 2. Sync Failures

**Problem:** Data sync not working

**Checklist:**
- ✅ `SUPABASE_SERVICE_ROLE_KEY` is set correctly
- ✅ External API credentials are valid (if using)
- ✅ Network connectivity to external APIs
- ✅ Check `api_sync_log` table for error details
- ✅ Verify campaigns exist before syncing metrics

#### 3. Missing Data

**Problem:** Dashboard shows "No Data Available"

**Solutions:**
- Ensure campaigns exist in the database
- Check date range in filters (default is last 30 days)
- Verify external API is returning data in expected format
- Run manual sync: `npm run sync -- full 30`

#### 4. Authentication Issues

**Problem:** Cannot log in or session expires

**Solutions:**
- Clear browser cookies
- Verify Supabase credentials in `.env.local`
- Check Supabase project status in dashboard
- Ensure user exists in `user_profiles` table

#### 5. Chart Labels Overlapping

**Problem:** Chart labels are overlapping

**Status:** ✅ **Fixed!** The dashboard now includes:
- Smart label truncation
- Increased chart margins
- Optimized label rotation
- Reduced label density for long date ranges

#### 6. Build Errors

**Problem:** `npm run build` fails

**Solutions:**
- Run `npm install` to ensure all dependencies are installed
- Check TypeScript errors: `npm run type-check`
- Verify all environment variables are set
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

---

## 🧪 Development

### Available Scripts

```bash
# Development
npm run dev              # Start development server

# Building
npm run build            # Build for production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm run type-check       # TypeScript type checking
npm run quality          # Run all quality checks

# Utilities
npm run sync             # Run data sync script
npm run create-users     # Create test users
npm run knip             # Find unused code
```

### Code Style

The project uses:
- **ESLint** for linting
- **Prettier** for code formatting
- **TypeScript** strict mode for type safety

Run `npm run format` before committing code.

---

## 📊 Metrics Explained

### KPI Definitions

- **Revenue**: Total revenue generated from campaigns
- **Clicks**: Total number of clicks
- **Conversions**: Total number of conversions
- **Leads**: Total number of leads generated
- **CTR (Click-Through Rate)**: `(Clicks / Impressions) × 100`
- **EPC (Earnings Per Click)**: `Revenue / Clicks`
- **ROI (Return on Investment)**: `((Revenue - Cost) / Cost) × 100`
- **Cost**: Total campaign spend

---

## 🔐 Security

### Best Practices

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Use Service Role Key carefully** - Only in server-side code
3. **Enable RLS** - All tables have Row Level Security enabled
4. **Validate inputs** - All API endpoints validate input data
5. **Rate limiting** - API endpoints have rate limiting enabled

### Environment Variables Security

- ✅ `.env.local` is in `.gitignore`
- ✅ Service role key is only used server-side
- ✅ Public keys are safe to expose (they're public by design)

---

## 🤝 Contributing

This is a private project. For internal contributions:

1. Create a feature branch
2. Make your changes
3. Run quality checks: `npm run quality`
4. Submit a pull request

---

## 📝 License

Private project - All rights reserved

---

## 📞 Support

For issues or questions:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Review Supabase dashboard logs
3. Check `api_sync_log` table for sync errors

---

## 🎉 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Backend as a Service
- [Nivo](https://nivo.rocks/) - Data visualization
- [TypeScript](https://www.typescriptlang.org/) - Type safety

---

<div align="center">

**Made with ❤️ for performance analytics**

[Report Bug](https://github.com/bantoinese83/BI-Dashboard-Performance-Analytics/issues) · [Request Feature](https://github.com/bantoinese83/BI-Dashboard-Performance-Analytics/issues)

</div>
