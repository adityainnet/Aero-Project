import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import NavLinks from "./NavLinks";

const menuVariants = {
  hidden: { opacity: 0, x: "100%" },
  visible: {
    opacity: 1,
    x: "0%",
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    x: "100%",
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
};

const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit:    { opacity: 0, transition: { duration: 0.25 } },
};

/**
 * Full-height mobile slide-in menu.
 * Triggered by the hamburger button inside Navbar.jsx.
 */
const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* Slide-in panel */}
          <motion.div
            key="panel"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 z-50 h-full w-[300px] bg-surface border-l border-border flex flex-col px-8 py-10 shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="self-end text-foreground/60 hover:text-foreground transition-colors mb-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Nav links stacked vertically */}
            <NavLinks
              onLinkClick={onClose}
              className="flex-col items-start gap-6 text-base"
            />

            {/* CTA */}
            <div className="mt-auto">
              <Link
                to="/apply"
                onClick={onClose}
                className="block w-full text-center py-3 rounded-full bg-primary-500 text-white text-sm tracking-wide hover:bg-primary-600 transition-colors"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
