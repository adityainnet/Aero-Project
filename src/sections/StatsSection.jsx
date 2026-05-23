import { motion } from "framer-motion";
import {
  Users,
  Award,
  PlaneTakeoff,
  Globe,
  Clock,
  TrendingUp,
} from "lucide-react";
import useCounter from "../hooks/useCounter";

/* ── Stats data ─────────────────────────────────── */
const STATS = [
  {
    id: "graduates",
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Licensed Graduates",
    description: "Trained and certified since 2010",
  },
  {
    id: "placement",
    icon: TrendingUp,
    value: 95,
    suffix: "%",
    label: "Airline Placement Rate",
    description: "Graduates hired by major carriers",
  },
  {
    id: "aircraft",
    icon: PlaneTakeoff,
    value: 12,
    suffix: "+",
    label: "Aircraft in Fleet",
    description: "Modern glass-cockpit trainers",
  },
  {
    id: "hours",
    icon: Clock,
    value: 40000,
    suffix: "+",
    label: "Flight Hours Logged",
    description: "Combined fleet training hours",
  },
  {
    id: "countries",
    icon: Globe,
    value: 28,
    suffix: "",
    label: "Countries Represented",
    description: "International student community",
  },
  {
    id: "awards",
    icon: Award,
    value: 14,
    suffix: "",
    label: "Industry Awards",
    description: "Excellence in aviation training",
  },
];

/* ── Individual stat counter item ───────────────── */
const StatItem = ({ stat, index }) => {
  const Icon = stat.icon;
  const { ref, count } = useCounter(stat.value, 2200);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.07,
      }}
      className="group flex flex-col gap-4 p-6 rounded-2xl border border-border bg-surface hover:bg-surface-hover hover:border-primary-500/30 transition-all duration-300"
    >
      {/* Icon */}
      <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center group-hover:border-primary-500/50 transition-colors">
        <Icon className="w-5 h-5 text-primary-400" />
      </div>

      {/* Counter */}
      <div className="flex items-end gap-1">
        <span className="text-4xl md:text-5xl font-semibold text-foreground tabular-nums leading-none">
          {count.toLocaleString()}
        </span>
        <span className="text-2xl font-semibold text-primary-400 leading-none mb-1">
          {stat.suffix}
        </span>
      </div>

      {/* Label + description */}
      <div>
        <p className="text-foreground text-sm font-medium">{stat.label}</p>
        <p className="text-foreground/40 text-xs mt-1 leading-relaxed">
          {stat.description}
        </p>
      </div>
    </motion.div>
  );
};

/**
 * Phase 6 — Statistics & Achievements Section.
 *
 * Layout:
 *  - Full-width dark panel with a subtle teal gradient strip
 *  - 3×2 responsive grid of animated stat counters
 *  - Custom useCounter hook — no extra package needed
 */
const StatsSection = () => {
  return (
    <section className="relative w-full py-24 md:py-32 bg-background overflow-hidden">

      {/* Decorative gradient strip */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-primary-500/4 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">

        {/* ── Section header ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary-500" />
            <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">
              By The Numbers
            </span>
            <span className="h-px w-8 bg-primary-500" />
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold text-foreground leading-tight">
            Proven Excellence,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              Measurable Results
            </span>
          </h2>
          <p className="text-foreground/50 text-base font-light mt-4 leading-relaxed">
            Our track record speaks clearly. Every number here represents a pilot,
            a flight hour, and a career launched from our academy.
          </p>
        </motion.div>

        {/* ── Stats grid ───────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STATS.map((stat, index) => (
            <StatItem key={stat.id} stat={stat} index={index} />
          ))}
        </div>

        {/* ── Bottom trust bar ─────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-center"
        >
          {[
            "ICAO Certified Academy",
            "IATA Registered Training Centre",
            "ISO 9001:2015 Quality Standard",
          ].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-foreground/40 text-xs tracking-wide">
              <span className="w-1 h-1 rounded-full bg-primary-500 flex-shrink-0" />
              {badge}
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default StatsSection;
