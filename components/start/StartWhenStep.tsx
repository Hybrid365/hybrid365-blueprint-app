import { START_GOAL_NAME, START_WHEN, type StartGoalId } from "@/app/lib/start/startFlow";
import { START_GOAL_PHOTO } from "./startPhotos";
import {
  StartChevron,
  StartSplit,
  startEyebrow,
  startHeadingMid,
  startRow,
  startSection,
} from "./startUi";
import { cn } from "@/lib/utils";

export function StartWhenStep({
  goal,
  onPick,
}: {
  goal: StartGoalId;
  onPick: (when: number) => void;
}) {
  return (
    <section className={startSection}>
      <StartSplit photo={START_GOAL_PHOTO[goal]} priority>
        <p className={startEyebrow}>{START_GOAL_NAME[goal]}</p>
        <h1 className={cn(startHeadingMid, "mt-2.5")}>
          {goal === "hyrox" ? "When's your next race?" : "When do you want to start?"}
        </h1>
        <div className="mt-[22px] flex flex-col gap-2.5">
          {START_WHEN[goal].map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => onPick(i)}
              className={cn(startRow, "min-h-[64px] py-3")}
            >
              <span className="min-w-0 flex-1 text-[17px] font-extrabold">{label}</span>
              <StartChevron />
            </button>
          ))}
        </div>
      </StartSplit>
    </section>
  );
}
