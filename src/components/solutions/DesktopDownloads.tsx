import { Laptop, Monitor } from "lucide-react";
import type { Solution } from "@/data/solutions";

const base =
  "flex h-12 min-w-[150px] items-center gap-2.5 rounded-[12px] border border-foreground bg-foreground px-3.5 text-left text-background transition-all hover:-translate-y-0.5 hover:shadow-lg";

/** Download buttons for a product's Windows and Mac apps. */
export function DesktopButtons({ solution, className = "" }: { solution: Solution; className?: string }) {
  const d = solution.desktop;
  if (!d) return null;
  const files = [
    { href: d.windows, icon: Monitor, top: "Download for", name: "Windows" },
    { href: d.macSilicon, icon: Laptop, top: "Mac with M1 or newer", name: "macOS" },
    { href: d.macIntel, icon: Laptop, top: "Mac with Intel", name: "macOS" },
  ];
  return (
    <div className={`flex flex-wrap items-start gap-3 ${className}`}>
      {files.map(({ href, icon: Icon, top, name }) => (
        <a key={href} href={href} download aria-label={`Download ${solution.name} for ${name === "Windows" ? "Windows" : `${top}`}`} className={base}>
          <Icon aria-hidden="true" className="h-6 w-6 shrink-0" />
          <span className="leading-none">
            <span className="block text-[11px] font-medium opacity-80">{top}</span>
            <span className="mt-0.5 block text-[17px] font-semibold">{name}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

/** The download section on the product page: buttons, who it is for and how to install. */
export function DesktopSection({ solution }: { solution: Solution }) {
  const d = solution.desktop;
  if (!d) return null;
  return (
    <section id="download" className="scroll-mt-28 border-t border-border py-16">
      <div className="container-wide">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Download the desktop app</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{d.about}</p>
        <DesktopButtons solution={solution} className="mt-6" />
        <p className="mt-3 text-sm text-muted-foreground">Version {d.version}, for {d.needs}. Not sure which Mac you have? Open the Apple menu and choose About This Mac: the chip is M1 or newer, or Intel.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {d.install.map((os) => (
            <div key={os.name} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold">{os.name}</h3>
              <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm text-muted-foreground marker:font-semibold marker:text-foreground">
                {os.steps.map((step) => <li key={step} className="pl-1">{step}</li>)}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
