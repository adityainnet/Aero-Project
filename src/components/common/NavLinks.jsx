import { NavLink } from "react-router-dom";
import { cn } from "../../utils/cn";
import { NAV_LINKS } from "../../constants";

/**
 * Desktop nav links with active state and hover animations.
 * Kept separate so MobileMenu can reuse the same list.
 */
const NavLinks = ({ onLinkClick, className = "" }) => {
  return (
    <ul className={cn("flex items-center gap-8", className)}>
      {NAV_LINKS.map((link) => (
        <li key={link.href}>
          <NavLink
            to={link.href}
            onClick={onLinkClick}
            className={({ isActive }) =>
              cn(
                "relative text-sm tracking-wide transition-colors duration-200",
                "after:absolute after:bottom-[-4px] after:left-0 after:h-[1px] after:w-0",
                "after:bg-primary-500 after:transition-all after:duration-300",
                "hover:text-foreground hover:after:w-full",
                isActive
                  ? "text-foreground after:w-full"
                  : "text-foreground/60"
              )
            }
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default NavLinks;
