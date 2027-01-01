import { HYBRID75_SIGNUPS_OPEN } from "./hybrid75Copy";

const field =
  "mt-2 block min-h-[48px] w-full rounded-md border border-white/20 bg-[#0c0c0c] px-4 text-base text-white placeholder:text-white/40";
const label = "text-sm font-bold text-white";

function Choices({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset>
      <legend className={label}>{legend}</legend>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-[48px] items-center justify-center rounded-md border border-white/20 bg-[#0c0c0c] px-1 text-center text-[13px] font-semibold text-white/80 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#f4d23c] has-[:checked]:border-[#f4d23c] has-[:checked]:text-[#f4d23c]"
          >
            <input type="radio" name={name} value={option} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Layout only. It doesn't send anything: where it saves (with utm_source,
 * utm_campaign, utm_content and landing_path) needs joint review first.
 */
export function Hybrid75Form() {
  return (
    <form className="rounded-md border border-white/[0.12] bg-[#080808] p-5 sm:p-8">
      <fieldset disabled={!HYBRID75_SIGNUPS_OPEN} className="space-y-6">
        <legend className="sr-only">Join Hybrid 75</legend>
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
        <Choices name="days" legend="Training days a week" options={["3", "4", "5"]} />
        <Choices
          name="level"
          legend="Training level"
          options={["Beginner", "Intermediate", "Advanced"]}
        />
        <label className={`block ${label}`}>
          What kit can you use?
          <input name="kit" placeholder="Full gym, dumbbells, bodyweight" className={field} />
        </label>
        <label className={`block ${label}`}>
          Any injury or anything to work around?
          <textarea name="work_around" rows={3} className={`${field} py-3`} />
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
          {HYBRID75_SIGNUPS_OPEN ? "Build my plan" : "Sign-ups aren’t open yet"}
        </button>
        <p className="text-sm text-white/60">We’ll use your details to run the challenge.</p>
      </fieldset>
    </form>
  );
}
