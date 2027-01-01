import Image from "next/image";
import { insideAppHref, recommend, type StartAnswers } from "@/app/lib/start/startFlow";
import {
  START_OFFERS,
  TALK_TO_KIERAN,
  recommendationWhy,
  type StartOffer,
} from "@/app/lib/start/startRecommendations";
import { AttributedLink } from "./AttributedLink";
import {
  AppScreenPair,
  StartChevron,
  StartNumber,
  StartSplit,
  StartTick,
  startCta,
  startEyebrow,
  startHeadingBig,
  startHeadingMid,
  startHeadingSmall,
  startMuted,
  startPill,
  startRow,
  startSection,
  startTextLink,
} from "./startUi";
import { cn } from "@/lib/utils";

function OfferSections({ offer, onTalk }: { offer: StartOffer; onTalk: () => void }) {
  const { app, proof } = offer;
  return (
    <>
      <section className={startSection}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <p className={startEyebrow}>In the app</p>
            <h2 className={cn(startHeadingMid, "mt-2.5")}>{app.headline}</h2>
            <ul className="mt-3">
              {app.points.map((point) => (
                <StartTick key={point}>{point}</StartTick>
              ))}
            </ul>
            <AttributedLink href={insideAppHref("start")} className={cn(startTextLink, "mt-1")}>
              Explore the app →
            </AttributedLink>
          </div>
          <AppScreenPair screens={app.screens} />
        </div>
      </section>

      <section className={startSection}>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-5">
          <article className="grid grid-cols-[36%_minmax(0,1fr)] overflow-hidden rounded-md border border-white/14 bg-[#0b0b0b]">
            <div className="relative min-h-[250px]">
              <Image
                src={proof.photo.src}
                alt={proof.photo.alt}
                fill
                sizes="(max-width: 1023px) 36vw, 200px"
                className="object-cover"
                style={{ objectPosition: proof.photo.position }}
              />
            </div>
            <div className="flex flex-col justify-center px-4 py-[18px]">
              <p className={startEyebrow}>{proof.label}</p>
              {proof.from ? (
                <p className="mt-2.5 text-xl font-black leading-none text-white/60">
                  {proof.from} <span className="text-[#f4d23c]">→</span>
                </p>
              ) : null}
              <p className="mt-1.5 text-[clamp(2.25rem,10vw,3.25rem)] font-black leading-none tracking-[-0.05em]">
                {proof.to}
              </p>
              <p className="mt-3 text-base font-black uppercase">{proof.who}</p>
              <p className={cn("mt-1.5 text-sm leading-[1.45]", startMuted)}>{proof.note}</p>
            </div>
          </article>
          <div className="pb-2 pt-3.5">
            <h2 className={startHeadingSmall}>What you get</h2>
            <ul className="mt-3">
              {offer.gets.map((item) => (
                <StartTick key={item}>{item}</StartTick>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={startSection}>
        <h2 className={startHeadingSmall}>What happens next</h2>
        <ol className="mt-3.5 grid gap-3.5 lg:grid-cols-3">
          {offer.next.map((text, i) => (
            <li key={text} className="flex items-start gap-3.5">
              <StartNumber n={i + 1} />
              <span className="pt-1 text-base leading-[1.4]">{text}</span>
            </li>
          ))}
        </ol>
        <button type="button" onClick={onTalk} className={cn(startRow, "mt-7")}>
          <Image
            src="/images/start/f-kieran.jpg"
            alt="Kieran Higgs, Hybrid365 founder"
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full object-cover"
          />
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-black uppercase">Talk to Kieran first</span>
            <span className={cn("mt-1 block text-sm leading-[1.4]", startMuted)}>
              Ask a question before you decide.
            </span>
          </span>
          <StartChevron />
        </button>
        <p className="mt-5 text-center">
          <AttributedLink
            href={offer.other.href}
            className="inline-block text-balance p-3 text-[15px] leading-normal text-white/75 underline underline-offset-4 transition hover:text-white"
          >
            {offer.other.label}
          </AttributedLink>
        </p>
      </section>
    </>
  );
}

function TalkOptions({ offers }: { offers: readonly StartOffer[] }) {
  return (
    <section className={startSection}>
      <h2 className={startHeadingSmall}>The two options</h2>
      <div className="mt-3.5 grid gap-3 lg:grid-cols-2 lg:gap-5">
        {offers.map((offer) => (
          <AttributedLink
            key={offer.href}
            href={offer.href}
            className={cn(startRow, "items-start")}
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] font-black uppercase">{offer.title}</span>
              <span className={cn("mt-1.5 block text-[15px] leading-[1.45]", startMuted)}>
                {offer.short}
              </span>
              <span className="mt-2.5 block text-sm font-extrabold text-[#f4d23c]">
                {offer.price}
              </span>
            </span>
            <StartChevron />
          </AttributedLink>
        ))}
      </div>
    </section>
  );
}

export function StartResult({
  answers,
  onTalk,
  onRestart,
}: {
  answers: StartAnswers;
  onTalk: () => void;
  onRestart: () => void;
}) {
  const id = answers.talk ? "talk" : recommend(answers);
  const top = id === "talk" ? TALK_TO_KIERAN : START_OFFERS[id];
  const why = id === "talk" ? TALK_TO_KIERAN.why : recommendationWhy(id, answers.when);
  const pair =
    answers.goal === "hyrox"
      ? [START_OFFERS["hyrox-team"], START_OFFERS["hyrox-track"]]
      : [START_OFFERS["hybrid-1-1"], START_OFFERS["hybrid-track"]];

  return (
    <>
      <section className={startSection}>
        <StartSplit photo={top.photo} priority>
          <p className={startEyebrow}>
            {answers.name ? `${answers.name}, we recommend` : "We recommend"}
          </p>
          <h1 className={cn(startHeadingBig, "mt-2.5")}>{top.title}</h1>
          <p className="mt-3.5 max-w-[44ch] text-[17px] leading-[1.45] text-white/84">{why}</p>
          <p className={cn(startPill, "mt-4 px-[15px] py-[9px] text-[15px]")}>{top.price}</p>
          <div className="mt-[18px] max-w-[460px]">
            {id === "talk" ? (
              <a href={top.href} className={startCta}>
                {top.cta}
              </a>
            ) : (
              <AttributedLink href={top.href} className={startCta}>
                {top.cta}
              </AttributedLink>
            )}
            <p className={cn("mt-2.5 text-center text-sm leading-[1.45]", startMuted)}>
              {top.under}
            </p>
          </div>
        </StartSplit>
      </section>

      {id === "talk" ? (
        <TalkOptions offers={pair} />
      ) : (
        <OfferSections offer={START_OFFERS[id]} onTalk={onTalk} />
      )}

      <p className="pb-12 text-center">
        <button
          type="button"
          onClick={onRestart}
          className="min-h-[44px] px-3 text-sm font-bold text-white/60 transition hover:text-white"
        >
          Change my answers
        </button>
      </p>
    </>
  );
}
