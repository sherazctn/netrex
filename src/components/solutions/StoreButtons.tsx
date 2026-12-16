import { siAppstore, siGoogleplay } from "simple-icons";
import type { Solution } from "@/data/solutions";

function StoreIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 fill-current">
      <path d={path} />
    </svg>
  );
}

const base =
  "flex h-12 min-w-[150px] items-center gap-2.5 rounded-[12px] border px-3.5 text-left transition-all";

/** Google Play and App Store buttons for a product; an App Store entry without a link shows as "Coming soon". */
export function StoreButtons({ solution, className = "" }: { solution: Solution; className?: string }) {
  const d = solution.downloads;
  if (!d) return null;
  return (
    <div className={`flex flex-wrap items-start gap-3 ${className}`}>
      {d.android && (
        <a
          href={d.android}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get ${solution.name} on Google Play`}
          className={`${base} border-foreground bg-foreground text-background hover:-translate-y-0.5 hover:shadow-lg`}
        >
          <StoreIcon path={siGoogleplay.path} />
          <span className="leading-none">
            <span className="block text-[10px] font-medium uppercase tracking-wide opacity-80">Get it on</span>
            <span className="mt-0.5 block text-[17px] font-semibold">Google Play</span>
          </span>
        </a>
      )}
      {d.ios &&
        (d.ios.url ? (
          <a
            href={d.ios.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Download ${solution.name} on the App Store`}
            className={`${base} border-foreground bg-foreground text-background hover:-translate-y-0.5 hover:shadow-lg`}
          >
            <StoreIcon path={siAppstore.path} />
            <span className="leading-none">
              <span className="block text-[10px] font-medium uppercase tracking-wide opacity-80">Download on the</span>
              <span className="mt-0.5 block text-[17px] font-semibold">App Store</span>
            </span>
          </a>
        ) : (
          <div className="flex flex-col items-center">
            <span
              aria-disabled="true"
              title="iOS app coming soon"
              className={`${base} cursor-default border-border bg-secondary text-muted-foreground`}
            >
              <StoreIcon path={siAppstore.path} />
              <span className="leading-none">
                <span className="block text-[10px] font-medium uppercase tracking-wide opacity-80">Download on the</span>
                <span className="mt-0.5 block text-[17px] font-semibold">App Store</span>
              </span>
            </span>
            <span className="mt-1 text-[10px] font-medium text-muted-foreground">Coming soon</span>
          </div>
        ))}
    </div>
  );
}
