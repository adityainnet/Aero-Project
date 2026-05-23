import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/**
 * Custom hook that animates a number from 0 → target
 * when the referenced element scrolls into view.
 *
 * @param {number} target   - The final value to count to
 * @param {number} duration - Animation duration in ms (default 2000)
 */
const useCounter = (target, duration = 2000) => {
  const ref        = useRef(null);
  const isInView   = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const startValue = 0;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * (target - startValue) + startValue));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [isInView, target, duration]);

  return { ref, count };
};

export default useCounter;
