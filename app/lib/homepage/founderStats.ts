/** Founder credibility — update values when new benchmarks are logged. */

export const FOUNDER_STATS = [
  { value: "56:20", label: "Pro HYROX" },
  { value: "16:00", label: "5K" },
  { value: "12:17", label: "HYROX improvement" },
  { value: "7+", label: "Athletes coached" },
] as const;

export const FOUNDER_TRANSFORMATION = {
  from: "1:08:37",
  to: "56:20",
  label: "Pro Solo",
} as const;

/** Real asset — do not AI-generate or alter. */
export const FOUNDER_HERO_IMAGE = {
  src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hyrox-Result-R5XsPC5ykZ8N8EakOwwdA56ysU9qyD.jpg",
  alt: "Kieran Higgs — HYROX Pro finish, Hybrid365 founder",
} as const;

export const FOUNDER_STORY_IMAGE = {
  src: "/images/hyrox-team/Hyrox-Result.jpg",
  alt: "Kieran Higgs celebrating sub-60 HYROX finish",
} as const;
