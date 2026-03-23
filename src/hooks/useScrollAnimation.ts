import { useEffect, useRef, useState } from 'react';

/**
 * Triggers as soon as ANY pixel of the element enters the viewport.
 * Also checks immediately on mount in case the element is already visible.
 * The `threshold` param is kept for API compatibility but not used internally.
 */
export function useScrollAnimation(_threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Immediate check — if the element is already (partially) in the viewport,
    // mark it visible right away without waiting for the observer.
    const rect = el.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      setVisible(true);
      return;
    }

    // Otherwise, observe with threshold=0 so we trigger on the very first pixel.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}
