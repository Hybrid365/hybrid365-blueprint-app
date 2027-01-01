"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  HYBRID_11_APPLY_API,
  START_TIMES,
  TRAINING_DAYS,
  buildHybrid11Application,
} from "@/app/lib/hybrid-performance/hybridPerformanceApply";
import { HYBRID_PERFORMANCE_APPLY_PAGE } from "@/app/lib/hybrid-performance/hybridPerformanceStory";
import { collectEnquiryAttribution } from "@/components/start/coachingEnquiryFormUi";
import { startCta, startMuted } from "@/components/start/startUi";
import { cn } from "@/lib/utils";

const INPUT =
  "min-h-[52px] w-full rounded-md border border-white/20 bg-[#101010] px-4 text-base text-white placeholder:text-white/50 focus:border-[#f4d23c] focus:outline-none focus:ring-1 focus:ring-[#f4d23c]";

const SEND_FAILED = "Your application didn't send. Your answers are still here, so please try again.";

function Field({
  label,
  name,
  optional = false,
  children,
}: {
  label: string;
  name: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-[7px] block text-sm font-bold">
        {label}
        {optional ? <span className="font-medium text-white/60"> (optional)</span> : null}
      </label>
      {children}
    </div>
  );
}

function Choice({ name, options }: { name: string; options: readonly string[] }) {
  return (
    <select id={name} name={name} required defaultValue="" className={INPUT}>
      <option value="" disabled>
        Choose one
      </option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}

export function HybridPerformanceApplyForm({
  isPreview,
  showPrivacyLink,
  children,
}: {
  isPreview: boolean;
  showPrivacyLink: boolean;
  /** Shown under the form until it has been sent. */
  children?: React.ReactNode;
}) {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setSubmitting(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    const read = (name: string) => String(form.get(name) ?? "").trim();
    const failure = isPreview
      ? null
      : await send(
          buildHybrid11Application(
            {
              full_name: read("full_name"),
              email: read("email"),
              instagram: read("instagram"),
              main_goal: read("main_goal"),
              current_weekly_training_days: read("current_weekly_training_days"),
              five_k_time: read("five_k_time"),
              reason_for_applying: read("reason_for_applying"),
              start_when: read("start_when"),
              agreed: form.get("agreed") === "yes",
            },
            collectEnquiryAttribution()
          )
        );

    inFlight.current = false;
    setSubmitting(false);
    if (failure) {
      setError(failure);
      return;
    }
    setSentTo(read("full_name").split(/\s+/)[0].slice(0, 30));
    window.scrollTo({ top: 0 });
  }

  if (sentTo !== null) {
    const copy = HYBRID_PERFORMANCE_APPLY_PAGE.sent;
    return (
      <div role="status" className="rounded-md border border-[#f4d23c]/45 bg-[#100f0a] px-5 py-7">
        <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tight">
          Application sent{sentTo ? `, ${sentTo}` : ""}.
        </h2>
        <p className="mt-4 text-base leading-normal text-white/84">{copy.body}</p>
        <Link href="/hybrid-performance" className={cn(startCta, "mt-6")}>
          {copy.cta}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Field label="Full name" name="full_name">
        <input id="full_name" name="full_name" required autoComplete="name" maxLength={120} className={INPUT} />
      </Field>
      <Field label="Email" name="email">
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          placeholder="you@email.com"
          className={INPUT}
        />
      </Field>
      <Field label="Instagram" name="instagram" optional>
        <input
          id="instagram"
          name="instagram"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={80}
          placeholder="@yourhandle"
          className={INPUT}
        />
      </Field>
      <Field label="What do you want to achieve, and by when?" name="main_goal">
        <textarea
          id="main_goal"
          name="main_goal"
          required
          rows={3}
          maxLength={2000}
          placeholder="e.g. a sub-20 5K by June while building muscle"
          className={cn(INPUT, "py-3")}
        />
      </Field>
      <Field label="How many days a week do you train now?" name="current_weekly_training_days">
        <Choice name="current_weekly_training_days" options={TRAINING_DAYS} />
      </Field>
      <Field label="Current 5K time" name="five_k_time" optional>
        <input
          id="five_k_time"
          name="five_k_time"
          maxLength={40}
          placeholder="e.g. 24:30, or not sure"
          className={INPUT}
        />
      </Field>
      <Field label="What's holding you back, and why do you want a coach?" name="reason_for_applying">
        <textarea
          id="reason_for_applying"
          name="reason_for_applying"
          required
          rows={4}
          maxLength={2000}
          className={cn(INPUT, "py-3")}
        />
      </Field>
      <Field label="When do you want to start?" name="start_when">
        <Choice name="start_when" options={START_TIMES} />
      </Field>

      <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-[1.45] text-white/84">
        <input
          type="checkbox"
          name="agreed"
          value="yes"
          required
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#f4d23c]"
        />
        <span>
          My answers are accurate, and you can contact me about this application by email or Instagram.
        </span>
      </label>

      {error ? (
        <p role="alert" className="text-sm text-red-300">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={submitting} className={startCta}>
        {submitting ? "Sending…" : "Send my application"}
      </button>
      <p className={cn("text-center text-[13px] leading-[1.45]", startMuted)}>
        {isPreview ? "Preview only. Nothing is sent or saved." : "Applying is free. No payment on this page."}
        {showPrivacyLink ? (
          <>
            {" "}
            <Link href="/privacy" className="text-white underline underline-offset-2">
              How we use your details
            </Link>
          </>
        ) : null}
      </p>
      {children}
    </form>
  );
}

/** Returns what to tell the applicant, or null when it saved. */
async function send(application: Record<string, string>): Promise<string | null> {
  try {
    const response = await fetch(HYBRID_11_APPLY_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(application),
    });
    const json = (await response.json().catch(() => null)) as
      | { success?: boolean; error?: string }
      | null;
    if (response.ok && json?.success) return null;
    // A 400 carries a sentence for the applicant; anything else is an internal code.
    return response.status === 400 && json?.error ? json.error : SEND_FAILED;
  } catch {
    return SEND_FAILED;
  }
}
