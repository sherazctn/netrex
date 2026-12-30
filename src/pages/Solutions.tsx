import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MonitorPlay, Sparkles } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { SEO } from "@/components/SEO";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { SolutionGallery } from "@/components/solutions/SolutionGallery";
import { TechStack } from "@/components/solutions/TechStack";
import { StoreButtons } from "@/components/solutions/StoreButtons";
import { DesktopButtons } from "@/components/solutions/DesktopDownloads";
import { solutions } from "@/data/solutions";

const Solutions = () => (
  <div className="min-h-screen bg-background">
    <SEO title="Software Products & Solutions | NETREX Inc" description="Software products built by NETREX: Mera Khaata udhaar and shop POS app, NETREX WhatsApp AI chatbot platform, and NETREX Management System for attendance, projects and payroll." canonical="https://www.netrexinc.com/solutions"
      schema={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "NETREX business software solutions",
        itemListElement: solutions.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          description: s.shortDescription,
          url: `https://www.netrexinc.com/solutions/${s.slug}`,
        })),
      }}
    />
    <Header />
    <main>
      <PageHero badge="NETREX Products" title="Solutions Built for" highlight="Real Operations" description="Apps and platforms we build, run and keep improving: from a bilingual ledger and shop POS to an AI assistant that sells on WhatsApp." />
      <section className="section-padding">
        <div className="container-wide space-y-12">
          {solutions.map((solution, index) => (
            <motion.article
              key={solution.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`grid items-start gap-8 border-b border-border pb-14 last:border-0 lg:gap-12 ${index % 2 ? "lg:grid-cols-[0.88fr_1.12fr]" : "lg:grid-cols-[1.12fr_0.88fr]"}`}
            >
              {/* Screenshots on the left for 1st, 3rd, 5th... products and on the right for 2nd, 4th...; always on top on phones. */}
              <div className={`min-w-0 ${index % 2 ? "lg:order-2" : ""}`}><SolutionGallery solution={solution} compact /></div>
              <div className={`min-w-0 lg:pt-2 ${index % 2 ? "lg:order-1" : ""}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{solution.category}</span>
                  {solution.preview && <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">Screenshots coming soon</span>}
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
                  <Link to={`/solutions/${solution.slug}`} className="transition-colors hover:text-primary">{solution.name}</Link>
                  {solution.subtitle && <span className="ml-3 align-middle text-xl font-semibold text-primary/80" lang="ur">{solution.subtitle}</span>}
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{solution.shortDescription}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {solution.platforms.map((platform) => (
                    <span key={platform} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{platform}</span>
                  ))}
                  {solution.badges.map((badge) => (
                    <span key={badge} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold">{badge}</span>
                  ))}
                </div>
                <ul className="mt-6 space-y-2.5">
                  {solution.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-foreground/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                {solution.tech.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Built with</p>
                    <TechStack tech={solution.tech} compact />
                  </div>
                )}
                {solution.downloads && (
                  <div className="mt-6">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Download the app</p>
                    <StoreButtons solution={solution} />
                  </div>
                )}
                {solution.desktop && (
                  <div className="mt-6">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Download the desktop app</p>
                    <DesktopButtons solution={solution} />
                    <p className="mt-2.5 text-sm text-muted-foreground">
                      For employees with a NETREX account. <Link to={`/solutions/${solution.slug}#download`} className="font-medium text-primary underline-offset-4 hover:underline">How to install</Link>
                    </p>
                  </div>
                )}
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild><Link to={`/contact?solution=${solution.slug}`}>Get the Solution <ArrowRight /></Link></Button>
                  <Button asChild variant="outline"><Link to={`/contact?demo=${solution.slug}`}><MonitorPlay /> Request Demo</Link></Button>
                  <Button asChild variant="ghost"><Link to={`/solutions/${solution.slug}`}>Read More <Sparkles /></Link></Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Solutions;
