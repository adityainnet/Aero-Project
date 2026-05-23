import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gauge, Navigation, MoveUp, Users } from "lucide-react";
import { cn } from "../../utils/cn";

const specIcons = {
  range:   Navigation,
  cruise:  Gauge,
  ceiling: MoveUp,
  seats:   Users,
};

const specLabels = {
  range:   "Range",
  cruise:  "Cruise",
  ceiling: "Ceiling",
  seats:   "Seats",
};

/**
 * Reusable fleet aircraft card.
 * Shows image, specs on hover, and program tags.
 */
const FleetCard = ({ aircraft, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.08,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden border border-border cursor-pointer"
      style={{ aspectRatio: "4/3" }}
    >
      {/* ── Aircraft image ──────────────────────── */}
      <img
        src={aircraft.image}
        alt={aircraft.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />

      {/* Base gradient always visible */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

      {/* ── Static bottom info ──────────────────── */}
      <div className="absolute bottom-0 inset-x-0 p-5 z-10">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-primary-400 font-medium">
              {aircraft.category}
            </span>
            <h3 className="text-foreground font-semibold text-lg leading-snug mt-0.5">
              {aircraft.name}
            </h3>
            <p className="text-foreground/50 text-xs mt-0.5">{aircraft.role}</p>
          </div>

          {/* Tags */}
          <div className="hidden sm:flex flex-col gap-1 items-end">
            {aircraft.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[9px] tracking-widest uppercase bg-primary-500/10 text-primary-400 border border-primary-500/20 rounded-full px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Hover overlay with specs ────────────── */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 z-20 bg-background/90 backdrop-blur-sm flex flex-col justify-center p-6"
          >
            <p className="text-foreground/60 text-sm leading-relaxed font-light mb-5">
              {aircraft.description}
            </p>

            {/* Specs grid */}
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(aircraft.specs).map(([key, val]) => {
                const Icon = specIcons[key];
                return (
                  <div
                    key={key}
                    className="flex items-center gap-2.5 bg-surface rounded-xl px-3 py-2.5 border border-border"
                  >
                    <Icon className="w-4 h-4 text-primary-400 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-foreground/40 uppercase tracking-wider">
                        {specLabels[key]}
                      </p>
                      <p className="text-foreground text-sm font-medium">{val}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FleetCard;
