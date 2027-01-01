import type { Metadata } from "next";
import { HYBRID_PERFORMANCE_APPLY_PAGE } from "@/app/lib/hybrid-performance/hybridPerformanceStory";
import { PRIVACY_IS_PUBLIC } from "@/app/lib/privacy/privacyNotice";
import { HybridPerformanceApplyForm } from "@/components/hybrid-performance/HybridPerformanceApplyForm";
import { HybridPerformanceNextSteps } from "@/components/hybrid-performance/HybridPerformanceNextSteps";
import { StartShell } from "@/components/start/StartShell";
import { startEyebrow, startHeadingMid } from "@/components/start/startUi";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Apply | Hybrid365 Hybrid Performance 1-1" },
  description:
    "Apply for Hybrid Performance 1-1 coaching. Eight short questions and a reply within 24 hours.",
};

export default function HybridPerformanceApplyPage() {
  const copy = HYBRID_PERFORMANCE_APPLY_PAGE;

  return (
    <StartShell backHref={copy.backHref} backLabel={copy.backLabel}>
      <div className="mx-auto grid max-w-[1120px] gap-9 px-4 pb-16 pt-8 lg:grid-cols-[0.85fr_1fr] lg:gap-16 lg:px-10 lg:pt-14">
        <div>
          <p className={startEyebrow}>{copy.eyebrow}</p>
          <h1 className={cn(startHeadingMid, "mt-2.5")}>
            {copy.headline.map((line) => (
              <span key={line} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-3.5 max-w-[42ch] text-[17px] leading-normal text-white/84">{copy.body}</p>
          <HybridPerformanceNextSteps className="mt-7 hidden lg:block" />
        </div>
        <div>
          <HybridPerformanceApplyForm
            isPreview={process.env.VERCEL_ENV === "preview"}
            showPrivacyLink={PRIVACY_IS_PUBLIC}
          >
            <HybridPerformanceNextSteps className="mt-5 lg:hidden" />
          </HybridPerformanceApplyForm>
        </div>
      </div>
    </StartShell>
  );
}
