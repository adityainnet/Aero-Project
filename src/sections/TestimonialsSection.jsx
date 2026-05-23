import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/testimonials";

/* ── Star rating component ──────────────────────── */
const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < rating
            ? "text-primary-400 fill-primary-400"
            : "text-foreground/20"
        }`}
      />
    ))}
  </div>
);

/* ── Avatar initials badge ──────────────────────── */
const Avatar = ({ initials }) => (
  <div className="w-11 h-11 rounded-full bg-primary-500/15 border border-primary-500/30 flex items-center justify-center flex-shrink-0">
    <span className="text-primary-400 text-sm font-semibold tracking-wide">
      {initials}
    </span>
  </div>
);

/**
 * Phase 7 — Testimonials Section.
 *
 * Layout:
 *  - Featured large testimonial (left) + 2 mini cards (right) on desktop
 *  - Prev / Next controls to cycle through all testimonials
 *  - Pure Framer Motion — no carousel library needed
 */
const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  const active = TESTIMONIALS[activeIndex];
  const sideCards = [
    TESTIMONIALS[(activeIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(activeIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <section className="relative w-full py-24 md:py-32 bg-surface overflow-hidden">

      {/* Decorative top line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full bg-primary-500/4 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">

        {/* ── Section header ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">
                Student Stories
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold text-foreground leading-tight">
              Voices from the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Flight Deck
              </span>
            </h2>
          </div>

          {/* Prev / Next controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-border hover:border-primary-500/50 flex items-center justify-center text-foreground/60 hover:text-primary-400 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-foreground/30 text-xs tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(TESTIMONIALS.length).padStart(2, "0")}
            </span>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-border hover:border-primary-500/50 flex items-center justify-center text-foreground/60 hover:text-primary-400 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* ── Main layout: featured + side cards ──── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Featured testimonial */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-2 flex flex-col justify-between gap-8 p-8 rounded-2xl border border-primary-500/20 bg-background relative overflow-hidden"
            >
              {/* Quote icon watermark */}
              <Quote className="absolute top-6 right-6 w-14 h-14 text-primary-500/8" />

              <div className="flex flex-col gap-6">
                <StarRating rating={active.rating} />
                <blockquote className="text-foreground/80 text-lg md:text-xl font-light leading-relaxed">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar initials={active.avatar} />
                  <div>
                    <p className="text-foreground text-sm font-semibold">{active.name}</p>
                    <p className="text-foreground/50 text-xs mt-0.5">{active.role}</p>
                  </div>
                </div>
                <span className="text-[10px] tracking-[0.18em] uppercase text-primary-400 border border-primary-500/20 rounded-full px-3 py-1 bg-primary-500/5">
                  {active.program}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Side mini cards */}
          <div className="flex flex-col gap-5">
            {sideCards.map((t, i) => (
              <motion.button
                key={t.id}
                onClick={() =>
                  setActiveIndex(TESTIMONIALS.findIndex((x) => x.id === t.id))
                }
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-4 p-6 rounded-2xl border border-border bg-surface hover:border-primary-500/30 hover:bg-surface-hover transition-all text-left"
              >
                <StarRating rating={t.rating} />
                <p className="text-foreground/60 text-sm leading-relaxed line-clamp-3 font-light">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-1 border-t border-border">
                  <Avatar initials={t.avatar} />
                  <div>
                    <p className="text-foreground text-xs font-semibold">{t.name}</p>
                    <p className="text-foreground/40 text-[11px] mt-0.5">{t.role}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

        </div>

        {/* ── Dot indicators ───────────────────────── */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-6 h-1.5 bg-primary-500"
                  : "w-1.5 h-1.5 bg-border hover:bg-primary-500/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
