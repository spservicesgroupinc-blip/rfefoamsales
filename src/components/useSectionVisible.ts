import { useEffect, useState } from 'react';

export function useSectionVisible(selector: string) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const shown = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) shown.add(entry.target);
        else shown.delete(entry.target);
      }
      setVisible(shown.size > 0);
    });
    document.querySelectorAll(selector).forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [selector]);
  return visible;
}
