import aToZMovingImage from "@/assets/images/aToZMoving.png";
import webBuilder from "@/assets/images/webBuilder.png";
import cypher from "@/assets/images/cypher.png";
import lyra from "@/assets/images/lyra.png"
import mashricApp from "@/assets/images/mashricApp.png";
import mashricWebsite from "@/assets/images/mashricWebsite.jpg";

const projects = [
  {
    company: "Merit Group of Companies",
    year: "2026",
    title: "Mashric Mobile App",
    results: [
      {
        title:
          "Built and shipped the Mashric ordering app for iOS and Android with React Native: customers browse the menu, customize drinks, pay, and follow their order live.",
      },
      {
        title:
          "Designed a multi-store menu architecture with shared product catalogs, store-specific pricing and availability, configurable options, and dynamic cart reconciliation.",
      },
      {
        title:
          "Backed by a Supabase/PostgreSQL backend, a Next.js operations dashboard, and a Capacitor-based iPad terminal used in store.",
      },
    ],
    links: [
      { title: "App Store", href: "https://apps.apple.com/ca/app/mashric/id6787435602" },
      { title: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mashric.app" },
    ],
    image: mashricApp,
  },
  {
    company: "Merit Group of Companies",
    year: "2026",
    title: "Mashric Website",
    results: [
      {
        title:
          "The public home of the Mashric brand, presenting its menu, store locations, and coffee philosophy.",
      },
      {
        title:
          "Part of the same Mashric platform as the mobile app, operations dashboard, and in-store terminal.",
      },
    ],
    links: [{ title: "Visit Website", href: "https://www.mashric.com" }],
    image: mashricWebsite,
  },
  {
    company: "Personal Project",
    year: "2025",
    title: "AI-Powered Web Builder Platform",
    results: [
      {
        title:
          "Architected a multi-agent AI system using OpenAI GPT-4 and Google Gemini, enabling conversational website generation with 95% production-ready code accuracy.",
      },
      {
        title:
          "Implemented real-time sandboxed environments with E2B Code Interpreter, allowing instant preview and execution of generated Next.js applications.",
      },
    ],
    links: [{ title: "Try for yourself", href: "https://web-builder-gray-one.vercel.app/" }],
    image: webBuilder,
  },
  {
    company: "Personal Project",
    year: "2025",
    title: "Lyra",
    results: [
      {
        title:
          "Developed real-time video infrastructure with Stream.io, enabling 1080p recording, live chat, and multi-user meetings with lobby and active-call management.",
      },
      {
        title:
          "Built an AI pipeline using GPT-4o and Inngest for automated transcription, speaker detection, and secure summary generation.",
      },
      {
        title:
          "Integrated Polar.sh subscription system for premium tiers, usage tracking, and access control for meetings and AI agents.",
      },
    ],
    links: [{ title: "Try for yourself", href: "https://lyra-seven-virid.vercel.app/sign-in" }],
    image: lyra,
  },
  {
    company: "A-Z Moving",
    year: "2025",
    title: "CRM System",
    results: [
      {
        title:
          "Built a custom CRM as a cost-effective alternative to Salesforce, tailored to client workflows.",
      },
      {
        title:
          "Designed a clean, user-friendly interface that boosted client adoption and satisfaction.",
      },
      {
        title:
          "Enhanced reporting dashboards, enabling faster and more informed decision-making.",
      },
    ],
    links: [{ title: "Case Study", href: "https://drive.google.com/file/d/1oMBIHKIvWaGN31YHJi6r3EiSEgBiD71s/view" }],
    image: aToZMovingImage,
  },
];


const keywords = [
  "Performant",
  "Accessible",
  "Secure",
  "Interactive",
  "Scalable",
  "User Friendly",
  "Maintainable",
  "Responsive",
  "Search Optimized",
  "Usable",
  "Reliable",
];

export const PORTFOLIO_PROJECTS = {
  sectionHeader: {
    eyebrow: "Real-world Results",
    title: "Featured Projects",
    description: "See how I transformed concepts into engaging digital experiences."
  },
  projects: projects,
  keywords: keywords
}
