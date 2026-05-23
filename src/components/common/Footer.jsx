import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  PlaneTakeoff,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  ArrowRight,
} from "lucide-react";
import { BRAND, NAV_LINKS } from "../../constants";

const FOOTER_PROGRAMS = [
  { label: "Private Pilot License", href: "/programs" },
  { label: "Commercial Pilot License", href: "/programs" },
  { label: "Instrument Rating", href: "/programs" },
  { label: "Multi-Engine Rating", href: "/programs" },
  { label: "ATPL", href: "/programs" },
];

const SOCIALS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter,   href: "#", label: "Twitter"   },
  { icon: Linkedin,  href: "#", label: "LinkedIn"  },
  { icon: Youtube,   href: "#", label: "YouTube"   },
];

const CONTACT_INFO = [
  { icon: MapPin, text: "Dubai Aviation City, UAE" },
  { icon: Phone,  text: "+971 4 000 0000" },
  { icon: Mail,   text: "admissions@aerostratos.com" },
];

/**
 * Phase 8 — Premium Footer.
 * 4-column layout: Brand + Programs + Navigation + Contact
 */
const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-surface border-t border-border overflow-hidden">

      {/* Subtle top glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-primary-500/3 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">

        {/* ── Main footer grid ───────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 group w-fit">
              <span className="w-9 h-9 rounded-lg bg-primary-500/10 border border-primary-500/30 flex items-center justify-center group-hover:border-primary-500/60 transition-colors">
                <PlaneTakeoff className="w-4.5 h-4.5 text-primary-400" />
              </span>
              <span className="text-[1.05rem] font-semibold tracking-wide text-foreground">
                {BRAND.name}
              </span>
            </Link>

            <p className="text-foreground/45 text-sm leading-relaxed font-light max-w-xs">
              World-class aviation training built for the next generation of elite
              pilots and aviation professionals.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground/40 hover:text-primary-400 hover:border-primary-500/40 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Programs */}
          <div className="flex flex-col gap-5">
            <h4 className="text-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              Programs
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_PROGRAMS.map((p) => (
                <li key={p.label}>
                  <Link
                    to={p.href}
                    className="group flex items-center gap-2 text-foreground/45 text-sm hover:text-primary-400 transition-colors font-light"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary-400" />
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Navigation */}
          <div className="flex flex-col gap-5">
            <h4 className="text-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="group flex items-center gap-2 text-foreground/45 text-sm hover:text-primary-400 transition-colors font-light"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="text-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              {CONTACT_INFO.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-primary-400 flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/45 text-sm font-light leading-relaxed">
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Newsletter CTA */}
            <div className="mt-2 flex items-center gap-2 border border-border rounded-full overflow-hidden pl-4 pr-1 py-1 bg-background/50 focus-within:border-primary-500/50 transition-colors">
              <input
                type="email"
                placeholder="Your email"
                className="bg-transparent text-sm text-foreground/70 placeholder:text-foreground/25 outline-none flex-1 min-w-0"
              />
              <button className="flex-shrink-0 px-4 py-2 rounded-full bg-primary-500 text-white text-xs font-medium hover:bg-primary-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* ── Bottom bar ─────────────────────────── */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-foreground/30 text-xs font-light">
            © {year} {BRAND.name} Aviation Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <Link
                key={item}
                to="#"
                className="text-foreground/30 text-xs hover:text-foreground/60 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
