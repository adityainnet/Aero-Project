import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, PlaneTakeoff } from "lucide-react";
import { cn } from "../utils/cn";
import { NAV_LINKS } from "../constants";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-black/80 backdrop-blur-md border-gray py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-lg bg-green/10 flex items-center justify-center border border-green/20 group-hover:border-green/50 transition-colors">
            <PlaneTakeoff className="text-green w-5 h-5" />
          </div>
          <span className="text-xl tracking-wide text-white" style={{ fontFamily: 'neu' }}>
            Aero<span className="text-green" style={{ fontFamily: 'neu' }}>stratos</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm text-white/80 hover:text-green transition-colors tracking-wide"
              style={{ fontFamily: 'hell' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            to="/apply"
            className="px-6 py-2.5 rounded-full bg-green text-white text-sm hover:bg-green/80 transition-colors shadow-[0_0_20px_rgba(0,150,96,0.3)] hover:shadow-[0_0_30px_rgba(0,150,96,0.5)]"
            style={{ fontFamily: 'neu' }}
          >
            Apply Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-gray shadow-2xl py-6 px-6 flex flex-col gap-4 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-lg text-white/90 hover:text-green transition-colors py-2 border-b border-gray/50 last:border-0"
                style={{ fontFamily: 'hell' }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/apply"
              className="mt-4 w-full text-center py-3 rounded-xl bg-green text-white shadow-[0_0_20px_rgba(0,150,96,0.3)]"
              style={{ fontFamily: 'neu' }}
            >
              Start Application
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
