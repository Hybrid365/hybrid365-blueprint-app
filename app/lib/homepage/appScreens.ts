/** Real app screens, captured from the live components with a sample athlete. */

export type AppScreen = { src: string; alt: string };

export const APP_SCREEN_SIZE = { width: 560, height: 906 } as const;

export const APP_SCREENS = {
  coachedToday: {
    src: "/images/app/app-c-today.webp",
    alt: "Coaching in the Hybrid365 app: today's session with a pace target and coach note",
  },
  coachedCheckIn: {
    src: "/images/app/app-c-checkin.webp",
    alt: "Coaching in the Hybrid365 app: weekly check-in for sleep, energy and stress",
  },
  hyroxTrackToday: {
    src: "/images/app/app-t-hyrox-today.webp",
    alt: "HYROX Track in the Hybrid365 app: today's session and the week so far",
  },
  hybridTrackToday: {
    src: "/images/app/app-t-hybrid-today.webp",
    alt: "Hybrid Track in the Hybrid365 app: today's session and the week so far",
  },
  trackHabits: {
    src: "/images/app/app-t-habits.webp",
    alt: "Track in the Hybrid365 app: daily water, protein, steps, sleep and mobility",
  },
} as const satisfies Record<string, AppScreen>;
