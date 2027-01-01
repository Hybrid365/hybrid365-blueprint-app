"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import {
  START_EMPTY,
  parseStartAnswers,
  type StartAnswers,
  type StartScreen,
} from "@/app/lib/start/startFlow";
import { StartDetailsStep } from "./StartDetailsStep";
import { StartGoalStep } from "./StartGoalStep";
import { StartResult } from "./StartResult";
import { StartSupportStep } from "./StartSupportStep";
import { StartWhenStep } from "./StartWhenStep";
import { cn } from "@/lib/utils";

const KEY = "h365_start_v3";
const STEPS: readonly StartScreen[] = ["goal", "support", "when", "details"];

/** Answers live in sessionStorage so leaving for another page and coming back keeps them. */
let current: StartAnswers | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getAnswers(): StartAnswers {
  if (!current) {
    try {
      current = parseStartAnswers(sessionStorage.getItem(KEY));
    } catch {
      current = START_EMPTY;
    }
  }
  return current;
}

function saveAnswers(next: Partial<StartAnswers>) {
  current = { ...getAnswers(), ...next };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    /* private browsing: answers stay in memory */
  }
  listeners.forEach((listener) => listener());
}

function previous(answers: StartAnswers): Partial<StartAnswers> {
  switch (answers.screen) {
    case "when":
      return { screen: "support" };
    case "details":
      return { screen: "when" };
    case "result":
      return answers.talk ? { talk: false } : { screen: "when" };
    default:
      return { screen: "goal" };
  }
}

function StartSteps({ screen }: { screen: StartScreen }) {
  const at = STEPS.indexOf(screen);
  if (at < 0) return null;
  return (
    <ol
      aria-label={`Step ${at + 1} of ${STEPS.length}`}
      className="flex items-center justify-center gap-2"
    >
      {STEPS.map((step, i) => (
        <li
          key={step}
          aria-hidden
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full border text-[13px] font-black",
            i === at && "border-[#f4d23c] bg-[#f4d23c] text-[#111]",
            i < at && "border-[#f4d23c] bg-[#050505] text-[#f4d23c]",
            i > at && "border-white/28 bg-[#050505] text-white/60"
          )}
        >
          {i < at ? "✓" : i + 1}
        </li>
      ))}
    </ol>
  );
}

export function StartExperience({ isPreview = false }: { isPreview?: boolean }) {
  const answers = useSyncExternalStore(subscribe, getAnswers, () => START_EMPTY);
  const { screen, goal, talk } = answers;
  const view = `${screen}-${talk}`;
  const topRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const go = useCallback((next: Partial<StartAnswers>) => {
    moved.current = true;
    saveAnswers(next);
  }, []);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    window.scrollTo(0, 0);
    topRef.current?.focus({ preventScroll: true });
  }, [view]);

  return (
    <div ref={topRef} tabIndex={-1} className="outline-none">
      <div className="relative z-20 mx-auto flex min-h-[56px] max-w-[1120px] items-center justify-center px-4 lg:px-10">
        {screen !== "goal" ? (
          <button
            type="button"
            onClick={() => go(previous(answers))}
            className="absolute left-4 min-h-[44px] text-sm font-bold text-white/75 transition hover:text-white lg:left-10"
          >
            ← Back
          </button>
        ) : null}
        <StartSteps screen={screen} />
      </div>

      {screen === "goal" || !goal ? (
        <StartGoalStep
          onPick={(id) =>
            go({ goal: id, screen: "support", talk: false, when: id === goal ? answers.when : null })
          }
        />
      ) : screen === "support" ? (
        <StartSupportStep goal={goal} onPick={(support) => go({ support, screen: "when" })} />
      ) : screen === "when" ? (
        <StartWhenStep
          goal={goal}
          onPick={(when) =>
            go({ when, talk: false, screen: answers.saved ? "result" : "details" })
          }
        />
      ) : screen === "details" ? (
        <StartDetailsStep
          answers={answers}
          isPreview={isPreview}
          onSaved={(name) => go({ name, saved: true, talk: false, screen: "result" })}
        />
      ) : (
        <StartResult
          answers={answers}
          onTalk={() => go({ talk: true })}
          onRestart={() => go({ screen: "goal", talk: false })}
        />
      )}
    </div>
  );
}
