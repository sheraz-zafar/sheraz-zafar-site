'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Blocks below the first screen rise into place once, as they are reached.
// The HTML is always complete and visible: hiding only happens here, in the
// browser, so search engines, AI readers and no-JS visitors lose nothing.
const targets = '[data-reveal], [data-reveal-items] > *, .split > *';

export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>(targets)].filter((el) => el.getBoundingClientRect().top > innerHeight);
    const show = (el: HTMLElement, order = 0) => {
      el.style.transitionDelay = `${Math.min(order, 5) * 70}ms`;
      el.classList.add('reveal-in');
    };
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, order) => {
        show(entry.target as HTMLElement, order);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '100000px 0px -8% 0px' });
    waiting.forEach((el) => { el.classList.add('reveal'); observer.observe(el); });

    const showAll = () => waiting.forEach((el) => show(el));
    addEventListener('beforeprint', showAll);
    return () => {
      removeEventListener('beforeprint', showAll);
      observer.disconnect();
      waiting.forEach((el) => { el.classList.remove('reveal', 'reveal-in'); el.style.transitionDelay = ''; });
    };
  }, [pathname]);
  return null;
}
