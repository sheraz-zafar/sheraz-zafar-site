import { cn } from '@/lib/utils';

/** Cut-out portrait standing in a light panel, so the navy jacket stays visible on navy. */
export function Portrait({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn('bg-powder w-full max-w-md overflow-hidden rounded-lg pt-10 md:max-w-none print:hidden', className)}>
      <img src="/assets/sheraz-cutout-1100.webp" srcSet="/assets/sheraz-cutout-640.webp 640w, /assets/sheraz-cutout-1100.webp 1100w" sizes="(max-width: 1024px) 90vw, 46vw" width="1100" height="1062" alt="Sheraz Zafar, senior full-stack and systems engineer" fetchPriority={priority ? 'high' : undefined} className="-mb-0.5 w-full origin-bottom scale-[1.06]" />
    </div>
  );
}
