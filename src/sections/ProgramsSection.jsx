import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProgramCard from "../components/ui/ProgramCard";
import { PROGRAMS } from "../data/programs";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

/**
 * Phase 4 — Aviation Programs Section.
 * Renders a responsive grid of ProgramCard components
 * driven entirely by src/data/programs.js
 */
const ProgramsSection = () => {
  return (
    <section className="relative w-full py-24 md:py-32 bg-background overflow-hidden">

      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-primary-500/5 blur-[120px] pointer-events-none" />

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
                Training Programs
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold text-foreground leading-tight">
              Choose Your <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Flight Path
              </span>
            </h2>
            <p className="text-foreground/50 text-base font-light mt-4 max-w-xl leading-relaxed">
              From your very first flight to an airline career — our programs are
              designed to match every stage of your journey with precision and depth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <Link
              to="/programs"
              className="group inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary-400 transition-colors border border-border hover:border-primary-500/40 px-5 py-2.5 rounded-full"
            >
              View All Programs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* ── Programs grid ────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ProgramsSection;
