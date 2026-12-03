export type DashboardNavIconKey =
  | "overview"
  | "hero"
  | "funds"
  | "payments"
  | "donations"
  | "stories"
  | "activities"
  | "advisors"
  | "profile"
  | "security";

export interface DashboardNavItem {
  label: string;
  labelBn: string;
  href: string;
  icon: DashboardNavIconKey;
}

export interface DashboardNavGroup {
  groupLabel: string;
  items: DashboardNavItem[];
}

export const DASHBOARD_NAV_GROUPS: DashboardNavGroup[] = [
  {
    groupLabel: "Organization",
    items: [
      {
        label: "Dashboard Overview",
        labelBn: "ড্যাশবোর্ড ওভারভিউ",
        href: "/dashboard",
        icon: "overview",
      },
      {
        label: "Hero Section",
        labelBn: "হিরো সেকশন",
        href: "/dashboard/hero",
        icon: "hero",
      },
    ],
  },
  {
    groupLabel: "Donation Management",
    items: [
      {
        label: "Donation Funds",
        labelBn: "অনুদান তহবিল",
        href: "/dashboard/donation-funds",
        icon: "funds",
      },
      {
        label: "Payment Methods",
        labelBn: "পেমেন্ট মাধ্যম",
        href: "/dashboard/payment-methods",
        icon: "payments",
      },
      {
        label: "Donation Submissions",
        labelBn: "অনুদান যাচাই",
        href: "/dashboard/donations",
        icon: "donations",
      },
      {
        label: "Beneficiary Stories",
        labelBn: "উপকারভোগী গল্প",
        href: "/dashboard/beneficiary-stories",
        icon: "stories",
      },
    ],
  },
  {
    groupLabel: "Organization Management",
    items: [
      {
        label: "Activities",
        labelBn: "কার্যক্রম সমূহ",
        href: "/dashboard/activities",
        icon: "activities",
      },
      {
        label: "Advisors",
        labelBn: "উপদেষ্টামণ্ডলী",
        href: "/dashboard/advisors",
        icon: "advisors",
      },
    ],
  },
  {
    groupLabel: "System",
    items: [
      {
        label: "Admin Profile",
        labelBn: "অ্যাডমিন প্রোফাইল",
        href: "/dashboard/profile",
        icon: "profile",
      },
      {
        label: "Security & Sessions",
        labelBn: "নিরাপত্তা ও সেশন",
        href: "/dashboard/security",
        icon: "security",
      },
    ],
  },
];

export function resolveDashboardBreadcrumb(pathname: string): {
  group: string;
  title: string;
} {
  for (const group of DASHBOARD_NAV_GROUPS) {
    for (const item of group.items) {
      if (item.href === pathname) {
        return { group: group.groupLabel, title: item.label };
      }
    }
  }
  return { group: "Organization", title: "Dashboard Overview" };
}
