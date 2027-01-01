/** What each recommendation on /start says. Live features only. */

import { APP_SCREENS, type AppScreen } from "@/app/lib/homepage/appScreens";
import type { StartRecommendationId } from "./startFlow";

type Photo = { src: string; alt: string; position: string };

export type StartOffer = {
  title: string;
  photo: Photo;
  why: string;
  price: string;
  cta: string;
  under: string;
  href: string;
  app: { headline: string; points: readonly string[]; screens: readonly [AppScreen, AppScreen] };
  proof: { photo: Photo; label: string; from?: string; to: string; who: string; note: string };
  gets: readonly string[];
  next: readonly string[];
  other: { label: string; href: string };
  /** Short version for the Talk to Kieran screen. */
  short: string;
};

const IMG = "/images/start";
const HERO: Photo = {
  src: `${IMG}/hero.jpg`,
  alt: "Kieran Higgs, Hybrid365 founder",
  position: "center 30%",
};
const LEAN: Photo = { src: `${IMG}/lean.jpg`, alt: "Kieran Higgs in the gym", position: "center 18%" };

export const TALK_TO_KIERAN = {
  title: "Talk to Kieran",
  photo: HERO,
  why: "Tell Kieran where you are now and what you're working towards. You'll get an honest answer on whether coaching or a plan fits better.",
  price: "Free. No commitment.",
  cta: "Message Kieran on Instagram",
  under: "Opens a chat with @hybrid.365.",
  href: "https://ig.me/m/hybrid.365",
} as const;

const COACHED_APP = {
  headline: "Your coach sees what you log.",
  points: [
    "Today's session, with targets and coach notes",
    "Every session logged",
    "Weekly check-in: sleep, energy, stress, soreness",
    "Your coach reads it and plans your next week",
  ],
  screens: [APP_SCREENS.coachedToday, APP_SCREENS.coachedCheckIn],
} as const;

const TRACK_APP = {
  headline: "Your plan. Tracked every day.",
  points: [
    "Today's session and your full 12 weeks",
    "Every session logged",
    "Daily ticks for water, protein, steps and sleep",
    "Weekly check-ins and performance testing",
  ],
} as const;

const APPLY_NEXT = [
  "Fill in the application.",
  "We read every application by hand.",
  "If it's a good fit, we agree a start date. You only pay once you're accepted.",
] as const;

const JOIN_NEXT = [
  "Join and create your login.",
  "Complete your athlete assessment.",
  "Your programme is built from your answers.",
] as const;

const BY_APPLICATION = { price: "By application only", under: "Applying is free." } as const;
const TRACK_PRICE = {
  price: "£39.99 a month. Cancel anytime.",
  under: "See what's included before you join.",
} as const;

const HREF = {
  hyroxTeam: "/hyrox-team",
  hybrid11: "/hybrid-performance",
  hyroxTrack: "/hyrox-community",
  hybridTrack: "/hybrid-performance/track",
} as const;

