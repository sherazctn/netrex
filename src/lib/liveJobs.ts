import { useEffect, useState } from "react";
import type { Job } from "@/data/careersData";

/**
 * Open jobs from the NETREX Team Management System (Careers -> Jobs).
 * A job appears here as soon as it is opened there, and leaves when it is closed.
 */
const FEED = "https://wblenbuwgxjknmeeyltm.supabase.co/functions/v1/careers";
/** Where applicants may come from; the portal shows it next to each person. */
const SOURCES = ["indeed", "mustakbil", "olx", "linkedin", "facebook", "whatsapp"];

export interface LiveJob extends Job {
  slug: string;
  code: string;
  place: string;
  description: string;
  tasks: string[];
  skills: string[];
  nice: string[];
  salary: string;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  openings: number;
  remote: boolean;
  portfolio: boolean;
}

interface FeedJob {
  code: string;
  slug: string;
  title: string;
  department?: string | null;
  location?: string | null;
  work_type?: string;
  employment_type?: string;
  experience_min?: number | string | null;
  openings?: number;
  description?: string | null;
  tasks?: string | null;
  skills?: string[] | null;
  nice?: string[] | null;
  opened_at?: string | null;
  salary_min?: number | string | null;
  salary_max?: number | string | null;
  currency?: string;
  portfolio?: boolean;
}

const departmentOf = (text: string) => {
  const t = text.toLowerCase();
  if (/bidder|sales|business dev/.test(t)) return "Sales & Business Development";
  if (/seo|market|content|social|copy|video/.test(t)) return "Marketing";
  if (/\bai\b|automation|data/.test(t)) return "AI & Automation";
  if (/design|wix|ui|graphic/.test(t)) return "Design";
  if (/develop|engineer|shopify|web|software/.test(t)) return "Engineering";
  if (/support|customer/.test(t)) return "Customer Success";
  if (/account|finance|legal/.test(t)) return "Finance & Legal";
  if (/\bhr\b|recruit|talent/.test(t)) return "People & Talent";
  return "Operations";
};

const lines = (text?: string | null) =>
  String(text ?? "").split("\n").map((l) => l.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);

const toJob = (j: FeedJob): LiveJob => {
  const min = Number(j.salary_min) || undefined;
  const max = Number(j.salary_max) || undefined;
  const years = Number(j.experience_min) || 0;
  const remote = j.work_type === "remote";
  const amounts = [...new Set([min, max].filter(Boolean))].map((n) => Number(n).toLocaleString("en-US"));
  return {
    id: `live-${j.code}`,
    code: j.code,
    slug: j.slug,
    title: j.title,
    department: departmentOf(`${j.title} ${j.department ?? ""}`),
    location: remote ? "Remote - Global" : /lahore/i.test(j.location ?? "") || !j.location ? "Lahore, Pakistan" : j.location,
    place: remote ? "Remote" : [j.location || "Lahore", "Pakistan"].join(", ") + (j.work_type === "hybrid" ? " (office and home)" : ""),
    type: /intern/i.test(j.title) ? "Internship" : j.employment_type === "contract" ? "Contract" : "Full-time",
    status: "open",
    postedAt: (j.opened_at ?? new Date().toISOString()).slice(0, 10),
    experience: years ? `${years}+ ${years === 1 ? "year" : "years"}` : "No experience needed",
    description: j.description ?? "",
    tasks: lines(j.tasks),
    skills: j.skills ?? [],
    nice: j.nice ?? [],
    salary: amounts.length ? `${j.currency ?? "PKR"} ${amounts.join(" to ")} per month` : "",
    salaryMin: min,
    salaryMax: max,
    currency: j.currency ?? "PKR",
    openings: j.openings ?? 1,
    remote,
    portfolio: !!j.portfolio,
  };
};

let cache: Promise<LiveJob[]> | null = null;
const load = () =>
  (cache ??= fetch(FEED, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "jobs" }) })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Jobs feed ${r.status}`))))
    .then((d: { jobs?: FeedJob[] }) => (d.jobs ?? []).map(toJob))
    .catch((e) => {
      cache = null;
      throw e;
    }));

export function useLiveJobs() {
  const [jobs, setJobs] = useState<LiveJob[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  useEffect(() => {
    let on = true;
    load().then(
      (j) => on && (setJobs(j), setState("ready")),
      () => on && setState("failed"),
    );
    return () => {
      on = false;
    };
  }, []);
  return { jobs, state };
}

/** Where the visitor came from (`?from=linkedin`), kept while they look around, so the portal can show it. */
const visitSource = () => {
  const from = new URLSearchParams(window.location.search).get("from") ?? "";
  try {
    if (SOURCES.includes(from)) sessionStorage.setItem("nx-from", from);
    return sessionStorage.getItem("nx-from") ?? "site";
  } catch {
    return SOURCES.includes(from) ? from : "site";
  }
};
if (typeof window !== "undefined") visitSource();

export interface Application {
  slug?: string;
  name: string;
  email: string;
  phone: string;
  whatsapp: boolean;
  city: string;
  links: string[];
  cover: string;
  consent: boolean;
  website2: string;
  opened: number;
  cv: File;
}

const base64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("Your CV could not be read. Please choose it again."));
    reader.readAsDataURL(file);
  });

/** Sends an application to the portal. The message of an error is meant for the applicant. */
export async function sendApplication({ cv, ...rest }: Application) {
  const body = JSON.stringify({ action: "apply", from: visitSource(), ...rest, cv: { name: cv.name, data: await base64(cv) } });
  const answer = await fetch(FEED, { method: "POST", headers: { "content-type": "application/json" }, body }).catch(() => null);
  const data = (await answer?.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!answer?.ok || !data?.ok) throw new Error(data?.error ?? "This did not work. Check your internet connection and try again.");
}

const html = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Google for Jobs reads this from the page of one job. */
export const jobPosting = (job: LiveJob) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: job.title,
  identifier: { "@type": "PropertyValue", name: "NETREX INC", value: job.code },
  datePosted: job.postedAt,
  employmentType: job.type === "Internship" ? "INTERN" : job.type === "Contract" ? "CONTRACTOR" : "FULL_TIME",
  hiringOrganization: { "@type": "Organization", name: "NETREX INC", sameAs: "https://www.netrexinc.com" },
  ...(job.remote
    ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "Pakistan" } }
    : { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location.split(",")[0], addressCountry: "PK" } } }),
  ...(job.salaryMin || job.salaryMax
    ? { baseSalary: { "@type": "MonetaryAmount", currency: job.currency, value: { "@type": "QuantitativeValue", minValue: job.salaryMin ?? job.salaryMax, maxValue: job.salaryMax ?? job.salaryMin, unitText: "MONTH" } } }
    : {}),
  description: [
    `<p>${html(job.description || job.title)}</p>`,
    job.tasks.length ? `<p>What you will do</p><ul>${job.tasks.map((t) => `<li>${html(t)}</li>`).join("")}</ul>` : "",
    job.skills.length ? `<p>What you need</p><ul>${job.skills.map((t) => `<li>${html(t)}</li>`).join("")}</ul>` : "",
  ].join(""),
  directApply: true,
  url: `https://www.netrexinc.com/careers/${job.slug}`,
});
