import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, FileText, Loader2, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { sendApplication } from "@/lib/liveJobs";

const CV_TYPES = /\.(pdf|docx|jpe?g|png)$/i;
const MAX = 5 * 1024 * 1024;
type Errors = Partial<Record<"name" | "email" | "phone" | "cv" | "link1" | "consent" | "all", string>>;

const Field = ({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium mb-1.5">
      {label} {hint && <span className="font-normal text-muted-foreground">({hint})</span>}
    </label>
    {children}
    {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-destructive">{error}</p>}
  </div>
);

/** The application itself. It goes straight to Careers in the NETREX portal, together with the CV. */
export function ApplyForm({ slug, title, portfolio = false }: { slug?: string; title?: string; portfolio?: boolean }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", whatsapp: true, city: "", link1: "", link2: "", cover: "", consent: false, website2: "" });
  const [cv, setCv] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [done, setDone] = useState("");
  const opened = useRef(Date.now());
  const form = useRef<HTMLFormElement>(null);

  const set = (key: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setF((old) => ({ ...old, [key]: value }));
    setErrors((old) => ({ ...old, [key]: undefined, all: undefined }));
  };

  const take = (file?: File | null) => {
    if (!file) return;
    const problem = !CV_TYPES.test(file.name) ? "Use a PDF, Word (.docx), JPG or PNG file." : file.size > MAX ? "This file is bigger than 5 MB." : undefined;
    setErrors((old) => ({ ...old, cv: problem }));
    if (!problem) setCv(file);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const bad: Errors = {};
    if (!cv) bad.cv = "Add your CV.";
    if (f.name.trim().length < 3) bad.name = "Write your full name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(f.email.trim())) bad.email = "This email address is not complete.";
    if (f.phone.replace(/\D/g, "").length < 10) bad.phone = "Write your number like 0300 1234567.";
    if (portfolio && !f.link1.trim()) bad.link1 = "Add a link to your work: Google Drive, YouTube, Instagram or Behance.";
    if (!f.consent) bad.consent = "We need your yes to look at your application.";
    setErrors(bad);
    if (Object.keys(bad).length || !cv) {
      setTimeout(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(), 30);
      return;
    }
    setBusy(true);
    try {
      await sendApplication({
        slug, cv, opened: opened.current, name: f.name.trim(), email: f.email.trim(), phone: f.phone, whatsapp: f.whatsapp, city: f.city.trim(),
        links: [f.link1, f.link2].map((l) => l.trim()).filter(Boolean), cover: f.cover, consent: true, website2: f.website2,
      });
      setDone(f.name.trim().split(" ")[0]);
    } catch (x) {
      setErrors({ all: x instanceof Error ? x.message : "This did not work. Check your internet connection and try again." });
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div role="status" className="p-6 md:p-8 rounded-3xl bg-card border border-border">
        <CheckCircle2 className="h-10 w-10 text-primary mb-4" />
        <h2 className="font-display text-2xl font-bold mb-2">Thank you, {done}</h2>
        <p className="text-muted-foreground">Your application has arrived. A person from our team will read it. We write to you by email or WhatsApp if we would like to meet you.</p>
      </div>
    );
  }

  const field = (key: "name" | "email" | "phone" | "link1") => ({
    id: `apply-${key}`, value: f[key], onChange: set(key), "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `apply-${key}-error` : undefined,
  });

  return (
    <form ref={form} onSubmit={submit} noValidate className="p-6 md:p-8 rounded-3xl bg-card border border-border space-y-5">
      <h2 className="font-display text-2xl font-bold">{title ? `Apply as ${title}` : "Send us your CV"}</h2>
      <div>
        <label
          onDragOver={(e: DragEvent) => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={(e: DragEvent) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }}
          className={cn(
            "flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed p-5 transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
            errors.cv ? "border-destructive" : over ? "border-primary bg-primary/5" : "border-foreground/25 hover:border-primary/60",
          )}
        >
          <input type="file" className="sr-only" aria-label="Your CV" aria-invalid={!!errors.cv} aria-describedby={errors.cv ? "apply-cv-error" : undefined} accept=".pdf,.docx,.jpg,.jpeg,.png" onChange={(e) => take(e.target.files?.[0])} />
          {cv ? <FileText className="h-7 w-7 flex-shrink-0 text-primary" /> : <UploadCloud className="h-7 w-7 flex-shrink-0 text-muted-foreground" />}
          <span className="min-w-0">
            <span className="block break-words font-semibold">{cv ? cv.name : "Add your CV"}</span>
            <span className="block text-sm text-muted-foreground">{cv ? "Choose another file" : "PDF, Word or picture, up to 5 MB"}</span>
          </span>
        </label>
        {errors.cv && <p id="apply-cv-error" role="alert" className="mt-1.5 text-sm text-destructive">{errors.cv}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="apply-name" label="Full name" error={errors.name}><Input {...field("name")} autoComplete="name" /></Field>
        <Field id="apply-email" label="Email" error={errors.email}><Input {...field("email")} type="email" autoComplete="email" /></Field>
        <div>
          <Field id="apply-phone" label="Phone" error={errors.phone}><Input {...field("phone")} type="tel" autoComplete="tel" placeholder="0300 1234567" /></Field>
          <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" className="h-4 w-4 accent-primary" checked={f.whatsapp} onChange={set("whatsapp")} />
            This number is on WhatsApp
          </label>
        </div>
        <Field id="apply-city" label="City"><Input id="apply-city" value={f.city} onChange={set("city")} autoComplete="address-level2" /></Field>
        <Field id="apply-link1" label={portfolio ? "Your portfolio" : "Portfolio or website"} hint={portfolio ? "required" : "if you have one"} error={errors.link1}><Input {...field("link1")} inputMode="url" placeholder={portfolio ? "Drive, YouTube, Instagram, Behance" : "behance.net/you"} /></Field>
        <Field id="apply-link2" label="LinkedIn or GitHub" hint="if you have one"><Input id="apply-link2" value={f.link2} onChange={set("link2")} inputMode="url" placeholder="linkedin.com/in/you" /></Field>
      </div>
      <Field id="apply-cover" label="Why this job?" hint="a few sentences are enough"><Textarea id="apply-cover" rows={4} maxLength={3000} value={f.cover} onChange={set("cover")} /></Field>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={f.website2} onChange={set("website2")} /></label>
      </div>
      <div>
        <label className="flex cursor-pointer gap-3 text-sm">
          <input type="checkbox" className="mt-0.5 h-4 w-4 flex-shrink-0 accent-primary" checked={f.consent} onChange={set("consent")} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "apply-consent-error" : undefined} />
          <span>NETREX may store my details and CV for hiring. An AI prepares a summary of it, and a person decides. I can ask to have everything deleted at any time.</span>
        </label>
        {errors.consent && <p id="apply-consent-error" role="alert" className="mt-1.5 text-sm text-destructive">{errors.consent}</p>}
      </div>
      {errors.all && <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{errors.all}</p>}
      <Button type="submit" variant="hero" size="lg" disabled={busy} className="w-full sm:w-auto">
        {busy && <Loader2 className="h-5 w-5 animate-spin" />}
        {busy ? "Sending" : "Send application"}
      </Button>
    </form>
  );
}