export const START_OFFERS: Record<Exclude<StartRecommendationId, "talk">, StartOffer> = {
  "hyrox-team": {
    ...BY_APPLICATION,
    title: "HYROX Team",
    photo: {
      src: `${IMG}/wallball.jpg`,
      alt: "Bobby Harrison, Hybrid365 athlete, on wall balls",
      position: "center 32%",
    },
    why: "A coach builds your programme around where you are now and adjusts it every week.",
    cta: "Apply for HYROX Team",
    href: HREF.hyroxTeam,
    app: COACHED_APP,
    proof: {
      photo: {
        src: `${IMG}/bobby.jpg`,
        alt: "Bobby Harrison on the HYROX farmers carry",
        position: "center 30%",
      },
      label: "HYROX result",
      to: "1:04:14",
      who: "Bobby Harrison",
      note: "Coached 1-1. Gym owner, dad, busy schedule. We built HYROX strength around a strong engine.",
    },
    gets: [
      "Your own HYROX programme",
      "Adjusted every week",
      "Direct access to your coach",
      "In-person team training",
      "Race strategy and preparation",
    ],
    next: APPLY_NEXT,
    other: { label: "Prefer a plan you follow yourself? See HYROX Track", href: HREF.hyroxTrack },
    short: "A coach builds your programme, adjusts it every week and runs in-person team training.",
  },
  "hybrid-1-1": {
    ...BY_APPLICATION,
    title: "Hybrid 1-1",
    photo: HERO,
    why: "You want a coach, not just a plan. Your strength, running and muscle are programmed together, around you, and adjusted every week.",
    cta: "Apply for 1-1 coaching",
    href: HREF.hybrid11,
    app: COACHED_APP,
    proof: {
      photo: { src: `${IMG}/rae.jpg`, alt: "Rae Wall, Hybrid365 athlete", position: "center 20%" },
      label: "5K result",
      from: "24:30",
      to: "23:02",
      who: "Rae Wall",
      note: "Coached 1-1. Strength was already there, so we built the engine around it.",
    },
    gets: [
      "Full athlete assessment",
      "Your own training programme",
      "Adjusted every week",
      "Direct contact with your coach",
      "Nutrition support",
    ],
    next: APPLY_NEXT,
    other: {
      label: "Prefer a plan you follow yourself? See Hybrid Track",
      href: HREF.hybridTrack,
    },
    short: "A coach builds your programme around you and adjusts it every week.",
  },
  "hyrox-track": {
    ...TRACK_PRICE,
    title: "HYROX Track",
    photo: LEAN,
    why: "You want a clear plan you can follow yourself. HYROX Track builds your programme from your assessment, race date and equipment.",
    cta: "See HYROX Track",
    href: HREF.hyroxTrack,
    app: { ...TRACK_APP, screens: [APP_SCREENS.hyroxTrackToday, APP_SCREENS.trackHabits] },
    proof: {
      photo: HERO,
      label: "Kieran's own result",
      from: "1:08:37",
      to: "56:20",
      who: "Kieran Higgs",
      note: "HYROX Pro, solo, in about 10 months. Track is built on the same training principles.",
    },
    gets: [
      "HYROX programme from your assessment",
      "Clear targets for every session",
      "Session logging and weekly check-ins",
      "Performance testing",
      "Community and leaderboards",
    ],
    next: JOIN_NEXT,
    other: { label: "Want a coach adjusting it for you? See HYROX Team", href: HREF.hyroxTeam },
    short: "A structured programme from your assessment that you follow yourself in the app.",
  },
  "hybrid-track": {
    ...TRACK_PRICE,
    title: "Hybrid Track",
    photo: { src: `${IMG}/run.jpg`, alt: "Kieran Higgs running", position: "62% 12%" },
    why: "You want a clear plan you can follow yourself. Hybrid Track puts your running, strength and conditioning into one 12-week programme.",
    cta: "See Hybrid Track",
    href: HREF.hybridTrack,
    app: { ...TRACK_APP, screens: [APP_SCREENS.hybridTrackToday, APP_SCREENS.trackHabits] },
    proof: {
      photo: LEAN,
      label: "Kieran's own result",
      from: "25:00",
      to: "16:00",
      who: "Kieran Higgs",
      note: "5K time. Track is built on the same training principles.",
    },
    gets: [
      "12-week programme from your assessment",
      "Running, strength and session targets",
      "Session logging and weekly check-ins",
      "Progress tracking",
      "Community and leaderboards",
    ],
    next: JOIN_NEXT,
    other: { label: "Want a coach adjusting it for you? See Hybrid 1-1", href: HREF.hybrid11 },
    short: "A structured programme from your assessment that you follow yourself in the app.",
  },
};

const RACE_LEAD = [
  "",
  "Your race is 3 to 6 months away.",
  "Your race is more than 6 months away.",
  "You don't have a race booked yet.",
] as const;

/** HYROX Team's reason speaks to the visitor's race date. */
export function recommendationWhy(id: keyof typeof START_OFFERS, when: number | null): string {
  if (id !== "hyrox-team" || when === null) return START_OFFERS[id].why;
  if (when === 0) {
    return "Your race is inside 12 weeks. You need a programme built around that date, and a coach adjusting it every week until you're on the start line.";
  }
  return `${RACE_LEAD[when]} ${START_OFFERS[id].why}`;
}
