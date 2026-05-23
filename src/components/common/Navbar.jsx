import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, PlaneTakeoff } from "lucide-react";
import { cn } from "../../utils/cn";
import { BRAND } from "../../constants";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

/**
 * Primary site navigation.
 * - Transparent at top of page
 * - Glassmorphism blur + border when scrolled
 * - Smooth Framer Motion entrance
 */
const Navbar = () => {
  const [isScrolled,    setIsScrolled]    = useState(false);
  const [isMobileOpen,  setIsMobileOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-30 transition-all duration-300",
          isScrolled
            ? "py-3 bg-background/80 backdrop-blur-xl border-b border-border shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            : "py-5 bg-transparent border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">

          {/* ── Logo ───────────────────────────────────── */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none"
          >
            <span className="w-9 h-9 rounded-lg bg-primary-500/10 border border-primary-500/30 flex items-center justify-center group-hover:border-primary-500/60 transition-colors">
              <PlaneTakeoff className="w-4.5 h-4.5 text-primary-400" />
            </span>
            <span className="text-[1.1rem] tracking-wide font-semibold text-foreground">
              {BRAND.name}
            </span>
          </Link>

          {/* ── Desktop Nav ────────────────────────────── */}
          <nav className="hidden md:flex items-center gap-10">
            <NavLinks />
          </nav>

          {/* ── Desktop CTA ────────────────────────────── */}
          <div className="hidden md:block">
            <Link
              to="/apply"
              className={cn(
                "px-5 py-2 rounded-full text-sm tracking-wide transition-all duration-200",
                "bg-primary-500 text-white hover:bg-primary-600",
                "shadow-[0_0_16px_rgba(20,184,166,0.3)] hover:shadow-[0_0_24px_rgba(20,184,166,0.45)]"
              )}
            >
              Apply Now
            </Link>
          </div>

          {/* ── Mobile Hamburger ───────────────────────── */}
          <button
            aria-label="Open menu"
            onClick={() => setIsMobileOpen(true)}
            className="md:hidden text-foreground/70 hover:text-foreground transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

        </div>
      </motion.header>

      {/* Mobile slide-in panel */}
      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
    </>
  );
};

export default Navbar;
