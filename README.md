# কর্জে হাসানা ফাউন্ডেশন রৌমারী (KJFR) — Frontend & Super Admin Dashboard

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Zustand, React Hook Form + Zod, এবং Recharts দিয়ে নির্মিত **কর্জে হাসানা ফাউন্ডেশন রৌমারী (KJFR)**-এর অফিশিয়াল ওয়েবসাইট এবং একক সুপার অ্যাডমিন ড্যাশবোর্ড।

## প্রজেক্ট স্ট্রাকচার

```text
src/
├── app/                          # Next.js App Router Routes
│   ├── (public routes)           # /, /about, /activities, /qard-hasana, /financial-reports, /donors, /committee, /notices, /gallery, /advisors, /beneficiary-stories, /contact, /donate, /account
│   └── dashboard/                # বিচ্ছিন্ন Super Admin Workspace (/dashboard/*)
│       ├── _components/
│       │   ├── charts/           # Recharts ভিজ্যুয়ালাইজেশন (OverviewCharts)
│       │   ├── features/         # ডোমেইন-ভিত্তিক ফর্ম ড্রয়ার ও প্রিভিউ (hero, donations, funds, stories, activities, advisors, payment-methods)
│       │   ├── layout/           # AdminShell, AdminSidebar, AdminTopHeader, dashboard-nav
│       │   ├── shared/           # PageHeader, StatisticsCard, StatusBadge, FormField, RowActions, FormDrawer, ConfirmDialog, ImageUploader, Pagination
│       │   └── tables/           # Reusable DataTable
│       ├── _mock-data/           # অ্যাডমিন ড্যাশবোর্ড ডেমো ডেটা রিপোজিটরি
│       ├── _services/            # API-ready সার্ভিস লেয়ার (/api/v1/admin/* DTO সমতুল্য)
│       ├── _stores/              # Zustand Stores (sidebar, dashboard-ui, dashboard-data)
│       ├── _types/               # Domain TypeScript interfaces
│       ├── _validations/         # React Hook Form + Zod স্কিমা
│       ├── layout.tsx            # Admin Shell Layout (পাবলিক হেডার/ফুটার মুক্ত)
│       ├── page.tsx              # Dashboard Overview (/dashboard)
│       ├── hero/                 # Hero Section Management
│       ├── donation-funds/       # Donation Funds (Max 4 Featured Limit)
│       ├── payment-methods/      # Manual Payment Methods (bKash, Nagad, Rocket, Bank Transfer)
│       ├── donations/            # Donation Verification Queue & Details Drawer
│       ├── beneficiary-stories/  # Beneficiary Stories Management (Consent & Max 4 Featured)
│       ├── activities/           # Activities Management
│       ├── advisors/             # Advisors Directory (Table/Grid & Max 4 Featured)
│       ├── profile/              # Single SUPER_ADMIN Profile UI
│       └── security/             # Active Sessions & Change Password UI
├── components/                   # পাবলিক ওয়েবসাইট UI, লেআউট ও সেকশন কম্পোনেন্ট
├── constants/                    # সাইট ব্র্যান্ডিং ও পাবলিক শোক্যেস ডেটা
├── hooks/                        # কাস্টম রিঅ্যাক্ট হুকস
├── lib/                          # ইউটিলিটি ফাংশন, ফরম্যাটার ও পাবলিক Zod স্কিমা
├── store/                        # পাবলিক সাইট Zustand স্টোর (Donation flow ও UI state)
└── types/                        # পাবলিক API/মক টাইপসমূহ
```

## প্রধান ফিচারসমূহ

- **পাবলিক ওয়েবসাইট (`/`)**: হিরো সেকশন, দ্রুত অনুদান ফর্ম, প্রভাব পরিসংখ্যান, চলমান কার্যক্রম, কর্জে হাসানা আবেদন (`/qard-hasana`), আর্থিক প্রতিবেদন (`/financial-reports`), নোটিশ বোর্ড (`/notices`), গ্যালারি (`/gallery`), কমিটি ও উপদেষ্টামণ্ডলী, এবং রেসপন্সিভ মোবাইল সাইডবার।
- **Super Admin Dashboard (`/dashboard`)**: শুধুমাত্র `SUPER_ADMIN` প্রোটোটাইপ — সম্পূর্ণ ইন-মেমোরি মক CRUD ইন্টারঅ্যাকশন, Recharts চার্ট, ৪-টি ফিচার্ড স্লট লিমিট ভ্যালিডেশন, অনুদান অনুমোদন/বাতিল ওয়ার্কফ্লো এবং সহজে NestJS REST API (`/api/v1/admin/*`) যুক্ত করার উপযোগী সার্ভিস লেয়ার।

## চালানোর নিয়ম (Getting Started)

```bash
# ডিপেন্ডেন্সি ইনস্টল
npm install

# ডেভেলপমেন্ট সার্ভার চালু
npm run dev

# টাইপচেক, লিন্ট ও প্রোডাকশন বিল্ড
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

- পাবলিক ওয়েবসাইট: `http://localhost:3000/`
- অ্যাডমিন ড্যাশবোর্ড: `http://localhost:3000/dashboard`
