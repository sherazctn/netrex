import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { SEO } from "@/components/SEO";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { SolutionGallery } from "@/components/solutions/SolutionGallery";
import { TechStack, TECH } from "@/components/solutions/TechStack";
import { StoreButtons } from "@/components/solutions/StoreButtons";
import { DesktopButtons, DesktopSection } from "@/components/solutions/DesktopDownloads";
import { findSolutionByAlias, getSolution } from "@/data/solutions";
import NotFound from "@/pages/NotFound";

const SolutionDetail = () => {
  const { slug } = useParams();
  const solution = getSolution(slug);
  if (!solution) {
    const moved = findSolutionByAlias(slug);
    return moved ? <Navigate to={`/solutions/${moved.slug}`} replace /> : <NotFound />;
  }
  const url = `https://www.netrexinc.com/solutions/${solution.slug}`;

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={solution.seoTitle}
        description={solution.seoDescription}
        canonical={url}
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: solution.name,
              applicationCategory: solution.slug === "mera-khaata" ? "FinanceApplication" : "BusinessApplication",
              applicationSubCategory: solution.category,
              operatingSystem: solution.platforms.join(", "),
              description: solution.description,
              ...(solution.preview ? {} : { screenshot: solution.slides.map((sl) => `https://www.netrexinc.com${sl.image}`) }),
              ...(solution.downloads?.android ? { downloadUrl: solution.downloads.android, installUrl: solution.downloads.android } : {}),
              ...(solution.desktop ? { downloadUrl: [solution.desktop.windows, solution.desktop.macSilicon, solution.desktop.macIntel], softwareVersion: solution.desktop.version } : {}),
              ...(solution.tech.length ? { softwareRequirements: solution.tech.map((t) => TECH[t].label).join(", ") } : {}),
              featureList: solution.capabilities.join(", "),
              url,
              publisher: { "@type": "Organization", name: "NETREX Inc", url: "https://www.netrexinc.com" },
            },
            {
              "@type": "FAQPage",
              mainEntity: solution.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.netrexinc.com/" },
                { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.netrexinc.com/solutions" },
                { "@type": "ListItem", position: 3, name: solution.name, item: url },
              ],
            },
          ],
        }}
      />
      <Header />
      <main>
        <PageHero badge={solution.category} title={solution.name} highlight="Solution" description={solution.shortDescription}>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild><Link to={`/contact?solution=${solution.slug}`}>Get the Solution <ArrowRight /></Link></Button>
            <Button asChild variant="outline"><Link to={`/contact?demo=${solution.slug}`}>Request a Demo</Link></Button>
          </div>
        </PageHero>
        <section className="section-padding">
          <div className="container-wide grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <SolutionGallery solution={solution} />
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Product overview</span>
              <h2 className="mt-3 font-display text-3xl font-bold">
                {solution.name}
                {solution.subtitle && <span className="ml-3 align-middle text-xl font-semibold text-primary/80" lang="ur">{solution.subtitle}</span>}
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{solution.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {solution.platforms.map((platform) => (
                  <span key={platform} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{platform}</span>
                ))}
                {solution.badges.map((badge) => (
                  <span key={badge} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold">{badge}</span>
                ))}
              </div>
              <StoreButtons solution={solution} className="mt-6" />
              <DesktopButtons solution={solution} className="mt-6" />
              <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {solution.capabilities.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 rounded-xl border border-border bg-card p-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <DesktopSection solution={solution} />
        {solution.featureGroups && (
          <section className="border-t border-border py-16">
            <div className="container-wide">
              <h2 className="font-display text-2xl font-bold md:text-3xl">What {solution.name} does</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {solution.featureGroups.map((group) => (
                  <div key={group.title} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-display text-lg font-bold">{group.title}</h3>
                    <ul className="mt-4 space-y-2.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="border-y border-border bg-secondary/40 py-16">
          <div className="container-wide grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold">Designed for</h2>
              <ul className="mt-5 space-y-3">{solution.idealFor.map((item) => <li key={item} className="flex gap-3 text-muted-foreground"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{item}</li>)}</ul>
            </div>
            {solution.tech.length > 0 ? (
              <div className="rounded-2xl border border-border bg-card p-7">
                <h2 className="font-display text-2xl font-bold">Built with</h2>
                <p className="mt-2 text-sm text-muted-foreground">Designed, built and maintained in-house by the NETREX engineering team.</p>
                <TechStack tech={solution.tech} className="mt-5" />
                <Button asChild className="mt-6"><Link to={`/contact?demo=${solution.slug}`}>Book a Demo <ArrowRight /></Link></Button>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-7"><h2 className="font-display text-2xl font-bold">Full product documentation is coming</h2><p className="mt-3 text-muted-foreground">Detailed workflows, integrations, implementation options and product screenshots will be added as the solution documentation is finalized.</p><Button asChild className="mt-6"><Link to={`/contact?demo=${solution.slug}`}>Discuss Your Requirements <ArrowRight /></Link></Button></div>
            )}
          </div>
        </section>
        <section className="section-padding">
          <div className="container-tight">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{solution.name}: frequently asked questions</h2>
            <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
              {solution.faqs.map((f) => (
                <div key={f.q} className="p-5">
                  <h3 className="font-semibold">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default SolutionDetail;
