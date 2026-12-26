export const tones = {
  sun: 'bg-sun text-ink', cobalt: 'bg-cobalt text-white', coral: 'bg-coral text-ink', mint: 'bg-mint text-ink',
  sky: 'bg-sky text-ink', lilac: 'bg-lilac text-ink', pink: 'bg-pink text-ink', teal: 'bg-teal text-white', ink: 'bg-ink text-white',
} as const;
export type Tone = keyof typeof tones;
