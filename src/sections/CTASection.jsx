import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, PhoneCall } from "lucide-react";

/**
 * Phase 8 — CTA Section.
 * Full-width cinematic banner with a strong call-to-action
 * and a subtle aviation image background.
 */
const CTASection = () => {
  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden bg-background">

      {/* Background image with heavy overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?q=80&w=2070&auto=format&fit=crop"
          alt="Aviation CTA background"
          className="w-full h-full object-cover object-center opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
      </div>

      {/* Top decorative line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-8">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">
                Begin Your Journey
              </span>
              <span className="h-px w-8 bg-primary-500" />
            </div>

            <h2 className="text-4xl md:text-6xl font-semibold text-foreground leading-tight">
              Your Career in the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Skies Starts Today
              </span>
            </h2>

            <p className="text-foreground/55 text-base md:text-lg font-light leading-relaxed max-w-xl">
              Applications are open for the next intake. Seats are limited — join
              an elite cohort of future airline captains and aviation professionals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              to="/apply"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-primary-500 text-white text-sm font-medium tracking-wide hover:bg-primary-600 transition-all shadow-[0_0_28px_rgba(20,184,166,0.4)] hover:shadow-[0_0_40px_rgba(20,184,166,0.55)]"
            >
              Apply Now — Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-foreground/20 text-foreground/70 text-sm font-medium tracking-wide hover:border-primary-500/50 hover:text-foreground transition-all backdrop-blur-sm"
            >
              <PhoneCall className="w-4 h-4 text-primary-400" />
              Talk to an Advisor
            </Link>
          </motion.div>

          {/* Urgency note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-foreground/30 text-xs tracking-wide"
          >
            Next intake: September 2025 · Limited to 24 students per cohort
          </motion.p>

        </div>
      </div>
    </section>
  );
};

export default CTASection;
