import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PlaneTakeoff, ArrowLeft } from "lucide-react";

/**
 * 404 — Not Found page.
 * Consistent with the site's cinematic dark design language.
 */
const NotFound = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6 max-w-lg"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
          <PlaneTakeoff className="w-8 h-8 text-primary-400" />
        </div>

        <div>
          <p className="text-primary-400 text-sm tracking-[0.25em] uppercase font-medium mb-3">
            404 — Off Course
          </p>
          <h1 className="text-5xl md:text-7xl font-semibold text-foreground mb-4">
            Lost in the Clouds
          </h1>
          <p className="text-foreground/50 text-base font-light leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back on the flight path.
          </p>
        </div>

        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary-500 text-white text-sm font-medium tracking-wide hover:bg-primary-600 transition-all shadow-[0_0_24px_rgba(20,184,166,0.35)]"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Return to Home
        </Link>
      </motion.div>
    </section>
  );
};

export default NotFound;
