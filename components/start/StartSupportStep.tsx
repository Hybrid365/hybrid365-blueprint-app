import { CircleHelp } from "lucide-react";
import { APP_SCREENS, type AppScreen } from "@/app/lib/homepage/appScreens";
import {
  START_GOAL_NAME,
  type StartGoalId,
  type StartSupportId,
} from "@/app/lib/start/startFlow";
import { START_GOAL_PHOTO } from "./startPhotos";
import {
  AppScreenImage,
  StartChevron,
  StartSplit,
  startEyebrow,
  startHeadingMid,
  startMuted,
  startPill,
  startRow,
  startSection,
} from "./startUi";
import { cn } from "@/lib/utils";

function SupportOption({
  title,
  body,
  screen,
  onClick,
}: {
  title: string;
  body: string;
  screen: AppScreen;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-[172px] w-full grid-cols-[minmax(0,1fr)_116px] gap-3.5 overflow-hidden rounded-md border border-white/14 bg-[#101010] pl-4 pr-3.5 text-left transition hover:border-[#f4d23c]/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4d23c] lg:h-[196px] lg:grid-cols-[minmax(0,1fr)_150px] lg:pl-6"
    >
      <span className="self-center">
        <span className="block text-[21px] font-black uppercase leading-none tracking-[-0.02em]">
          {title}
        </span>
        <span className={cn("mb-3 mt-2 block text-sm leading-[1.4]", startMuted)}>{body}</span>
        <span className={startPill}>App included</span>
      </span>
      <AppScreenImage screen={screen} sizes="150px" className="mt-4 w-full self-start" />
    </button>
  );
}

export function StartSupportStep({
  goal,
  onPick,
}: {
  goal: StartGoalId;
  onPick: (id: StartSupportId) => void;
}) {
  return (
    <section className={startSection}>
      <StartSplit photo={START_GOAL_PHOTO[goal]} hidePhotoOnPhone>
        <p className={startEyebrow}>{START_GOAL_NAME[goal]}</p>
        <h1 className={cn(startHeadingMid, "mt-2.5")}>How do you want to be coached?</h1>
        <p className={cn("mt-2.5 text-base leading-[1.45]", startMuted)}>
          Both include the Hybrid365 app.
        </p>
        <div className="mt-[18px] flex flex-col gap-2.5">
          <SupportOption
            title="Coach me"
            body="Your coach builds your week, reads your check-ins and adjusts it."
            screen={APP_SCREENS.coachedToday}
            onClick={() => onPick("coach")}
          />
          <SupportOption
            title="Give me a plan"
            body="Your programme, built on Kieran's coaching rules. You follow it yourself."
            screen={goal === "hyrox" ? APP_SCREENS.hyroxTrackToday : APP_SCREENS.hybridTrackToday}
            onClick={() => onPick("plan")}
          />
          <button type="button" onClick={() => onPick("unsure")} className={startRow}>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#f4d23c]/45 text-[#f4d23c]">
              <CircleHelp className="h-5 w-5" strokeWidth={2.2} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] font-black uppercase tracking-[-0.01em]">
                I&apos;m not sure
              </span>
              <span className={cn("mt-1 block text-sm leading-[1.4]", startMuted)}>
                Point me in the right direction.
              </span>
            </span>
            <StartChevron />
          </button>
        </div>
      </StartSplit>
    </section>
  );
}
