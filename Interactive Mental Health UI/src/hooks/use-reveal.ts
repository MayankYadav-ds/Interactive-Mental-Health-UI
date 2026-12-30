import { useEffect, useState } from "react";

export function useReveal() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    const current = document.querySelector("[data-reveal]");
    if (current) observer.observe(current);
    return () => observer.disconnect();
  }, []);
  return visible;
}
