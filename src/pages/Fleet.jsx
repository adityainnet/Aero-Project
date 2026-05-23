import { motion } from "framer-motion";
import FleetCard from "../components/ui/FleetCard";
import { FLEET } from "../data/fleet";
import { Shield, Gauge, GraduationCap } from "lucide-react";

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

const FLEET_FEATURES = [
  {
    icon: Gauge,
    title: "Glass Cockpit Standard",
    desc: "Every aircraft features Garmin G1000 or equivalent glass avionics — mirroring modern airline flightdecks.",
  },
  {
    icon: Shield,
    title: "Safety-First Maintenance",
    desc: "All aircraft are maintained to EASA Part-M standards with a dedicated in-house technical team.",
  },
  {
    icon: GraduationCap,
    title: "Progression-Mapped",
    desc: "Each aircraft in our fleet maps to a specific stage of training — ensuring a logical, structured progression.",
  },
];

const Fleet = () => {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Page hero ──────────────────────────── */}
      <section className="relative pt-36 pb-20 px-6 md:px-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-primary-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible"
            className="flex flex-col items-center text-center gap-5 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">Our Fleet</span>
              <span className="h-px w-8 bg-primary-500" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold text-foreground text-balance leading-tight">
              Train in Modern{" "}
              <span className="text-gradient">Aviation Hardware</span>
            </h1>
            <p className="text-foreground/55 text-base font-light leading-relaxed">
              Hover over any aircraft to see full specifications. Our fleet is
              maintained to EASA standards and updated regularly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Fleet features strip ───────────────── */}
      <section className="pb-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {FLEET_FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-start gap-4 p-6 rounded-2xl border border-border bg-surface"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="text-foreground text-sm font-semibold mb-1">{f.title}</h3>
                  <p className="text-foreground/50 text-xs leading-relaxed font-light">{f.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Fleet grid ────────────────────────── */}
      <section className="pb-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FLEET.map((aircraft, index) => (
            <div key={aircraft.id} className={index === 0 ? "lg:col-span-2" : ""}>
              <FleetCard aircraft={aircraft} index={index} />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Fleet;
