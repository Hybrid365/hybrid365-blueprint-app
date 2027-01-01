import { HYBRID75_SIGNUPS_OPEN } from "./hybrid75Copy";

const field =
  "mt-2 block min-h-[48px] w-full rounded-md border border-white/20 bg-[#0c0c0c] px-4 text-base text-white placeholder:text-white/40";
const label = "text-sm font-bold text-white";

/**
 * Kept short on purpose: the training questions come next, in the app, so we
 * still have a name and email if someone stops there.
 *
 * Layout only. It doesn't send anything: where it saves (with utm_source,
 * utm_campaign, utm_content and landing_path) needs joint review first.
 */
export function Hybrid75Form() {
  return (
    <form className="rounded-md border border-white/[0.12] bg-[#080808] p-5 sm:p-8">
      <fieldset disabled={!HYBRID75_SIGNUPS_OPEN} className="space-y-6">
        <legend className="sr-only">Join 75 Hybrid Hard</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className={label}>
            First name
            <input name="first_name" autoComplete="given-name" required className={field} />
          </label>
          <label className={label}>
            Email
            <input name="email" type="email" autoComplete="email" required className={field} />
          </label>
        </div>
        <label className={`block ${label}`}>
          Instagram username <span className="font-normal text-white/60">(optional)</span>
          <input name="instagram" placeholder="@" className={field} />
        </label>
        <label className="flex gap-3 text-sm leading-relaxed text-white/75">
          <input type="checkbox" name="adult_and_well" required className="mt-1 h-5 w-5 shrink-0 accent-[#f4d23c]" />
          I’m 18 or over and well enough to exercise
        </label>
        <label className="flex gap-3 text-sm leading-relaxed text-white/75">
          <input type="checkbox" name="marketing" className="mt-1 h-5 w-5 shrink-0 accent-[#f4d23c]" />
          Email me about Hybrid365 coaching and plans too
        </label>
        <button
          type="submit"
          className="min-h-[56px] w-full rounded-md bg-[#f4d23c] px-8 text-sm font-black uppercase tracking-[0.1em] text-[#050505] disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/70"
        >
          {HYBRID75_SIGNUPS_OPEN ? "Join free" : "Sign-ups aren’t open yet"}
        </button>
        <p className="text-sm text-white/60">No card. We’ll use your details to run the challenge.</p>
      </fieldset>
    </form>
  );
}
