"use client";

import { useRef, useState } from "react";
import { COACHING_ENQUIRY_SOURCE } from "@/app/lib/start/talkEnquiry";
import {
  WAITLIST_TRACKS,
  isWaitlistTrackId,
  waitlistGoal,
  type WaitlistTrackId,
} from "@/app/lib/trackWaitlist";
import {
  EnquiryField,
  EnquiryHoneypot,
  collectEnquiryAttribution,
  submitCoachingEnquiry,
} from "@/components/start/coachingEnquiryFormUi";

export function TrackWaitlistForm({ initialTrack }: { initialTrack: WaitlistTrackId | null }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = new FormData(event.currentTarget);
    const track = form.get("track");
    if (!isWaitlistTrackId(track)) return;

    inFlight.current = true;
    setSubmitting(true);
    setError(null);
    const result = await submitCoachingEnquiry({
      first_name: String(form.get("first_name") ?? ""),
      email: String(form.get("email") ?? ""),
      instagram_handle: String(form.get("instagram_handle") ?? ""),
      main_goal: waitlistGoal(track),
      company_website: String(form.get("company_website") ?? ""),
      source: COACHING_ENQUIRY_SOURCE.talkToKieran,
      attribution: collectEnquiryAttribution(),
    });
    inFlight.current = false;
    setSubmitting(false);
    if (result.ok) setSubmitted(true);
    else setError(result.error);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-8 text-center" role="status">
        <h2 className="text-2xl font-black uppercase tracking-tight text-white">You&apos;re on the list</h2>
        <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-[15px]">
          I&apos;ll message you when Track places open. If your Instagram is private, keep an eye on your
          message requests.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative space-y-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] p-6 sm:p-8"
    >
      <EnquiryHoneypot />
      <fieldset>
        <legend className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
          Which Track?<span className="ml-1 text-[#F4D23C]">*</span>
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.keys(WAITLIST_TRACKS) as WaitlistTrackId[]).map((id) => (
            <label
              key={id}
              className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white has-[:checked]:border-[#F4D23C]/70"
            >
              <input
                type="radio"
                name="track"
                value={id}
                required
                defaultChecked={initialTrack === id}
                className="accent-[#F4D23C]"
              />
              {WAITLIST_TRACKS[id]}
            </label>
          ))}
        </div>
      </fieldset>
      <EnquiryField label="First name" name="first_name" required placeholder="First name" />
      <EnquiryField label="Email" name="email" type="email" required placeholder="you@email.com" />
      <EnquiryField
        label="Instagram @"
        name="instagram_handle"
        required
        placeholder="@yourhandle"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
      />
      {error ? (
        <p className="text-sm text-red-300" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#f4d23c] px-6 text-sm font-black uppercase tracking-wide text-[#050505] transition hover:bg-[#e8c935] disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Join the waitlist"}
      </button>
    </form>
  );
}
