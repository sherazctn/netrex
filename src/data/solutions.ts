// Product catalog for /solutions and /solutions/:slug. Screenshots are real screens of each product,
// captured from its demo workspace with sample data and framed in src/assets/solutions/.
import placeholder from "@/assets/solutions/solution-placeholder.jpg";
import khaataHome from "@/assets/solutions/mera-khaata-01-home.webp";
import khaataLedger from "@/assets/solutions/mera-khaata-02-ledger.webp";
import khaataPos from "@/assets/solutions/mera-khaata-03-pos.webp";
import khaataBusiness from "@/assets/solutions/mera-khaata-04-business.webp";
import khaataAnalytics from "@/assets/solutions/mera-khaata-05-analytics.webp";
import khaataProjects from "@/assets/solutions/mera-khaata-06-projects.webp";
import khaataVoice from "@/assets/solutions/mera-khaata-07-ai-assistant.webp";
import waDashboard from "@/assets/solutions/netrex-whatsapp-ai-01-dashboard.webp";
import waInbox from "@/assets/solutions/netrex-whatsapp-ai-02-inbox.webp";
import waConversation from "@/assets/solutions/netrex-whatsapp-ai-03-conversation.webp";
import waLeads from "@/assets/solutions/netrex-whatsapp-ai-04-leads.webp";
import waTraining from "@/assets/solutions/netrex-whatsapp-ai-05-training.webp";
import waNumbers from "@/assets/solutions/netrex-whatsapp-ai-06-numbers.webp";
import waModels from "@/assets/solutions/netrex-whatsapp-ai-07-ai.webp";

/** Technologies shown as logos on each product; labels and icons live in components/solutions/TechStack.tsx. */
export type TechKey =
  | "expo"
  | "react-native"
  | "react"
  | "typescript"
  | "nextjs"
  | "supabase"
  | "postgresql"
  | "claude"
  | "gemini"
  | "whatsapp"
  | "meta"
  | "vercel"
  | "vitest"
  | "android"
  | "apple"
  | "pwa";

export interface SolutionSlide {
  title: string;
  caption: string;
  image: string;
}

export interface Solution {
  slug: string;
  /** Earlier URLs of this product; they redirect to the current slug. */
  aliases?: string[];
  name: string;
  /** Short line shown under the name, e.g. the Urdu name. */
  subtitle?: string;
  category: string;
  shortDescription: string;
  description: string;
  badges: string[];
  platforms: string[];
  tech: TechKey[];
  slides: SolutionSlide[];
  /** Highlights listed on the catalog card. */
  highlights: string[];
  capabilities: string[];
  featureGroups?: { title: string; items: string[] }[];
  idealFor: string[];
  /** Search title and description (title under 60 characters, description under 160). */
  seoTitle: string;
  seoDescription: string;
  faqs: { q: string; a: string }[];
  /** True while the product page still uses placeholder artwork. */
  preview?: boolean;
  /** App store links. An iOS entry with no url shows the App Store button as "Coming soon". */
  downloads?: { android?: string; ios?: { url?: string } };
}

const commonFaqs = (name: string) => [
  {
    q: `Can ${name} be customised for my business?`,
    a: `Yes. NETREX Inc builds and maintains ${name} in-house, so it can be set up or extended around your workflows, branding and reports.`,
  },
  {
    q: `How do I get a demo of ${name}?`,
    a: "Use the Request a Demo button or contact NETREX through the contact page or WhatsApp on +971 50 200 8313. We walk you through the product on a call and scope what your business needs.",
  },
];

