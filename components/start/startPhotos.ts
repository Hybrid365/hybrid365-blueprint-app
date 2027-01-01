import type { StartGoalId } from "@/app/lib/start/startFlow";

export const START_GOAL_PHOTO: Record<
  StartGoalId,
  { src: string; alt: string; position: string }
> = {
  hyrox: {
    src: "/images/start/bobby.jpg",
    alt: "Bobby Harrison, Hybrid365 athlete, on the HYROX farmers carry",
    position: "center 27%",
  },
  hybrid: { src: "/images/start/run.jpg", alt: "Kieran Higgs running", position: "62% 12%" },
};
