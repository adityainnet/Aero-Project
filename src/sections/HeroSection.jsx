import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.25 } },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
};

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"
          alt="Aviation background"
          className="w-full h-full object-cover object-center scale-[1.03]"
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-transparent" />
      </div>

      {/* Film grain */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "128px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pt-28 pb-20 md:pt-36 md:pb-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl lg:max-w-3xl flex flex-col gap-5 md:gap-6"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary-500 flex-shrink-0" />
            <span className="text-primary-400 text-xs tracking-[0.22em] uppercase font-medium">
              World-Class Aviation Training
            </span>
          </motion.div>

          {/* Headline — balanced, never oversized on mobile */}
          <motion.h1
            variants={fadeUp}
            className="text-[clamp(2.2rem,5vw,4.8rem)] font-semibold leading-[1.1] text-foreground text-balance"
          >
            Fly Higher.{" "}
            <span className="text-gradient">
              Command the Skies.
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeUp}
            className="text-foreground/60 text-[clamp(0.95rem,1.4vw,1.15rem)] leading-relaxed font-light max-w-xl"
          >
            Join an elite academy where precision meets passion. Industry-certified
            instructors, a modern fleet, and airline-standard training built to
            launch your aviation career.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
          >
            <Link
              to="/programs"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-primary-500 text-white text-sm font-medium tracking-wide hover:bg-primary-600 transition-all shadow-[0_0_24px_rgba(20,184,166,0.35)] hover:shadow-[0_0_36px_rgba(20,184,166,0.5)]"
            >
              Explore Programs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <button className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-foreground/20 text-foreground/80 text-sm font-medium tracking-wide hover:border-primary-500/60 hover:text-foreground transition-all backdrop-blur-sm">
              <PlayCircle className="w-5 h-5 text-primary-400 group-hover:scale-110 transition-transform flex-shrink-0" />
              Watch Showreel
            </button>
          </motion.div>

          {/* Trust stats */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-0 pt-4 border-t border-foreground/10 w-fit divide-x divide-foreground/10"
          >
            {[
              { value: "500+", label: "Graduates" },
              { value: "12+",  label: "Aircraft"  },
              { value: "95%",  label: "Placement" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center px-5 first:pl-0 last:pr-0">
                <span className="text-lg md:text-xl font-semibold text-foreground">{stat.value}</span>
                <span className="text-[10px] text-foreground/40 tracking-widest uppercase mt-0.5">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-foreground/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-foreground/10 overflow-hidden rounded-full">
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
            className="w-full h-1/2 bg-primary-500 rounded-full"
          />
        </div>
      </motion.div>

    </section>
  );
};

export default HeroSection;
