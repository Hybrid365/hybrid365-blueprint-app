import { HYBRID_PERFORMANCE_NEXT } from "@/app/lib/hybrid-performance/hybridPerformanceStory";
import { StartNumber, startHeadingSmall } from "@/components/start/startUi";

export function HybridPerformanceNextSteps({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h2 className={startHeadingSmall}>{HYBRID_PERFORMANCE_NEXT.headline}</h2>
      <ol className="mt-4 space-y-4">
        {HYBRID_PERFORMANCE_NEXT.steps.map((step, i) => (
          <li key={step} className="flex gap-3.5 text-base leading-[1.45] text-white/84">
            <StartNumber n={i + 1} />
            <span className="pt-1">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
