import { HYBRID_PERFORMANCE_PLATFORM } from "@/app/lib/hybrid-performance/hybridPerformanceStory";
import {
  HomepageEyebrow,
  HomepageHeading,
  HomepageSection,
  SecondaryCta,
  homepageCtaClass,
} from "@/components/homepage/homepageUi";
import { AppScreenImage } from "@/components/start/startUi";

/** The coached app, shown with captures of the live screens. */
export function HybridPerformancePlatform() {
  const copy = HYBRID_PERFORMANCE_PLATFORM;

  return (
    <HomepageSection id="platform" variant="default" className="border-b-0 !py-12 sm:!py-16">
      <div className="max-w-3xl">
        <HomepageEyebrow>{copy.eyebrow}</HomepageEyebrow>
        <HomepageHeading className="text-[clamp(1.7rem,5.5vw,2.75rem)]">{copy.headline}</HomepageHeading>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">{copy.body}</p>
      </div>

      <div className="mt-8 grid gap-x-6 gap-y-9 md:grid-cols-2">
        {copy.features.map((feature) => (
          <article key={feature.title}>
            <div className="flex h-[330px] justify-center overflow-hidden rounded-md border border-white/10 bg-[radial-gradient(circle_at_50%_0,rgba(244,210,60,0.16),#0d0d0d_62%)] lg:h-[420px]">
              <AppScreenImage
                screen={feature.screen}
                sizes="280px"
                className="mt-[26px] w-[236px] self-start lg:w-[280px]"
              />
            </div>
            <h3 className="mt-4 text-[22px] font-black uppercase leading-[0.95] tracking-tight text-white">
              {feature.title}
            </h3>
            <p className="mt-2 max-w-md text-base leading-[1.45] text-white/66">{feature.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-8">
        <SecondaryCta href={copy.ctaHref} className={homepageCtaClass}>
          {copy.cta}
        </SecondaryCta>
      </div>
    </HomepageSection>
  );
}
