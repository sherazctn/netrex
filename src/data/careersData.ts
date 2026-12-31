export type JobStatus = "open" | "closed";

/** The basics of an open job. The open jobs themselves come from the NETREX portal, see lib/liveJobs. */
export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  status: JobStatus;
  postedAt: string; // ISO date
  experience: string;
}

export interface ClosedJob {
  title: string;
  department: string;
  experience: string;
}

/** Earlier positions. They are closed: nobody can apply for them. */
export const closedJobs: ClosedJob[] = [
  { title: "Full Stack Developer", department: "Engineering", experience: "3-6 years" },
  { title: "AI Automation Engineer", department: "AI & Automation", experience: "2-5 years" },
  { title: "Project Manager", department: "Operations", experience: "4-8 years" },
  { title: "Business Developer", department: "Sales & Business Development", experience: "3-7 years" },
  { title: "Customer Service Representative", department: "Customer Success", experience: "1-3 years" },
  { title: "Senior React Developer", department: "Engineering", experience: "5-8 years" },
  { title: "Frontend Engineer", department: "Engineering", experience: "2-4 years" },
  { title: "Backend Engineer (Node.js)", department: "Engineering", experience: "3-6 years" },
  { title: "Laravel Developer", department: "Engineering", experience: "2-5 years" },
  { title: "WordPress Developer", department: "Engineering", experience: "2-4 years" },
  { title: "Shopify Developer", department: "Engineering", experience: "2-4 years" },
  { title: "Flutter Developer", department: "Engineering", experience: "2-5 years" },
  { title: "iOS Engineer (Swift)", department: "Engineering", experience: "3-6 years" },
  { title: "Android Engineer (Kotlin)", department: "Engineering", experience: "3-6 years" },
  { title: "DevOps Engineer", department: "Engineering", experience: "3-7 years" },
  { title: "Site Reliability Engineer", department: "Engineering", experience: "4-8 years" },
  { title: "Cloud Architect (AWS)", department: "Engineering", experience: "6-10 years" },
  { title: "QA Automation Engineer", department: "Engineering", experience: "2-5 years" },
  { title: "Blockchain Developer", department: "Engineering", experience: "3-6 years" },
  { title: "Machine Learning Engineer", department: "AI & Automation", experience: "3-6 years" },
  { title: "Data Engineer", department: "AI & Automation", experience: "3-6 years" },
  { title: "Data Scientist", department: "AI & Automation", experience: "3-6 years" },
  { title: "Prompt Engineer", department: "AI & Automation", experience: "1-3 years" },
  { title: "Conversational AI Specialist", department: "AI & Automation", experience: "2-5 years" },
  { title: "BI Analyst", department: "AI & Automation", experience: "2-5 years" },
  { title: "Senior UI/UX Designer", department: "Design", experience: "4-7 years" },
  { title: "Product Designer", department: "Design", experience: "3-6 years" },
  { title: "Brand Identity Designer", department: "Design", experience: "2-5 years" },
  { title: "Motion Graphics Designer", department: "Design", experience: "2-4 years" },
  { title: "Graphic Designer", department: "Design", experience: "1-3 years" },
  { title: "Design Systems Lead", department: "Design", experience: "6-9 years" },
  { title: "SEO Specialist", department: "Marketing", experience: "2-5 years" },
  { title: "GEO / AI Search Strategist", department: "Marketing", experience: "2-4 years" },
  { title: "Performance Marketing Manager", department: "Marketing", experience: "4-7 years" },
  { title: "Social Media Manager", department: "Marketing", experience: "2-4 years" },
  { title: "Content Strategist", department: "Marketing", experience: "3-5 years" },
  { title: "Copywriter", department: "Marketing", experience: "1-4 years" },
  { title: "Marketing Automation Specialist", department: "Marketing", experience: "2-5 years" },
  { title: "Enterprise Account Executive", department: "Sales & Business Development", experience: "5-9 years" },
  { title: "Inside Sales Representative", department: "Sales & Business Development", experience: "1-3 years" },
  { title: "Partnerships Manager", department: "Sales & Business Development", experience: "4-7 years" },
  { title: "Bid & Proposal Specialist", department: "Sales & Business Development", experience: "3-6 years" },
  { title: "Delivery Manager", department: "Operations", experience: "5-9 years" },
  { title: "Scrum Master", department: "Operations", experience: "3-6 years" },
  { title: "Business Analyst", department: "Operations", experience: "3-6 years" },
  { title: "IT Support Engineer", department: "Operations", experience: "1-4 years" },
  { title: "Customer Success Manager", department: "Customer Success", experience: "3-6 years" },
  { title: "Technical Support Specialist", department: "Customer Success", experience: "1-4 years" },
  { title: "Onboarding Specialist", department: "Customer Success", experience: "2-4 years" },
  { title: "Financial Analyst", department: "Finance & Legal", experience: "3-6 years" },
  { title: "Accountant", department: "Finance & Legal", experience: "2-5 years" },
  { title: "Compliance Officer", department: "Finance & Legal", experience: "4-8 years" },
  { title: "Contracts Counsel", department: "Finance & Legal", experience: "5-9 years" },
  { title: "Technical Recruiter", department: "People & Talent", experience: "2-5 years" },
  { title: "HR Business Partner", department: "People & Talent", experience: "4-7 years" },
  { title: "Learning & Development Lead", department: "People & Talent", experience: "5-8 years" },
];
