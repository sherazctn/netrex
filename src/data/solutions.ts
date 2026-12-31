// Product catalog for /solutions and /solutions/:slug. Screenshots are real screens of each product,
// captured from its demo workspace with sample data and framed in src/assets/solutions/.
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
import tmDashboard from "@/assets/solutions/netrex-management-system-01-dashboard.webp";
import tmProjects from "@/assets/solutions/netrex-management-system-02-projects.webp";
import tmPerformance from "@/assets/solutions/netrex-management-system-03-performance.webp";
import tmAttendance from "@/assets/solutions/netrex-management-system-04-attendance.webp";
import tmMonitoring from "@/assets/solutions/netrex-management-system-05-monitoring.webp";
import tmPayroll from "@/assets/solutions/netrex-management-system-06-payroll.webp";
import tmEmployees from "@/assets/solutions/netrex-management-system-07-employees.webp";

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
  | "pwa"
  | "vite"
  | "tailwind"
  | "electron"
  | "trello";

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
  /** Desktop installers. The files are built by GitHub Actions in the app's own repository and hosted next to the app. */
  desktop?: {
    windows: string;
    macSilicon: string;
    macIntel: string;
    version: string;
    needs: string;
    about: string;
    install: { name: string; steps: string[] }[];
  };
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
    slug: "netrex-management-system",
    aliases: ["netrex-erp"],
    name: "NETREX Management System",
    category: "Team & Project Management",
    shortDescription:
      "Projects, verified attendance, remote monitoring, performance and payroll for office, remote and contract teams in one system.",
    description:
      "NETREX Management System runs a service team from one place. Trello boards become tracked client projects with time, revisions and prices. Office staff check in by GPS geofence on the office network, remote staff check in with screen sharing and activity tracking, and every month the system turns attendance, overtime, leave and finished projects into payroll and payslips.",
    badges: ["Trello projects", "GPS attendance", "Remote monitoring", "Payroll & payslips", "Performance scores"],
    platforms: ["Web app", "Installable app (PWA)", "Desktop app (Mac & Windows)"],
    desktop: {
      windows: "https://netrexinc.com/tools/team/downloads/NETREX-Team-windows.exe",
      macSilicon: "https://netrexinc.com/tools/team/downloads/NETREX-Team-mac-apple-silicon.dmg",
      macIntel: "https://netrexinc.com/tools/team/downloads/NETREX-Team-mac-intel.dmg",
      version: "1.1.0",
      needs: "Windows 10 or newer, or macOS 13 or newer",
      about:
        "The NETREX Team app is for employees of a company that uses NETREX Management System. Sign in with the account your company gave you. While you are checked in, the app records activity and takes screenshots at random moments. It stops when you check out.",
      install: [
        {
          name: "Install on Windows",
          steps: [
            "Open the downloaded file and follow the steps.",
            "If Windows shows \"Windows protected your PC\", choose More info, then Run anyway. The app is not yet registered with Microsoft.",
            "Open NETREX Team, sign in and check in. Leave the app open while you work.",
          ],
        },
        {
          name: "Install on Mac",
          steps: [
            "Open the downloaded file and drag NETREX Team into Applications.",
            "Open the app once. If macOS blocks it, go to System Settings, Privacy & Security, and choose Open Anyway. The app is not yet registered with Apple.",
            "Allow Screen Recording when macOS asks, then open the app again, sign in and check in. After installing a newer version, macOS asks this once more.",
          ],
        },
      ],
    },
    tech: ["react", "vite", "tailwind", "supabase", "postgresql", "electron", "trello", "pwa", "gemini"],
    highlights: [
      "Office check-in verified by GPS geofence and office network",
      "Every Trello card tracked as a client project with time and price",
      "Payroll and payslips generated from attendance at month end",
    ],
    slides: [
      { title: "Company dashboard", caption: "Projects completed, who is online, hours logged and the payroll estimate, live for every team.", image: tmDashboard },
      { title: "Trello projects", caption: "Every Trello card becomes a tracked client project with time, revisions, prices and deadlines.", image: tmProjects },
      { title: "Team performance", caption: "Scores from card movement, speed, deadlines and attendance, with a leaderboard per team.", image: tmPerformance },
      { title: "Verified attendance", caption: "Office check-in by GPS geofence and office network. Remote check-in with screen sharing.", image: tmAttendance },
      { title: "Remote monitoring", caption: "Random screenshots, activity heartbeats and online time for remote employees.", image: tmMonitoring },
      { title: "Automatic payroll", caption: "Salaries from attendance with overtime, deductions and contractor payouts.", image: tmPayroll },
      { title: "Employees & contracts", caption: "Office, remote and contract staff with pay, shifts, documents and Trello boards.", image: tmEmployees },
    ],
    capabilities: [
      "Trello sync that turns cards into tracked client projects",
      "GPS geofence and office-network check-in for office staff",
      "Screen sharing, screenshots and activity tracking for remote staff",
      "Performance scores, leaderboards and on-time delivery",
      "Payroll with overtime, deductions and contractor payouts",
      "Monthly payslips and summary reports",
      "Leave requests, approvals and public holidays",
      "Project costs: salaried staff versus contractors",
    ],
    featureGroups: [
      {
        title: "Work",
        items: ["Trello boards linked to each employee", "Board, list, movement and client views", "Revisions, files and time per project", "Team performance and leaderboards"],
      },
      {
        title: "People",
        items: ["Office, remote and contract employees", "Verified check-in and monthly register", "Remote monitoring with screenshots", "Leave, holidays and employee documents"],
      },
      {
        title: "Finance",
        items: ["Payroll from attendance", "Contractor statements, paid and unpaid", "Month-end payslips", "Cost of every completed project"],
      },
    ],
    idealFor: ["Agencies and software houses with office and remote staff", "Teams that already manage client work in Trello", "Companies paying contractors per finished project"],
    seoTitle: "NETREX Management System | Attendance, Projects & Payroll",
    seoDescription:
      "Trello project tracking, GPS-verified attendance, remote monitoring, performance scores and payroll with payslips for office and remote teams. Request a demo.",
    faqs: [
      {
        q: "What is NETREX Management System?",
        a: "NETREX Management System is team and project management software built by NETREX Inc. It tracks client projects from Trello, verifies attendance for office and remote staff, scores performance and turns attendance into payroll and payslips.",
      },
      {
        q: "How is attendance verified?",
        a: "Office employees check in within a set distance of the office by GPS and on the office network. Remote employees check in with screen sharing, and the system records activity and random screenshots during working time.",
      },
      {
        q: "Is there a desktop app for Mac and Windows?",
        a: "Yes. The NETREX Team desktop app is available for Windows, for Macs with M1 or newer and for Intel Macs. It needs an account from a company that uses the system.",
      },
      {
        q: "Does it work with Trello?",
        a: "Yes. Each employee's Trello board is linked, and every card becomes a project with its time, revisions, deadline and price, which also feed performance scores and project costs.",
      },
      ...commonFaqs("NETREX Management System"),
    ],
  },
];

export const getSolution = (slug?: string) => solutions.find((solution) => solution.slug === slug);

/** Finds a product listed under an earlier URL, so old links can redirect to the current page. */
export const findSolutionByAlias = (slug?: string) =>
  slug ? solutions.find((solution) => solution.aliases?.includes(slug)) : undefined;
