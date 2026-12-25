import { useEffect, useRef } from 'react';

// Marks each [data-reveal] element inside the ref'd container with data-shown the first time
// it scrolls into view. The animation itself lives in styles.css.
export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.shown = '';
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );
    ref.current.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return ref;
}
