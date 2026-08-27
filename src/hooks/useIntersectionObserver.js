import { useEffect, useRef, useState, useCallback } from 'react';

export function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef(null);

  const { threshold = 0.1, rootMargin = '0px 0px -10% 0px', triggerOnce = true } = options;

  const setRef = useCallback((node) => {
    elementRef.current = node;
  }, []);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsIntersecting(true);
      setHasIntersected(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          setHasIntersected(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsIntersecting(false);
        }
      },
      { threshold, rootMargin }
    );

    // Check if already intersecting (e.g., element in viewport on load)
    const rect = element.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
    
    const rootMarginValues = rootMargin.split(' ').map(v => parseInt(v, 10));
    const topMargin = rootMarginValues[0] || 0;
    const rightMargin = rootMarginValues[1] || 0;
    const bottomMargin = rootMarginValues[2] || 0;
    const leftMargin = rootMarginValues[3] || 0;

    const isInitiallyIntersecting = 
      rect.bottom >= -topMargin &&
      rect.top <= viewportHeight - bottomMargin &&
      rect.right >= -leftMargin &&
      rect.left <= viewportWidth - rightMargin;

    if (isInitiallyIntersecting) {
      setIsIntersecting(true);
      setHasIntersected(true);
      if (triggerOnce) {
        // Don't need to observe if already intersecting and triggerOnce
        return;
      }
    }

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return { ref: setRef, isIntersecting, hasIntersected };
}