import { motion } from "framer-motion";
import { ArrowRight, Clock, Plane } from "lucide-react";
import { cn } from "../../utils/cn";

const cardVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Reusable program card.
 * Accepts a single `program` object from src/data/programs.js
 */
const ProgramCard = ({ program }) => {
  const Icon = program.icon;

  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        "group relative flex flex-col gap-5 rounded-2xl p-6 border border-border",
        "bg-surface hover:bg-surface-hover",
        "hover:border-primary-500/40",
        "transition-all duration-300",
        "shadow-[0_0_0_0_rgba(20,184,166,0)] hover:shadow-[0_0_32px_rgba(20,184,166,0.08)]"
      )}
    >
      {/* Badge + Icon row */}
      <div className="flex items-start justify-between">
        <div className="w-11 h-11 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center group-hover:border-primary-500/50 transition-colors">
          <Icon className="w-5 h-5 text-primary-400" />
        </div>
        <span className="text-[10px] tracking-[0.18em] uppercase text-primary-400/80 border border-primary-500/20 rounded-full px-2.5 py-1 bg-primary-500/5">
          {program.badge}
        </span>
      </div>

      {/* Title */}
      <div>
        <span className="text-foreground/30 text-xs font-mono tracking-widest uppercase">
          {program.short}
        </span>
        <h3 className="text-foreground text-lg font-semibold mt-0.5 leading-snug group-hover:text-primary-400 transition-colors">
          {program.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-foreground/50 text-sm leading-relaxed font-light flex-1">
        {program.description}
      </p>

      {/* Meta row */}
      <div className="flex items-center gap-4 text-xs text-foreground/40">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-primary-500/60" />
          {program.duration}
        </span>
        <span className="flex items-center gap-1.5">
          <Plane className="w-3.5 h-3.5 text-primary-500/60" />
          {program.hours}
        </span>
      </div>

      {/* Highlights */}
      <ul className="flex flex-col gap-1.5 border-t border-border pt-4">
        {program.highlights.map((h) => (
          <li
            key={h}
            className="flex items-center gap-2 text-xs text-foreground/50"
          >
            <span className="w-1 h-1 rounded-full bg-primary-500 flex-shrink-0" />
            {h}
          </li>
        ))}
      </ul>

      {/* CTA link */}
      <button className="mt-1 flex items-center gap-1.5 text-primary-400 text-xs font-medium tracking-wide group/btn w-fit">
        Learn More
        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );
};

export default ProgramCard;
