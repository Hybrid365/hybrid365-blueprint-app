/**
 * Short Hybrid 1-1 application against the existing API mapping. No network or database.
 *   npx tsx scripts/test-hybrid-11-application.ts
 */
import assert from "node:assert/strict";
import { buildHybrid11Application } from "../app/lib/hybrid-performance/hybridPerformanceApply";
import {
  normalizeHybrid11SubmitInput,
  validateHybrid11ApplicationSubmit,
} from "../app/lib/hybrid11ApplicationSubmit";

const answers = {
  full_name: "Test Person",
  email: "Test@Example.com",
  instagram: "@test.person",
  main_goal: "Sub-20 5K by June",
  current_weekly_training_days: "4-5 days",
  five_k_time: "",
  reason_for_applying: "Running has stalled",
  start_when: "Within a month",
  agreed: true,
};
const attribution = {
  landing_path: "/hybrid-performance/apply?utm_source=ig&utm_campaign=hybrid_page",
  utm_source: "ig",
  utm_campaign: "hybrid_page",
};
const submit = (a: typeof answers, from: Record<string, string> | null = attribution) =>
  validateHybrid11ApplicationSubmit(normalizeHybrid11SubmitInput(buildHybrid11Application(a, from)));

const ok = submit(answers);
assert(ok.ok);
assert.equal(ok.row.email, "test@example.com");
assert.equal(ok.row.instagram, "test.person");
assert.equal(ok.row.training_background.current_weekly_training_days, "4-5 days");
assert.equal(ok.row.coaching_fit.anything_else, "Wants to start: Within a month");
assert.deepEqual(ok.row.benchmarks, {});
assert.deepEqual(ok.row.consent, { information_accurate: true, consent_contact: true });
assert.deepEqual(ok.row.raw_payload, { ...attribution, form_version: "hybrid-1-1-short" });

assert(submit(answers, null).ok, "saves without a source");
for (const field of ["full_name", "email", "main_goal", "current_weekly_training_days", "reason_for_applying"] as const) {
  assert(!submit({ ...answers, [field]: "" }).ok, `${field} is required`);
}
assert(!submit({ ...answers, agreed: false }).ok, "agreement is required");

console.log("Hybrid 1-1 short application: all checks passed");
