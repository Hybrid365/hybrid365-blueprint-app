import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PRIVACY_COMPLETE,
  PRIVACY_FACTS,
  PRIVACY_IS_VISIBLE,
  PRIVACY_SECTIONS,
  type PrivacyFactId,
} from "@/app/lib/privacy/privacyNotice";
import { StartShell } from "@/components/start/StartShell";
import { startEyebrow, startHeadingMid } from "@/components/start/startUi";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "What Hybrid365 collects, why, who sees it and your rights.",
  robots: PRIVACY_COMPLETE ? undefined : { index: false },
};

/** Fills in {fact} markers, highlighting any Kieran still has to confirm. */
function Copy({ text }: { text: string }) {
  return text.split(/\{(\w+)\}/).map((part, i) => {
    if (i % 2 === 0) return part;
    const fact = PRIVACY_FACTS[part as PrivacyFactId];
    return (
      fact.answer ?? (
        <mark key={i} className="rounded-sm bg-[#f4d23c] px-1.5 py-0.5 font-bold text-[#050505] [box-decoration-break:clone]">
          To confirm: {fact.needed}
        </mark>
      )
    );
  });
}

export default function PrivacyPage() {
  if (!PRIVACY_IS_VISIBLE) notFound();

  return (
    <StartShell backHref="/" backLabel="Home">
      <article className="mx-auto max-w-[720px] px-4 pb-20 pt-10 text-base leading-[1.6] text-white/80 lg:pt-14">
        <p className={startEyebrow}>{PRIVACY_COMPLETE ? "Hybrid365" : "Draft, not published"}</p>
        <h1 className={cn(startHeadingMid, "mt-2.5")}>Privacy notice</h1>
        <p className="mt-4 text-[17px] text-white/90">
          What we collect, why we need it, who sees it and what you can ask us to do with it.
        </p>
        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-xl font-black tracking-tight text-white">{section.title}</h2>
            {section.body?.map((text) => (
              <p key={text} className="mt-3">
                <Copy text={text} />
              </p>
            ))}
            {section.list ? (
              <dl className="mt-3 divide-y divide-white/10 border-y border-white/10">
                {section.list.map(([term, detail]) => (
                  <div key={term} className="py-3.5 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <dt className="font-bold text-white">{term}</dt>
                    <dd className="mt-1 sm:mt-0">
                      <Copy text={detail} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {section.after?.map((text) => (
              <p key={text} className="mt-3">
                <Copy text={text} />
              </p>
            ))}
          </section>
        ))}
      </article>
    </StartShell>
  );
}
