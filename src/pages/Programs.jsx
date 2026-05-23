import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Plane, CheckCircle2 } from "lucide-react";
import { PROGRAMS } from "../data/programs";

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

const ProgramDetail = ({ program, isActive, onClick }) => {
  const Icon = program.icon;
  return (
    <motion.div
      layout
      onClick={onClick}
      className={`cursor-pointer rounded-2xl border transition-all duration-300 overflow-hidden ${
        isActive
          ? "border-primary-500/50 bg-surface-hover shadow-[0_0_32px_rgba(20,184,166,0.08)]"
          : "border-border bg-surface hover:border-primary-500/20"
      }`}
    >
      {/* Card header — always visible */}
      <div className="flex items-center justify-between gap-4 p-6">
        <div className="flex items-center gap-4">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-colors ${isActive ? "bg-primary-500/20 border-primary-500/40" : "bg-primary-500/10 border-primary-500/20"}`}>
            <Icon className="w-5 h-5 text-primary-400" />
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-primary-400/80 font-medium">{program.badge}</p>
            <h3 className={`text-base font-semibold transition-colors ${isActive ? "text-primary-400" : "text-foreground"}`}>
              {program.title}
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0 text-xs text-foreground/40">
          <span className="hidden sm:flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-primary-500/60" /> {program.duration}
          </span>
          <ArrowRight className={`w-4 h-4 transition-transform ${isActive ? "rotate-90 text-primary-400" : ""}`} />
        </div>
      </div>

      {/* Expanded detail */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="px-6 pb-6 border-t border-border/50 pt-5 flex flex-col gap-5"
        >
          <p className="text-foreground/60 text-sm leading-relaxed font-light">{program.description}</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: "Duration", value: program.duration },
              { label: "Flight Hours", value: program.hours },
              { label: "Certification", value: program.short },
            ].map((s) => (
              <div key={s.label} className="bg-background rounded-xl px-4 py-3 border border-border">
                <p className="text-[10px] text-foreground/40 uppercase tracking-wider">{s.label}</p>
                <p className="text-foreground text-sm font-medium mt-0.5">{s.value}</p>
              </div>
            ))}
          </div>

          <ul className="flex flex-col gap-2">
            {program.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-sm text-foreground/60">
                <CheckCircle2 className="w-4 h-4 text-primary-400 flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          <button className="group w-fit inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)]">
            Apply for This Program
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

const Programs = () => {
  const [activeId, setActiveId] = useState(PROGRAMS[0].id);

  return (
    <div className="min-h-screen bg-background">

      {/* ── Page hero ────────────────────────────────── */}
      <section className="relative pt-36 pb-20 px-6 md:px-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-primary-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible"
            className="flex flex-col items-center text-center gap-5 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">Training Programs</span>
              <span className="h-px w-8 bg-primary-500" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold text-foreground text-balance leading-tight">
              Choose Your{" "}
              <span className="text-gradient">Flight Path</span>
            </h1>
            <p className="text-foreground/55 text-base font-light leading-relaxed">
              From your first solo to an airline command — every program is designed
              with the precision and depth that elite aviation demands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Programs accordion ───────────────────────── */}
      <section className="pb-24 px-6 md:px-10">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          {PROGRAMS.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProgramDetail
                program={program}
                isActive={activeId === program.id}
                onClick={() => setActiveId(activeId === program.id ? null : program.id)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────── */}
      <section className="pb-28 px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center border border-border rounded-3xl p-10 bg-surface flex flex-col items-center gap-5"
        >
          <Plane className="w-10 h-10 text-primary-400" />
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Not sure which program is right for you?</h2>
          <p className="text-foreground/50 text-sm font-light max-w-md">
            Book a free 30-minute consultation with one of our senior instructors and we'll map your ideal training pathway.
          </p>
          <button className="px-8 py-3.5 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-all shadow-[0_0_24px_rgba(20,184,166,0.35)]">
            Book Free Consultation
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default Programs;
