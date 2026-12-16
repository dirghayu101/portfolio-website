import menuScreen from "@/assets/images/mashric/menu.png";
import customizeScreen from "@/assets/images/mashric/customize.png";
import statusScreen from "@/assets/images/mashric/status.png";
import appIcon from "@/assets/images/mashric/icon.png";

export const MASHRIC = {
  sectionHeader: {
    eyebrow: "Shipped to Production",
    title: "Mashric Mobile App",
    description:
      "A restaurant ordering and operations platform I architected, built and deployed end to end.",
  },
  appIcon: appIcon,
  company: "Merit Group of Companies",
  year: "2026",
  title: "Order ahead from Mashric, on iOS and Android",
  summary:
    "Customers browse the menu, customize their order, pay and track it live. Behind the app sit a Next.js operations dashboard, a Capacitor-based iPad terminal and a Supabase/PostgreSQL backend.",
  highlights: [
    "Independently architected, developed and deployed a revenue-generating platform: a production React Native iOS/Android app, Next.js operations dashboard, iPad terminal and Supabase/PostgreSQL backend.",
    "Designed a multi-store menu architecture with shared product catalogs, store-specific pricing and availability, configurable product options and dynamic cart reconciliation.",
    "Built inventory management, employee scheduling and operational checklist systems that run day-to-day store operations.",
    "Automated database migrations, environment validation, code quality checks and deployments with GitHub Actions across the mobile, dashboard, backend and terminal apps.",
  ],
  techStack: [
    "React Native",
    "Expo",
    "TypeScript",
    "Next.js",
    "Capacitor",
    "Supabase",
    "PostgreSQL",
    "Stripe",
    "Sentry",
    "GitHub Actions",
  ],
  links: [
    {
      title: "App Store",
      href: "https://apps.apple.com/ca/app/mashric/id6787435602",
      primary: true,
    },
    {
      title: "Google Play",
      href: "https://play.google.com/store/apps/details?id=com.mashric.app",
      primary: true,
    },
    {
      title: "Website",
      href: "https://www.mashric.com",
      primary: false,
    },
  ],
  screens: [
    { image: menuScreen, alt: "Mashric app menu screen with categories and featured drinks" },
    { image: customizeScreen, alt: "Mashric app item customization screen" },
    { image: statusScreen, alt: "Mashric app live order status screen" },
  ],
};
