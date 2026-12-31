import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Banknote, Briefcase, CalendarDays, CheckCircle2, Clock, MapPin, Users } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { SEO } from "@/components/SEO";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { ApplyForm } from "@/components/careers/ApplyForm";
import { jobPosting, useLiveJobs } from "@/lib/liveJobs";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const List = ({ title, items }: { title: string; items: string[] }) =>
  items.length ? (
    <section>
      <h2 className="font-display text-2xl font-bold mb-4">{title}</h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-foreground/90">
            <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  ) : null;

/** One open job, with everything a candidate needs before applying. */
const CareerJob = () => {
  const { slug = "" } = useParams();
  const { jobs, state } = useLiveJobs();
  const job = jobs.find((j) => j.slug === slug);

  if (slug === "open") {
    return (
      <div className="min-h-screen bg-background">
        <SEO title="Send Your CV | Careers at NETREX Inc" description="No fitting job on the list? Send NETREX your CV and we contact you when a fitting job opens." canonical="https://www.netrexinc.com/careers/open" />
        <Header />
        <main>
          <PageHero badge="Careers" title="Send Us Your CV" description="No fitting job on the list? Tell us about you, and we contact you when a fitting job opens." />
          <section className="section-padding">
            <div className="container-wide">
              <div className="max-w-2xl mx-auto"><ApplyForm /></div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <SEO title="Job at NETREX Inc" description="Open jobs at NETREX Inc." canonical={`https://www.netrexinc.com/careers/${slug}`} noindex />
        <Header />
        <main>
          <PageHero
            badge="Careers"
            title={state === "loading" ? "Loading this job" : state === "failed" ? "This job could not be loaded" : "This job is closed"}
            description={state === "loading" ? "One moment." : state === "failed" ? "Check your internet connection and reload the page." : "It is filled or no longer open. Have a look at the open jobs."}
          >
            {state !== "loading" && (
              <Link to="/careers">
                <Button variant="hero">See open jobs <ArrowRight className="h-4 w-4" /></Button>
              </Link>
            )}
          </PageHero>
        </main>
        <Footer />
      </div>
    );
  }

  const facts = [
    { icon: MapPin, label: "Place", value: job.place },
    { icon: Clock, label: "Type", value: job.type },
    { icon: Banknote, label: "Salary", value: job.salary },
    { icon: Users, label: "Experience", value: job.experience },
    { icon: Briefcase, label: "Department", value: job.department },
    { icon: CalendarDays, label: "Posted", value: formatDate(job.postedAt) },
  ].filter((f) => f.value);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${job.title} in ${job.remote ? "Remote" : job.location.split(",")[0]} | Jobs at NETREX Inc`}
        description={`${job.title} at NETREX Inc, ${job.place}. ${job.salary ? job.salary + ". " : ""}${job.description}`.slice(0, 158)}
        canonical={`https://www.netrexinc.com/careers/${job.slug}`}
        schema={jobPosting(job)}
      />
      <Header />
      <main>
        <PageHero badge="We are hiring" title={job.title} description={job.place}>
          <a href="#apply">
            <Button variant="hero" size="lg">Apply Now <ArrowRight className="h-5 w-5" /></Button>
          </a>
        </PageHero>
        <section className="section-padding">
          <div className="container-wide grid lg:grid-cols-[1fr_340px] gap-10 lg:gap-16 items-start">
            <div className="space-y-10 max-w-2xl">
              {job.description && <p className="text-lg leading-relaxed whitespace-pre-line">{job.description}</p>}
              <List title="What you will do" items={job.tasks} />
              <List title="What you need" items={job.skills} />
              <List title="Good to have" items={job.nice} />
              <div id="apply" className="scroll-mt-28">
                <ApplyForm key={job.slug} slug={job.slug} title={job.title} portfolio={job.portfolio} />
              </div>
              <Link to="/careers" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                <ArrowLeft className="h-4 w-4" /> All open jobs
              </Link>
            </div>
            <aside className="p-6 rounded-3xl bg-card border border-border lg:sticky lg:top-28">
              <dl className="space-y-4">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-3">
                    <Icon className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                    <div>
                      <dt className="text-xs text-muted-foreground">{label}</dt>
                      <dd className="font-medium">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <a href="#apply" className="block mt-6">
                <Button variant="hero" className="w-full">Apply Now <ArrowRight className="h-4 w-4" /></Button>
              </a>
              <p className="text-xs text-muted-foreground mt-3 text-center">Takes about two minutes. Have your CV ready.</p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default CareerJob;
