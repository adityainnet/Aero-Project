import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind classes cleanly.
 * This ensures no styling conflicts when building reusable components.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
