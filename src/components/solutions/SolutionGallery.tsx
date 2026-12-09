import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Solution } from "@/data/solutions";

const AUTOPLAY_MS = 4500;

/**
 * Screenshot slider for a product: slides change on their own (pausing on hover, focus,
 * off screen and for reduced motion), with arrows, swipe, keyboard and a thumbnail strip.
 */
export function SolutionGallery({ solution, compact = false }: { solution: Solution; compact?: boolean }) {
  const slides = solution.slides;
  const [[active, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (index: number, d = index > active ? 1 : -1) => setState([(index + slides.length) % slides.length, d]),
    [active, slides.length],
  );
  const next = useCallback(() => go(active + 1, 1), [go, active]);
  const prev = useCallback(() => go(active - 1, -1), [go, active]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || reduce || slides.length < 2) return;
    const t = window.setTimeout(next, AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, visible, reduce, next, slides.length]);

  // Keep the active thumbnail in view.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[active] as HTMLElement | undefined;
    if (strip && thumb) strip.scrollTo({ left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const slide = slides[active];

  return (
    <div
      ref={rootRef}
      className="min-w-0 space-y-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={`${solution.name} screenshots`}
    >
      <div
        className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted shadow-lg"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
          touchX.current = null;
        }}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.img
            key={active}
            src={slide.image}
            alt={`${solution.name}: ${slide.title}. ${slide.caption}`}
            width={1600}
            height={1000}
            loading={active === 0 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            custom={dir}
            variants={{
              enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: `${d * 6}%`, scale: 1.02 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: `${d * -6}%`, scale: 0.98 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full select-none object-cover"
          />
        </AnimatePresence>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-md backdrop-blur transition-all hover:scale-105 hover:text-primary md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-md backdrop-blur transition-all hover:scale-105 hover:text-primary md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            {/* Autoplay progress */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-foreground/10">
              <motion.div
                key={`${active}-${paused || !visible || reduce ? "p" : "r"}`}
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                animate={{ width: paused || !visible || reduce ? "0%" : "100%" }}
                transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
              />
            </div>
          </>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {slide.title}: {slide.caption}
      </p>

      {slides.length > 1 && (
        <div
          ref={thumbsRef}
          className={`flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] ${compact ? "" : "md:gap-3"}`}
          role="tablist"
          aria-label={`${solution.name} screenshots`}
        >
          {slides.map((s, index) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-label={`Show ${s.title}`}
              title={s.title}
              onClick={() => go(index)}
              className={`relative shrink-0 overflow-hidden rounded-[10px] border-2 transition-all ${compact ? "w-20" : "w-24 md:w-28"} aspect-[16/10] ${
                active === index ? "border-primary opacity-100" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={s.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