export const solutions: Solution[] = [
  {
    slug: "mera-khaata",
    aliases: ["netrex-khata"],
    name: "Mera Khaata",
    subtitle: "میرا کھاتا",
    category: "Finance & Shop App",
    shortDescription:
      "Udhaar khata, expenses, projects and a shop POS in one bilingual app for Android, iPhone and the web.",
    description:
      "Mera Khaata replaces the paper khata. People record what they gave and took, set promise dates and send WhatsApp reminders, track expenses, budgets, trips and big projects like a house build or a wedding. Shops run billing, stock, customer udhaar and daily closing from the same app, and an admin dashboard lets the team manage users and support.",
    badges: ["Udhaar khata", "Shop POS", "Voice AI", "WhatsApp reminders", "Face ID & passkeys"],
    platforms: ["Android", "iPhone", "Web", "Admin dashboard"],
    downloads: { android: "https://play.google.com/store/apps/details?id=com.netrex.merakhaata", ios: {} },
    tech: ["expo", "react-native", "typescript", "supabase", "postgresql", "nextjs", "claude", "whatsapp", "vitest"],
    highlights: [
      "English and Urdu throughout, with Roman Urdu voice entries",
      "Personal khata, shop POS and job tools in one account",
      "Works offline as a guest; sign up to back up and sync",
    ],
    slides: [
      { title: "Your money at a glance", caption: "Net balance, money to get and to pay, and what is due today.", image: khaataHome },
      { title: "Udhaar khata", caption: "Every “I gave” and “I took” with promise dates, part payments and WhatsApp reminders.", image: khaataLedger },
      { title: "Shop POS billing", caption: "Tap or scan items, sell by weight, split payments and share the receipt on WhatsApp.", image: khaataPos },
      { title: "Business dashboard", caption: "Today’s sales, profit, customer udhaar and daily closing for a shop.", image: khaataBusiness },
      { title: "Analytics & reports", caption: "Who owes what, spending by category and month-by-month trends.", image: khaataAnalytics },
      { title: "Projects & budgets", caption: "A house build or a wedding: budget, vendors, milestones and pending payments.", image: khaataProjects },
      { title: "Voice AI entries", caption: "Say “Ali ko 500 diye” in Urdu, Roman Urdu or English and the entry is recorded.", image: khaataVoice },
    ],
    capabilities: [
      "Udhaar ledger with promise dates, part payments and WhatsApp reminders",
      "Expenses, budgets, recurring payments and categories",
      "Shop POS with barcode scan, weight items, split payment and receipts",
      "Stock, suppliers, customer khata and daily closing",
      "Projects, trips and committees with shared expenses",
      "Voice and AI assistant that turns a sentence into an entry",
      "Face ID, fingerprint, passkeys, PIN and app lock",
      "Reports, PDF statements and CSV exports",
    ],
    featureGroups: [
      {
        title: "Personal",
        items: ["Give and take ledger with reminders", "Expenses, budgets and recurring bills", "Trips and group expenses with settle-up", "Projects: house build, wedding, renovation", "Receipt scanner and voice entries"],
      },
      {
        title: "Shop & business",
        items: ["POS billing with barcode scan", "Stock, suppliers and purchases", "Customer udhaar with credit limits", "Daily closing and cash drawer", "Staff roles and business reports"],
      },
      {
        title: "Security & data",
        items: ["Face ID, fingerprint and passkeys", "PIN lock, auto-lock and hidden balances", "Backup, restore and exports", "Admin dashboard for users and support"],
      },
    ],
    idealFor: ["Families and individuals who lend, borrow and track spending", "Grocery stores, cafés and small shops", "People managing a house build, wedding or group trip"],
    seoTitle: "Mera Khaata | Udhaar Khata, Expense & Shop POS App",
    seoDescription:
      "Mera Khaata by NETREX: udhaar khata with WhatsApp reminders, expenses, budgets, projects and a shop POS in English and Urdu for Android, iPhone and web.",
    faqs: [
      {
        q: "What is Mera Khaata?",
        a: "Mera Khaata (میرا کھاتا) is a ledger and money app built by NETREX Inc. It records money you give and take, expenses, budgets, trips and projects, and gives small shops POS billing, stock and daily closing, on Android, iPhone and the web.",
      },
      {
        q: "Does Mera Khaata work in Urdu?",
        a: "Yes. Labels appear in English with Urdu alongside, and the voice and AI assistant understands English, Roman Urdu and Urdu, so a sentence like “Ali ko 500 diye” becomes a ledger entry.",
      },
      {
        q: "Can I send payment reminders on WhatsApp?",
        a: "Yes. Every open entry has a one-tap WhatsApp reminder, and shops can send customer statements and daily closing summaries the same way.",
      },
      ...commonFaqs("Mera Khaata"),
    ],
  },
  {
    slug: "netrex-whatsapp-ai",
    aliases: ["netrex-whatsapp"],
    name: "NETREX WhatsApp AI",
    category: "AI Customer Engagement",
    shortDescription:
      "An AI assistant platform that answers WhatsApp chats like a person, captures leads, books meetings and hands over to your team.",
    description:
      "NETREX WhatsApp AI runs AI assistants on any number of WhatsApp numbers from one admin panel. Each number has its own knowledge, AI model, inbox and settings. The assistant replies in the customer's language, qualifies leads as hot, warm or cold, books Google Calendar meetings and passes the chat to a person when needed, while the team works from a shared inbox.",
    badges: ["Multi-number", "Any AI model", "Lead capture", "Meeting booking", "White label"],
    platforms: ["Web admin", "WhatsApp Cloud API", "Installable app"],
    tech: ["nextjs", "react", "typescript", "supabase", "postgresql", "vercel", "whatsapp", "meta", "claude", "gemini"],
    highlights: [
      "Replies in English, Urdu, Arabic, German, Swiss German and Spanish",
      "Main and backup AI model per number",
      "White-label client accounts with their own brand and logins",
    ],
    slides: [
      { title: "Live dashboard", caption: "AI replies, waiting chats, hot leads and message trends across every number.", image: waDashboard },
      { title: "Shared team inbox", caption: "Every WhatsApp chat in one place: the AI handles most, your team steps in when needed.", image: waInbox },
      { title: "Human-like AI replies", caption: "Qualifies leads, books meetings and remembers each customer.", image: waConversation },
      { title: "Automatic lead capture", caption: "Needs, budget and timeline collected in the chat and scored hot, warm or cold.", image: waLeads },
      { title: "Training & knowledge", caption: "Teach it your services, prices and rules; it also learns from your website.", image: waTraining },
      { title: "Multi-number platform", caption: "Connect numbers through the official Cloud API, Facebook login or a QR code.", image: waNumbers },
      { title: "Any AI model", caption: "Claude, OpenAI, Gemini, Groq and more, with a backup if the main model fails.", image: waModels },
    ],
    capabilities: [
      "Shared inbox with human handover and assignment",
      "Lead qualification scored hot, warm or cold",
      "Google Calendar booking with Meet links",
      "Knowledge base, taught replies and website learning",
      "Broadcasts, follow-up sequences and templates",
      "Analytics, Excel and CSV export, read-only share links",
      "Webhooks and a REST API for CRMs and automations",
      "White-label accounts for client businesses",
    ],
    featureGroups: [
      {
        title: "AI assistant",
        items: ["Answers in the customer's language", "Main and backup AI model per number", "Remembers each customer across chats", "Hands over to a person on request"],
      },
      {
        title: "Sales & support",
        items: ["Lead capture with budget and timeline", "Meeting booking with Google Meet", "Support tickets for existing clients", "Broadcasts and follow-up sequences"],
      },
      {
        title: "Platform",
        items: ["Any number of WhatsApp numbers", "Cloud API, Facebook login or QR connection", "White-label client accounts and team roles", "Exports, share links, webhooks and REST API"],
      },
    ],
    idealFor: ["Agencies and service businesses selling on WhatsApp", "Clinics, salons and appointment-led businesses", "Companies managing WhatsApp for several brands or clients"],
    seoTitle: "NETREX WhatsApp AI | AI Chatbot for WhatsApp Business",
    seoDescription:
      "NETREX WhatsApp AI answers WhatsApp chats like a person, qualifies leads, books meetings and runs a shared team inbox across many numbers. Request a demo.",
    faqs: [
      {
        q: "What is NETREX WhatsApp AI?",
        a: "NETREX WhatsApp AI is an AI assistant platform from NETREX Inc that answers WhatsApp messages on your numbers, qualifies leads, books meetings, opens support tickets and hands chats to your team, all managed from one admin panel.",
      },
      {
        q: "Which AI models does it support?",
        a: "Claude, OpenAI, Google Gemini, DeepSeek, Groq, OpenRouter, Mistral, xAI and any OpenAI-compatible server. Each number has a main model and a backup that answers if the main one fails.",
      },
      {
        q: "How is a WhatsApp number connected?",
        a: "Through the official WhatsApp Cloud API, with one-click Facebook login (Embedded Signup) for clients, or by scanning a QR code like WhatsApp Web.",
      },
      ...commonFaqs("NETREX WhatsApp AI"),
    ],
  },
  {
    slug: "netrex-erp",
    name: "NETREX ERP",
    category: "Enterprise Operations",
    shortDescription: "One connected workspace for finance, inventory, people, sales and operational reporting.",
    description: "NETREX ERP is a modular business management platform designed to replace disconnected spreadsheets and tools with coordinated workflows, permissions and reporting.",
    badges: ["Operations", "Inventory", "HR", "Finance"],
    platforms: ["Web"],
    tech: [],
    preview: true,
    highlights: ["Role-based dashboards and approvals", "Inventory, HR, sales and finance in one place", "Configured around your departments"],
    slides: ["Executive Dashboard", "Inventory Management", "Human Resources", "Sales Pipeline", "Finance Reporting"].map((title) => ({ title, caption: "Product screenshots are being prepared.", image: placeholder })),
    capabilities: ["Role-based dashboards", "Inventory and purchasing workflows", "Employee and resource records", "Sales pipeline visibility", "Financial and management reporting", "Configurable approvals"],
    idealFor: ["Multi-department companies", "Growing distribution businesses", "Service organizations needing unified reporting"],
    seoTitle: "NETREX ERP | ERP Software for Growing Businesses",
    seoDescription: "NETREX ERP connects finance, inventory, HR, sales and reporting in one workspace with role-based dashboards and approvals. Request a demo.",
    faqs: [
      { q: "What is NETREX ERP?", a: "NETREX ERP is a modular business management platform from NETREX Inc that brings finance, inventory and purchasing, employee records, sales pipeline and management reporting into one workspace with role-based access and approvals." },
      { q: "Who is NETREX ERP for?", a: "Companies with several departments, distribution businesses managing stock and purchasing, and service organisations that want one source of truth for reporting instead of separate spreadsheets and tools." },
      ...commonFaqs("NETREX ERP"),
    ],
  },
];

export const getSolution = (slug?: string) => solutions.find((solution) => solution.slug === slug);

/** Finds a product listed under an earlier URL, so old links can redirect to the current page. */
export const findSolutionByAlias = (slug?: string) =>
  slug ? solutions.find((solution) => solution.aliases?.includes(slug)) : undefined;
