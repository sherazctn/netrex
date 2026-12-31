import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { SEO } from "@/components/SEO";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Briefcase, MapPin, Clock, ArrowRight, CalendarDays, Users, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { closedJobs } from "@/data/careersData";
import { jobPosting, useLiveJobs, type LiveJob } from "@/lib/liveJobs";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function JobRow({ job, index }: { job: LiveJob; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index, 8) * 0.04 }}
      className="p-5 md:p-6 rounded-2xl bg-card border border-accent/40 hover:border-accent hover:shadow-lg transition-all group"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h3 className="font-display text-lg font-bold group-hover:text-primary transition-colors">
              <Link to={`/careers/${job.slug}`}>{job.title}</Link>
            </h3>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              Hiring now
            </span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.place}</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{job.type}</span>
            <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{job.department}</span>
            <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{job.experience}</span>
            {job.salary && <span className="flex items-center gap-1"><Banknote className="h-3.5 w-3.5" />{job.salary}</span>}
            <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" />Posted {formatDate(job.postedAt)}</span>
          </div>
        </div>
        <Link to={`/careers/${job.slug}`} className="flex-shrink-0">
          <Button variant="hero" size="sm" className="group/btn">
            See job and apply <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

const ALL = "All";
const FIRST = 12;
const departments = [ALL, ...new Set(closedJobs.map((job) => job.department))];

/** Earlier positions, for information only: no apply button. */
function ClosedPositions() {
  const [department, setDepartment] = useState(ALL);
  const [all, setAll] = useState(false);
  const list = closedJobs.filter((job) => department === ALL || job.department === department);
  const shown = all ? list : list.slice(0, FIRST);
  return (
    <section className="section-padding pt-0">
      <div className="container-wide">
        <h2 className="font-display text-2xl md:text-3xl font-bold">Closed Positions</h2>
        <p className="text-muted-foreground text-sm mt-1 mb-6">These positions do not take applications any more.</p>
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Department">
          {departments.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={department === option}
              onClick={() => setDepartment(option)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                department === option ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground/80 border-border hover:border-primary/40 hover:text-primary"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <ul className="grid md:grid-cols-2 gap-4">
          {shown.map((job) => (
            <li key={job.title} className="p-5 rounded-2xl bg-card border border-border">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-display text-lg font-bold">{job.title}</h3>
                <span className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold bg-muted text-muted-foreground">Closed</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{job.department}</span>
                <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{job.experience}</span>
              </div>
            </li>
          ))}
        </ul>
        {list.length > FIRST && (
          <div className="mt-6 text-center">
            <Button variant="outline" onClick={() => setAll(!all)}>{all ? "Show fewer" : `Show all ${list.length} closed positions`}</Button>
          </div>
        )}
      </div>
    </section>
  );
}

/** Open jobs come from the NETREX portal, with a form. Below them the earlier, closed positions. */
const Careers = () => {
  const { jobs, state } = useLiveJobs();

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Careers at NETREX | Open Jobs in Tech & Design"
        description="See the jobs that are open at NETREX in Lahore right now and apply online with your CV."
        canonical="https://www.netrexinc.com/careers"
        schema={{ "@context": "https://schema.org", "@graph": jobs.map((job) => jobPosting(job) as object) }}
      />
      <Header />
      <main>
        <PageHero
          badge="Careers"
          title="Build Your Career With"
          highlight="NETREX"
          description="See the jobs that are open right now and apply online with your CV."
        />

        <section className="section-padding">
          <div className="container-wide">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Open Positions</h2>
            {jobs.length ? (
              <div className="space-y-4">
                {jobs.map((job, i) => (
                  <JobRow key={job.id} job={job} index={i} />
                ))}
              </div>
            ) : (
              <p role="status" className="p-6 rounded-2xl bg-card border border-border text-muted-foreground">
                {state === "loading"
                  ? "Loading the open jobs..."
                  : state === "failed"
                    ? "The open jobs could not be loaded. Please refresh the page."
                    : "There is no open job right now. You can still send us your CV below."}
              </p>
            )}
          </div>
        </section>

        <ClosedPositions />

        {/* CTA */}
        <section className="section-padding bg-primary">
          <div className="container-wide text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Do not see your role?
            </h2>
            <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Send us your CV anyway, so we can contact you when a fitting job opens.
            </p>
            <Link to="/careers/open">
              <Button variant="outline" size="lg" className="bg-background text-primary border-background">
                Send Your Application <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Careers;
