import Image from "next/image";
import { APP_SCREENS } from "@/app/lib/homepage/appScreens";
import { insideAppHref, type StartGoalId } from "@/app/lib/start/startFlow";
import { AttributedLink } from "./AttributedLink";
import { START_GOAL_PHOTO } from "./startPhotos";
import {
  AppScreenImage,
  StartChevron,
  startHeading,
  startHeadingBig,
  startMuted,
  startSection,
  startTextLink,
} from "./startUi";
import { cn } from "@/lib/utils";

const GOALS = [
  {
    id: "hyrox",
    title: "HYROX",
    body: "Train specifically for your race.",
  },
  {
    id: "hybrid",
    title: "Hybrid Performance",
    body: "Run faster. Lift stronger. Look the part.",
  },
] as const;

const PROOF = [
  { name: "Rae", metric: "5K 23:02", src: "/images/start/f-rae.jpg", alt: "Rae Wall, Hybrid365 athlete" },
  { name: "Ben", metric: "5K 16:16", src: "/images/start/f-ben.jpg", alt: "Ben Kelly, Hybrid365 athlete" },
  {
    name: "Bobby",
    metric: "5K 18:42",
    src: "/images/start/f-bobby.jpg",
    alt: "Bobby Harrison, Hybrid365 athlete",
  },
  {
    name: "Kieran",
    metric: "HYROX Pro 56:20",
    src: "/images/start/f-kieran.jpg",
    alt: "Kieran Higgs, Hybrid365 founder",
  },
] as const;

export function StartGoalStep({ onPick }: { onPick: (id: StartGoalId) => void }) {
  return (
    <section className={startSection}>
      <div className="text-center">
        <h1 className={startHeadingBig}>What are you training&nbsp;for?</h1>
        <p className={cn("mx-auto mt-3.5 max-w-[34ch] text-base leading-[1.45]", startMuted)}>
          Three quick taps and we&apos;ll recommend the one option that fits you.
        </p>
        <AttributedLink href={insideAppHref("start")} className={cn(startTextLink, "mt-1")}>
          Explore the app →
        </AttributedLink>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
        {GOALS.map((goal) => (
          <button
            key={goal.id}
            type="button"
            onClick={() => onPick(goal.id)}
            className="group relative flex h-[190px] w-full items-end overflow-hidden rounded-md border border-white/14 bg-[#111] p-[18px] text-left transition hover:border-[#f4d23c]/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4d23c] lg:h-[340px] lg:p-7"
          >
            <Image
              src={START_GOAL_PHOTO[goal.id].src}
              alt={START_GOAL_PHOTO[goal.id].alt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 530px"
              className="object-cover transition duration-500 group-hover:scale-[1.035]"
              style={{ objectPosition: START_GOAL_PHOTO[goal.id].position }}
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.05))]"
            />
            <span className="relative min-w-0 flex-1">
              <span className="block text-2xl font-black uppercase leading-none tracking-[-0.02em] text-[#f4d23c]">
                {goal.title}
              </span>
              <span className="mt-[7px] block text-[15px] leading-[1.35]">{goal.body}</span>
            </span>
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#f4d23c]/45 bg-black/45">
              <StartChevron />
            </span>
          </button>
        ))}
      </div>

      <div className="mt-[34px] text-center">
        <h2 className={cn(startHeading, "text-[clamp(1.6rem,7.2vw,2.5rem)]/[0.95]")}>
          Coach-led.
          <br />
          <span className="whitespace-nowrap text-[#f4d23c]">Tracked in the app.</span>
        </h2>
        <p className={cn("mx-auto mt-3 max-w-[38ch] text-base leading-[1.45]", startMuted)}>
          Kieran&apos;s coaching sets the plan. The Hybrid365 app is where you train, log it and see
          it working.
        </p>
      </div>

      <AttributedLink href={insideAppHref("start")} className="group mt-[18px] block text-center">
        <span className="flex h-[290px] items-start justify-center overflow-hidden [mask-image:linear-gradient(#000_72%,transparent)]">
          <AppScreenImage
            screen={APP_SCREENS.coachedCheckIn}
            sizes="140px"
            className="-mr-6 mt-10 w-[140px] -rotate-[5deg] opacity-75"
          />
          <AppScreenImage
            screen={APP_SCREENS.coachedToday}
            sizes="200px"
            className="relative z-10 w-[200px]"
          />
          <AppScreenImage
            screen={APP_SCREENS.trackHabits}
            sizes="140px"
            className="-ml-6 mt-10 w-[140px] rotate-[5deg] opacity-75"
          />
        </span>
        <span className={startTextLink}>See what&apos;s inside →</span>
      </AttributedLink>

      <ul className="mx-auto mt-[22px] grid max-w-[560px] grid-cols-4 gap-1.5">
        {PROOF.map((person) => (
          <li key={person.name} className="flex flex-col items-center gap-2 text-center">
            <Image
              src={person.src}
              alt={person.alt}
              width={60}
              height={60}
              className="h-[60px] w-[60px] rounded-full border border-white/20 object-cover"
            />
            <span className="text-xs font-bold leading-[1.35]">
              {person.name}
              <br />
              <span className="text-[#f4d23c]">{person.metric}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
