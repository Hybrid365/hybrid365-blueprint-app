"use client";

import { useRef, useState } from "react";
import {
  START_SUPPORT_NAME,
  buildStartLead,
  type StartAnswers,
} from "@/app/lib/start/startFlow";
import { COACHING_ENQUIRY_SOURCE } from "@/app/lib/start/talkEnquiry";
import { EnquiryHoneypot, collectEnquiryAttribution, submitCoachingEnquiry } from "./coachingEnquiryFormUi";
import { START_GOAL_PHOTO } from "./startPhotos";
import {
  StartSplit,
  startCta,
  startEyebrow,
  startHeadingMid,
  startMuted,
  startSection,
} from "./startUi";
import { cn } from "@/lib/utils";

function DetailsField({
  label,
  name,
  ...input
}: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="mb-[7px] block text-sm font-bold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required
        className="min-h-[52px] w-full rounded-md border border-white/20 bg-[#101010] px-4 text-base text-white placeholder:text-white/50 focus:border-[#f4d23c] focus:outline-none focus:ring-1 focus:ring-[#f4d23c]"
        {...input}
      />
    </div>
  );
}

export function StartDetailsStep({
  answers,
  isPreview,
  onSaved,
}: {
  answers: StartAnswers;
  isPreview: boolean;
  onSaved: (name: string) => void;
}) {
  const goal = answers.goal ?? "hybrid";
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
    const firstName = String(form.get("first_name") ?? "").trim();
    if (isPreview) {
      onSaved(firstName.slice(0, 30));
      return;
    }

    const result = await submitCoachingEnquiry({
      ...buildStartLead(answers),
      first_name: firstName,
      email: String(form.get("email") ?? ""),
      instagram_handle: String(form.get("instagram_handle") ?? ""),
      company_website: String(form.get("company_website") ?? ""),
      source: COACHING_ENQUIRY_SOURCE.startFunnel,
      attribution: collectEnquiryAttribution(),
    });

    if (!result.ok) {
      inFlight.current = false;
      setSubmitting(false);
      setError(result.error);
      return;
    }

    onSaved(firstName.slice(0, 30));
  }

  return (
    <section className={startSection}>
      <StartSplit photo={START_GOAL_PHOTO[goal]} priority>
        <p className={startEyebrow}>
          {goal === "hyrox" ? "HYROX" : "Hybrid"}
          {answers.support ? ` · ${START_SUPPORT_NAME[answers.support]}` : ""}
        </p>
        <h1 className={cn(startHeadingMid, "mt-2.5")}>Your recommendation is ready.</h1>
        <p className={cn("mt-3 text-base leading-[1.45]", startMuted)}>
          Add your details and it&apos;s on the next screen.
        </p>
        <form onSubmit={handleSubmit} className="relative mt-5 flex flex-col gap-3.5">
          <EnquiryHoneypot />
          <DetailsField
            label="First name"
            name="first_name"
            type="text"
            placeholder="First name"
            autoComplete="given-name"
          />
          <DetailsField
            label="Email"
            name="email"
            type="email"
            placeholder="you@email.com"
            autoComplete="email"
          />
          <DetailsField
            label="Instagram"
            name="instagram_handle"
            type="text"
            placeholder="@yourhandle"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
          {error ? (
            <p role="alert" className="text-sm text-red-300">
              {error}
            </p>
          ) : null}
          <button type="submit" disabled={submitting} className={cn(startCta, "mt-1")}>
            {submitting ? "One moment…" : "Show my recommendation"}
          </button>
          <p className={cn("text-center text-[13px] leading-[1.45]", startMuted)}>
            {isPreview ? "Preview only. Nothing is sent or saved." : "Nothing to pay. No spam."}
          </p>
        </form>
      </StartSplit>
    </section>
  );
}
