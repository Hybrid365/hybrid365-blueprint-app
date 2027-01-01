import { APP_SCREENS, type AppScreen } from "@/app/lib/homepage/appScreens";
import { AttributedLink } from "@/components/start/AttributedLink";
import {
  AppScreenImage,
  StartNumber,
  StartSplit,
  startCta,
  startEyebrow,
  startHeadingBig,
  startHeadingMid,
  startHeadingSmall,
  startMuted,
  startPill,
  startSection,
} from "@/components/start/startUi";
import { cn } from "@/lib/utils";

/**
 * Turn on once recommended swaps are live for paying Track members. Until then the page
 * says the plan is followed as set, because that is what members get.
 */
const TRACK_SWAPS_LIVE: boolean = false;

const WEEK = [
  ["Train", "Open today and your session is there, with the targets to hit."],
  ["Log it", "Record how it went, so every week builds on real numbers."],
  ["Check in", "Once a week, rate your sleep, energy, stress and recovery."],
  [
    "Move forward",
    "With coaching, your coach reads it all and adjusts your next week. On Track, your plan carries on through its 12 weeks.",
  ],
] as const;

const FEATURES: readonly { title: string; body: string; who: string; screen: AppScreen }[] = [
  {
    title: "Today's session",
    body: "Pace, effort, structure and the reason you are doing it. Coached athletes get a note from their coach on the session.",
    who: "Coaching",
    screen: APP_SCREENS.coachedToday,
  },
  {
    title: "Your plan, day by day",
    body: "HYROX or Hybrid, built from your assessment. See today, see what is left this week and log the result.",
    who: "Track",
    screen: APP_SCREENS.hyroxTrackToday,
  },
  {
    title: "A check-in your coach reads",
    body: "Sleep, energy, stress, soreness, recovery and any niggles. Your coach reads it before planning your next week.",
    who: "Coaching",
    screen: APP_SCREENS.coachedCheckIn,
  },
  {
    title: "The daily basics",
    body: "Tick off water, protein, steps, sleep and mobility, and build a streak.",
    who: "Track",
    screen: APP_SCREENS.trackHabits,
  },
];

const COMPARE = [
  ["The app", "Included", "Included"],
  ["Who builds it", "Your coach, for you", "The app, from your assessment"],
  [
    "Who adjusts it",
    "Your coach, every week",
    TRACK_SWAPS_LIVE ? "You do, with recommended swaps" : "You follow it as set",
  ],
  ["Check-ins", "Weekly, read by your coach", "Weekly, for you to track"],
  ["Testing", "Included", "Included"],
  ["Price", "By application", "£39.99 a month"],
] as const;

function FindMyOption({ href }: { href: string }) {
  return (
    <AttributedLink href={href} className={startCta}>
      Find my option
    </AttributedLink>
  );
}

function TrackSwaps() {
  return (
    <section className={startSection}>
      <div className="grid gap-[22px] rounded-md border border-[#f4d23c]/45 bg-[#100f0a] px-[18px] py-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-10">
        <div>
          <p className={startEyebrow}>Track</p>
          <h2 className={cn(startHeadingMid, "mt-2.5")}>Bad night? The app offers a swap.</h2>
          <p className={cn("mt-3 text-base leading-normal", startMuted)}>
            Tell the app you&apos;re run down and it recommends a change to your day or week. You
            accept it or keep your original session. The rules behind it come from Kieran&apos;s
            coaching.
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="rounded-md border border-white/14 bg-[#101010] p-4">
            <p className={cn("text-[13px]", startMuted)}>Example check-in</p>
            <p className="mt-1 text-[17px] font-extrabold">Low energy, high soreness</p>
          </div>
          <div className="rounded-md border border-[#f4d23c]/55 bg-[#101010] p-4">
            <p className="text-[13px] text-[#f4d23c]">Recommended swap</p>
            <p className="mt-1 text-[17px] font-extrabold">Threshold run becomes an easy bike</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InsideTheApp({ startHref }: { startHref: string }) {
  return (
    <>
      <section className={startSection}>
        <StartSplit
          photo={{
            src: "/images/start/hero.jpg",
            alt: "Kieran Higgs, Hybrid365 founder and coach",
            position: "center 24%",
          }}
          photoClassName="h-[330px]"
          priority
        >
          <p className={startEyebrow}>Inside the app</p>
          <h1 className={cn(startHeadingBig, "mt-2.5 text-[clamp(1.75rem,8.8vw,3rem)]/[0.92]")}>
            Coach-led.
            <br />
            <span className="whitespace-nowrap">Tracked in the app.</span>
          </h1>
          <p className="mt-3.5 max-w-[42ch] text-[17px] leading-normal text-white/84">
            Hybrid365 starts with Kieran&apos;s coaching. The app puts it in your hand every day:
            what to do, how it went and whether it&apos;s working.
          </p>
          <div className="mt-5 max-w-[460px]">
            <FindMyOption href={startHref} />
          </div>
        </StartSplit>
      </section>

      <section className={startSection}>
        <h2 className={startHeadingMid}>What&apos;s inside</h2>
        <div className="mt-5 grid gap-x-6 gap-y-[34px] lg:grid-cols-2">
          {FEATURES.map((feature) => (
            <article key={feature.title}>
              <div className="flex h-[330px] justify-center overflow-hidden rounded-md border border-white/10 bg-[radial-gradient(circle_at_50%_0,rgba(244,210,60,0.16),#0d0d0d_62%)]">
                <AppScreenImage screen={feature.screen} className="mt-[26px] w-[236px] self-start" />
              </div>
              <p className={cn(startPill, "mt-4")}>{feature.who}</p>
              <h3 className={cn(startHeadingSmall, "mt-3")}>{feature.title}</h3>
              <p className={cn("mt-2 text-base leading-[1.45]", startMuted)}>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      {TRACK_SWAPS_LIVE ? <TrackSwaps /> : null}

      <section className={startSection}>
        <h2 className={startHeadingMid}>How your week works</h2>
        <ol className="mt-5 grid gap-x-10 gap-y-5 lg:grid-cols-2">
          {WEEK.map(([title, body], i) => (
            <li key={title} className="flex gap-3.5">
              <StartNumber n={i + 1} />
              <span>
                <span className="block text-[17px] font-black uppercase">{title}</span>
                <span className={cn("mt-1 block text-[15px] leading-[1.45]", startMuted)}>
                  {body}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className={startSection}>
        <h2 className={startHeadingMid}>Which one is yours?</h2>
        <table className="mt-4 w-full table-fixed text-left text-[15px] leading-[1.35]">
          <thead>
            <tr className="border-b-2 border-[#f4d23c] uppercase">
              <td className="w-[38%]" />
              <th scope="col" className="py-2.5 pr-2.5 font-black text-[#f4d23c]">
                Coaching
              </th>
              <th scope="col" className="py-2.5 font-black">
                Track
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map(([label, coaching, track]) => (
              <tr key={label} className="border-b border-white/10 align-top">
                <th scope="row" className="py-3 pr-2.5 font-bold">
                  {label}
                </th>
                <td className="py-3 pr-2.5">{coaching}</td>
                <td className={cn("py-3", startMuted)}>{track}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mx-auto mt-[26px] max-w-[460px]">
          <FindMyOption href={startHref} />
        </div>
      </section>
    </>
  );
}
