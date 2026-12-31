export type JobStatus = "open" | "hired" | "expired";

/** The basics of a job. The jobs themselves come from the NETREX portal, see lib/liveJobs. */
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
