import { useState, useEffect, useRef } from 'react';

export function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const check = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 40 && rect.bottom > 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (check()) return;

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      );
      observer.observe(el);
    }

    const onScroll = () => {
      if (check()) {
        window.removeEventListener('scroll', onScroll);
        if (observer) observer.disconnect();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  return { ref, visible };
}
