import { ViewTransition } from 'react';
import { cn } from '@/lib/utils';

/**
 * Portrait on its light panel. The JPEG has the panel colour baked in, so it
 * shows on every browser; the transparent cut-out is the fallback.
 */
export function Portrait({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <ViewTransition name="portrait">
      <picture className={cn('bg-powder block w-full max-w-[17rem] overflow-hidden rounded-lg sm:max-w-sm md:max-w-none print:hidden', className)}>
        <source type="image/jpeg" srcSet="/assets/sheraz-zafar-640.jpg 640w, /assets/sheraz-zafar-1100.jpg 1100w" sizes="(max-width: 767px) 24rem, 46vw" />
        <img src="/assets/sheraz-cutout-1100.webp" srcSet="/assets/sheraz-cutout-640.webp 640w, /assets/sheraz-cutout-1100.webp 1100w" sizes="(max-width: 1024px) 90vw, 46vw" width="1100" height="1062" alt="Sheraz Zafar, senior full-stack and systems engineer" fetchPriority={priority ? 'high' : undefined} className="portrait block aspect-[11/12] h-auto w-full object-cover object-bottom" />
      </picture>
    </ViewTransition>
  );
}
