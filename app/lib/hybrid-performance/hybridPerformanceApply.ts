/**
 * Short Hybrid 1-1 application. Posts to the existing /api/hybrid-1-1/applications unchanged:
 * answers use field names the API already knows, and anything it doesn't know (the lead's source)
 * is kept by the API in raw_payload. No API or database change.
 */

export const HYBRID_11_APPLY_API = "/api/hybrid-1-1/applications";

export const TRAINING_DAYS = ["0-1 days", "2-3 days", "4-5 days", "6-7 days"] as const;
export const START_TIMES = ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"] as const;

export type Hybrid11ShortApplication = {
  full_name: string;
  email: string;
  instagram: string;
  main_goal: string;
  current_weekly_training_days: string;
  five_k_time: string;
  reason_for_applying: string;
  start_when: string;
  agreed: boolean;
};

export function buildHybrid11Application(
  answers: Hybrid11ShortApplication,
  attribution: Record<string, string> | null
): Record<string, string> {
  const { agreed, start_when, ...fields } = answers;
  const consent = agreed ? "yes" : "";
  return {
    // Spread first so a campaign label can never overwrite an answer.
    ...attribution,
    ...fields,
    // Shown to the coach under "Coaching fit" on the application screen.
    anything_else: start_when ? `Wants to start: ${start_when}` : "",
    consent_information_accurate: consent,
    consent_contact: consent,
    form_version: "hybrid-1-1-short",
  };
}
