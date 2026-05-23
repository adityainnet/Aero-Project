import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import FleetCard from "../components/ui/FleetCard";
import { FLEET } from "../data/fleet";

/**
 * Phase 5 — Fleet Showcase Section.
 *
 * Layout:
 *  - Asymmetric 2-column CSS grid so cards feel dynamic, not rigid.
 *  - First card spans 2 rows on desktop for a "hero aircraft" treatment.
 *  - All cards use FleetCard with hover spec overlay.
 */
const FleetSection = () => {
  return (
    <section className="relative w-full py-24 md:py-32 bg-surface overflow-hidden">

      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-primary-500/4 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">

        {/* ── Section header ───────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">
                Our Fleet
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold text-foreground leading-tight">
              Train in Modern <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Aviation Hardware
              </span>
            </h2>
            <p className="text-foreground/50 text-base font-light mt-4 max-w-xl leading-relaxed">
              Our fleet blends classic trainers with state-of-the-art glass-cockpit
              aircraft and full-motion simulators — giving you exposure to real-world
              airline environments from day one.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <Link
              to="/fleet"
              className="group inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary-400 transition-colors border border-border hover:border-primary-500/40 px-5 py-2.5 rounded-full"
            >
              View Full Fleet
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* ── Asymmetric fleet grid ─────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FLEET.map((aircraft, index) => (
            <div
              key={aircraft.id}
              className={
                // First card spans 2 columns on large screens for hero treatment
                index === 0 ? "lg:col-span-2" : ""
              }
            >
              <FleetCard aircraft={aircraft} index={index} />
            </div>
          ))}
        </div>

        {/* ── Bottom stat strip ────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border"
        >
          {[
            { value: "12+",   label: "Aircraft in Fleet" },
            { value: "3",     label: "Full Motion Simulators" },
            { value: "G1000", label: "Glass Cockpit Standard" },
            { value: "24/7",  label: "Simulator Availability" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center py-7 px-4 bg-surface text-center"
            >
              <span className="text-2xl font-semibold text-primary-400">{item.value}</span>
              <span className="text-foreground/40 text-xs mt-1 tracking-wide uppercase">{item.label}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default FleetSection;
