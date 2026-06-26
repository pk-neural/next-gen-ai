/**
 * useBreakpoint — Reactive hook that returns current Tailwind breakpoint.
 * Breakpoints: sm(640) md(768) lg(1024) xl(1280) 2xl(1536)
 */
import { useState, useEffect, useCallback } from 'react';

const BREAKPOINTS = {
  sm:  640,
  md:  768,
  lg:  1024,
  xl:  1280,
  '2xl': 1536,
};

/** Returns true if window width >= the given px threshold */
const matchBreakpoint = (px) =>
  typeof window !== 'undefined' && window.innerWidth >= px;

export function useBreakpoint() {
  const getActive = useCallback(() => {
    if (matchBreakpoint(BREAKPOINTS['2xl'])) return '2xl';
    if (matchBreakpoint(BREAKPOINTS.xl))    return 'xl';
    if (matchBreakpoint(BREAKPOINTS.lg))    return 'lg';
    if (matchBreakpoint(BREAKPOINTS.md))    return 'md';
    if (matchBreakpoint(BREAKPOINTS.sm))    return 'sm';
    return 'xs';
  }, []);

  const [breakpoint, setBreakpoint] = useState(getActive);

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      const next = getActive();
      setBreakpoint((prev) => (prev !== next ? next : prev));
    });
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, [getActive]);

  return {
    breakpoint,
    isMobile:  ['xs', 'sm'].includes(breakpoint),
    isTablet:  breakpoint === 'md',
    isDesktop: ['lg', 'xl', '2xl'].includes(breakpoint),
    gte: (bp) => matchBreakpoint(BREAKPOINTS[bp] ?? 0),
  };
}
