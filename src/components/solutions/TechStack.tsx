import {
  siAndroid,
  siApple,
  siClaude,
  siElectron,
  siExpo,
  siGooglegemini,
  siMeta,
  siNextdotjs,
  siPostgresql,
  siPwa,
  siReact,
  siSupabase,
  siTailwindcss,
  siTrello,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
  siWhatsapp,
} from "simple-icons";
import type { TechKey } from "@/data/solutions";

type Icon = { path: string; hex: string };

/** Logo and display name for every technology a product can list. Brand colours come from Simple Icons. */
export const TECH: Record<TechKey, { label: string; icon: Icon; dark?: boolean }> = {
  expo: { label: "Expo", icon: siExpo, dark: true },
  "react-native": { label: "React Native", icon: siReact },
  react: { label: "React", icon: siReact },
  typescript: { label: "TypeScript", icon: siTypescript },
  nextjs: { label: "Next.js", icon: siNextdotjs, dark: true },
  supabase: { label: "Supabase", icon: siSupabase },
  postgresql: { label: "PostgreSQL", icon: siPostgresql },
  claude: { label: "Claude AI", icon: siClaude },
  gemini: { label: "Google Gemini", icon: siGooglegemini },
  whatsapp: { label: "WhatsApp API", icon: siWhatsapp },
  meta: { label: "Meta Cloud API", icon: siMeta },
  vercel: { label: "Vercel", icon: siVercel, dark: true },
  vitest: { label: "Vitest", icon: siVitest },
  android: { label: "Android", icon: siAndroid },
  apple: { label: "iOS", icon: siApple, dark: true },
  pwa: { label: "PWA", icon: siPwa },
  vite: { label: "Vite", icon: siVite },
  tailwind: { label: "Tailwind CSS", icon: siTailwindcss },
  electron: { label: "Electron", icon: siElectron },
  trello: { label: "Trello API", icon: siTrello },
};

function Logo({ icon, dark, className }: { icon: Icon; dark?: boolean; className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className ?? "h-5 w-5"} ${dark ? "fill-foreground" : ""}`}
      style={dark ? undefined : { fill: `#${icon.hex}` }}
    >
      <path d={icon.path} />
    </svg>
  );
}

/** Row of technology logos with names. `compact` shows logo chips only, with names as tooltips. */
export function TechStack({ tech, compact = false, className = "" }: { tech: TechKey[]; compact?: boolean; className?: string }) {
  if (!tech.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Technologies used">
      {tech.map((key) => {
        const t = TECH[key];
        return compact ? (
          <li
            key={key}
            title={t.label}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <Logo icon={t.icon} dark={t.dark} />
            <span className="sr-only">{t.label}</span>
          </li>
        ) : (
          <li key={key} className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm font-medium shadow-sm">
            <Logo icon={t.icon} dark={t.dark} className="h-4 w-4" />
            {t.label}
          </li>
        );
      })}
    </ul>
  );
}
