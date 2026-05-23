import { motion } from "framer-motion";
import {
  Target, Eye, Users, Award,
  PlaneTakeoff, Globe, ShieldCheck, BookOpen,
} from "lucide-react";

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

const VALUES = [
  { icon: Target,     title: "Precision",    desc: "Every lesson, every manoeuvre, every debrief is designed to build flawless technique." },
  { icon: ShieldCheck,title: "Safety",       desc: "A safety-first culture is embedded in every aspect of our training operations." },
  { icon: BookOpen,   title: "Excellence",   desc: "We set standards above regulatory minimums because our graduates deserve the best." },
  { icon: Globe,      title: "Global Reach", desc: "Our graduates fly for carriers across 28 countries, on every continent." },
];

const MILESTONES = [
  { year: "2010", event: "Academy founded with 2 aircraft and 1 certified instructor." },
  { year: "2013", event: "Received ICAO-compliant ATO certification." },
  { year: "2016", event: "Expanded fleet to 8 aircraft. First ATPL cohort graduated." },
  { year: "2019", event: "Opened full-motion simulator centre. IATA registered." },
  { year: "2022", event: "500th graduate certified. ISO 9001:2015 accredited." },
  { year: "2025", event: "New Diamond DA42 fleet additions. International campus expansion." },
];

const LEADERSHIP = [
  {
    name: "Capt. David Al-Farsi",
    role: "Chief Flight Instructor",
    initials: "DA",
    bio: "28,000+ flight hours across commercial jets and training aircraft. Former senior captain at Emirates.",
  },
  {
    name: "Dr. Layla Nour",
    role: "Head of Ground School",
    initials: "LN",
    bio: "PhD in Aeronautical Science. Author of 3 ICAO-accredited training manuals. 15 years in aviation education.",
  },
  {
    name: "Mark Hendricks",
    role: "Director of Operations",
    initials: "MH",
    bio: "Formerly with IATA. Specialist in SMS, regulatory compliance and ATO management across 3 continents.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Page hero ──────────────────────────────── */}
      <section className="relative pt-36 pb-24 px-6 md:px-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-primary-500/5 blur-[140px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">About Us</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground text-balance leading-tight">
              Built by Pilots.{" "}
              <span className="text-gradient">For Pilots.</span>
            </h1>
            <p className="text-foreground/60 text-base font-light leading-relaxed">
              Aerostratos was founded in 2010 by a team of airline captains who believed the world deserved
              a better aviation academy — one that combined military-grade discipline with modern SaaS-level
              efficiency and a genuine passion for developing elite aviation professionals.
            </p>
            <p className="text-foreground/60 text-base font-light leading-relaxed">
              Today, our graduates fly for major carriers across the globe, and our academy continues to set
              the benchmark for what world-class pilot training looks like.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-border"
          >
            <img
              src="https://images.unsplash.com/photo-1483450388369-9ed95738483c?q=80&w=1200&auto=format&fit=crop"
              alt="Aerostratos Academy"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* ── Mission & Vision ───────────────────────── */}
      <section className="pb-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            { icon: Target, label: "Our Mission", text: "To produce the most rigorously trained, professionally prepared, and globally competitive pilots in the world — through uncompromising standards, elite instruction, and a culture of continuous improvement." },
            { icon: Eye,    label: "Our Vision",  text: "To be the defining aviation academy of the 21st century — the institution where every ambitious pilot, safety officer, and aviation professional chooses to begin their journey." },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 rounded-2xl border border-border bg-surface flex flex-col gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary-400" />
                </div>
                <h3 className="text-foreground text-xl font-semibold">{item.label}</h3>
                <p className="text-foreground/55 text-sm leading-relaxed font-light">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Core values ────────────────────────────── */}
      <section className="pb-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">Core Values</span>
              <span className="h-px w-8 bg-primary-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">What Drives Everything We Do</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 rounded-2xl border border-border bg-surface hover:border-primary-500/30 transition-colors flex flex-col gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary-400" />
                  </div>
                  <h3 className="text-foreground text-base font-semibold">{v.title}</h3>
                  <p className="text-foreground/50 text-xs leading-relaxed font-light">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Timeline ───────────────────────────────── */}
      <section className="pb-20 px-6 md:px-10">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">Our Journey</span>
              <span className="h-px w-8 bg-primary-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Milestones</h2>
          </motion.div>

          <div className="relative flex flex-col gap-0">
            <div className="absolute left-[68px] top-4 bottom-4 w-px bg-border" />
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-start gap-6 pb-8 last:pb-0"
              >
                <span className="w-[68px] text-right text-primary-400 text-sm font-semibold flex-shrink-0 pt-0.5">{m.year}</span>
                <div className="relative z-10 w-2.5 h-2.5 rounded-full bg-primary-500 border-2 border-background flex-shrink-0 mt-1.5" />
                <p className="text-foreground/60 text-sm font-light leading-relaxed">{m.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership ─────────────────────────────── */}
      <section className="pb-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">Leadership</span>
              <span className="h-px w-8 bg-primary-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">The Team Behind the Academy</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LEADERSHIP.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl border border-border bg-surface flex flex-col gap-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-500/15 border border-primary-500/30 flex items-center justify-center">
                  <span className="text-primary-400 text-lg font-semibold">{l.initials}</span>
                </div>
                <div>
                  <h3 className="text-foreground font-semibold text-base">{l.name}</h3>
                  <p className="text-primary-400 text-xs font-medium mt-0.5">{l.role}</p>
                </div>
                <p className="text-foreground/50 text-sm leading-relaxed font-light">{l.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
