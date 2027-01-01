/** /start answers, the one recommendation they lead to, and how they are saved. */

export type StartGoalId = "hyrox" | "hybrid";
export type StartSupportId = "coach" | "plan" | "unsure";
export type StartScreen = "goal" | "support" | "when" | "details" | "result";

export type StartAnswers = {
  screen: StartScreen;
  goal: StartGoalId | null;
  support: StartSupportId | null;
  when: number | null;
  name: string;
  saved: boolean;
  talk: boolean;
};

export const START_EMPTY: StartAnswers = {
  screen: "goal",
  goal: null,
  support: null,
  when: null,
  name: "",
  saved: false,
  talk: false,
};

export const START_GOAL_NAME: Record<StartGoalId, string> = {
  hyrox: "HYROX Performance",
  hybrid: "Hybrid Performance",
};

export const START_SUPPORT_NAME: Record<StartSupportId, string> = {
  coach: "Coach me",
  plan: "Give me a plan",
  unsure: "Not sure",
};

export const START_WHEN: Record<StartGoalId, readonly string[]> = {
  hyrox: [
    "Within 12 weeks",
    "3 to 6 months away",
    "More than 6 months away",
    "No race booked yet",
  ],
  hybrid: ["Straight away", "In the next month", "Later, just looking for now"],
};

export type StartRecommendationId =
  | "hyrox-team"
  | "hybrid-1-1"
  | "hyrox-track"
  | "hybrid-track"
  | "talk";

type Answered = Pick<StartAnswers, "goal" | "support" | "when">;

/** A HYROX race inside 12 weeks gets a coach even when the visitor isn't sure. */
export function recommend({ goal, support, when }: Answered): StartRecommendationId {
  const hyrox = goal === "hyrox";
  const raceSoon = hyrox && when === 0;
  if (support === "plan") return hyrox ? "hyrox-track" : "hybrid-track";
  if (support === "unsure" && !raceSoon) return "talk";
  return hyrox ? "hyrox-team" : "hybrid-1-1";
}

/**
 * Lead fields for POST /api/start/talk. The goal keeps starting with "HYROX" or "Hybrid",
 * because the lead tracker groups on it.
 */
export function buildStartLead(answers: Answered): { main_goal: string; next_race?: string } {
  const goal = answers.goal ?? "hybrid";
  const when = START_WHEN[goal][answers.when ?? -1];
  const parts = [START_GOAL_NAME[goal]];
  if (answers.support) parts.push(`Wants: ${START_SUPPORT_NAME[answers.support]}`);
  if (when && goal === "hybrid") parts.push(`Start: ${when}`);
  parts.push(`Shown: ${recommend(answers)}`);
  return {
    main_goal: parts.join(" | "),
    next_race: goal === "hyrox" ? when : undefined,
  };
}

function oneOf<T extends string>(value: unknown, allowed: readonly T[]): T | null {
  return allowed.includes(value as T) ? (value as T) : null;
}

/** Saved answers come from the browser, so anything incomplete falls back to step 1. */
export function parseStartAnswers(raw: string | null): StartAnswers {
  if (!raw) return START_EMPTY;
  try {
    const v = JSON.parse(raw) as Record<string, unknown>;
    const goal = oneOf(v.goal, ["hyrox", "hybrid"] as const);
    const support = oneOf(v.support, ["coach", "plan", "unsure"] as const);
    const when =
      goal && typeof v.when === "number" && START_WHEN[goal][v.when] ? v.when : null;
    const saved = v.saved === true;
    const answers: StartAnswers = {
      screen: oneOf(v.screen, ["goal", "support", "when", "details", "result"] as const) ?? "goal",
      goal,
      support,
      when,
      name: typeof v.name === "string" ? v.name.slice(0, 30) : "",
      saved,
      talk: v.talk === true,
    };
    const ready =
      answers.screen === "goal" ||
      (goal &&
        (answers.screen === "support" ||
          (support &&
            (answers.screen === "when" ||
              (when !== null && (answers.screen === "details" || saved))))));
    return ready ? answers : { ...START_EMPTY, name: answers.name, saved };
  } catch {
    return START_EMPTY;
  }
}

/** Where a visitor opened "Inside the app" from. Kept in the link so leads can be counted. */
export const INSIDE_APP_PATH = "/inside-the-app";
export const INSIDE_APP_ENTRIES = ["home", "start", "hybrid-1-1"] as const;
export type InsideAppEntry = (typeof INSIDE_APP_ENTRIES)[number];

export function insideAppHref(entry: InsideAppEntry) {
  return `${INSIDE_APP_PATH}?from=${entry}`;
}

/** The lead form saves this address as landing_path, e.g. /start?from=inside-app-home. */
export function startHrefFromInsideApp(entry: unknown) {
  const known = oneOf(entry, INSIDE_APP_ENTRIES);
  return `/start?from=inside-app${known ? `-${known}` : ""}`;
}
