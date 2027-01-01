import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomepageSmoothScroll } from "@/components/homepage/HomepageSmoothScroll";
import { HomepageEyebrow, HomepageHeading, HomepageSection } from "@/components/homepage/homepageUi";
import { AttributedLink } from "@/components/start/AttributedLink";
import { Hybrid75Form } from "@/components/hybrid75-2027/Hybrid75Form";
import { Hybrid75Sticky } from "@/components/hybrid75-2027/Hybrid75Sticky";
import { JoinButton, PhoneShot, SeventyFiveGrid } from "@/components/hybrid75-2027/Hybrid75Ui";
import {
  H75_DAY,
  H75_FAQ,
  H75_FREE,
  H75_HOW,
  H75_IMG,
  H75_NAME,
  H75_QUESTIONS,
  H75_RULES,
  HYBRID75_SIGNUPS_OPEN,
} from "@/components/hybrid75-2027/hybrid75Copy";

const title = "75 Hybrid Hard: six rules, 75 days and a programme built for you | Hybrid365";
const description =
  "Join free. Get a training programme built for your level, goal and kit, follow six simple rules and do it with a group. Starts Monday 1 February 2027.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, images: [`${H75_IMG}/kieran-road-run.webp`] },
  robots: HYBRID75_SIGNUPS_OPEN ? undefined : { index: false, follow: false },
};

const section = "border-b-0 !py-14 sm:!py-20";
const h2 = "text-balance text-[clamp(1.95rem,6vw,3.25rem)] leading-[0.98]";
const body = "text-[15px] leading-relaxed text-white/70 sm:text-base";

export default function Hybrid75Page() {
  // Previews show the draft. The live site doesn't until sign-ups open.
  if (!HYBRID75_SIGNUPS_OPEN && process.env.VERCEL_ENV === "production") notFound();

  return (
    <div className="overflow-x-clip bg-[#050505] text-white">
      <HomepageSmoothScroll />
      <header className="sticky top-0 z-50 border-b px-4 sm:px-6 lg:px-8 border-white/[0.06] bg-[#050505]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[56px] max-w-[1200px] items-center justify-between gap-4 sm:h-[64px]">
          <Link href="/" className="text-[13px] font-black uppercase tracking-[0.18em] sm:text-sm">
            Hybrid<span className="text-[#f4d23c]">365</span>
          </Link>
          {HYBRID75_SIGNUPS_OPEN ? null : (
            <span className="text-xs font-semibold text-white/60">Draft, sign-up is off</span>
          )}
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 pb-14 pt-9 sm:px-6 sm:pb-20 md:pt-14 lg:px-8">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <HomepageEyebrow>{H75_NAME} · Starts 1 February</HomepageEyebrow>
              <h1 className="font-black uppercase leading-[0.86] tracking-[-0.05em] text-[clamp(2.4rem,13vw,5.5rem)] md:text-[clamp(2.9rem,6.6vw,5.5rem)]">
                Six rules.
                <span className="block text-[#f4d23c]">75 days.</span>
              </h1>
              <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-white/75 sm:text-lg">
                Get your own training programme, built for your fitness, your goal and the kit you
                have. Follow six simple rules, with a group doing it alongside you.
              </p>
              <JoinButton className="mt-7 w-full sm:w-auto" />
              <p className="mt-4 max-w-[30rem] text-sm leading-relaxed text-white/70">
                <strong className="text-white">No card. Nothing to pay to finish the challenge.</strong>{" "}
                Your programme is free for 7 days, then £39.99 a month if you want to keep it.
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="relative ml-auto aspect-[4/5] w-[84%] overflow-hidden rounded-md">
                <Image
                  src={`${H75_IMG}/kieran-road-run.webp`}
                  alt="Kieran Higgs running on the road"
                  fill
                  priority
                  sizes="(min-width: 768px) 420px, 84vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
              </div>
              <PhoneShot
                src={H75_DAY[2].src}
                alt={H75_DAY[2].alt}
                priority
                className="absolute bottom-[-4%] left-0 w-[44%] !rounded-[1.7rem] !p-[5px] [&_img]:!rounded-[1.4rem]"
              />
            </div>
          </div>
        </section>

        <HomepageSection id="rules" variant="accent" className={`${section} overflow-hidden`}>
          <HomepageHeading className={h2}>The six rules</HomepageHeading>
          <p className={`mt-4 max-w-xl ${body}`}>Three for your week, three for every day. Your programme puts the runs and lifts on the right days.</p>
          <ol
            tabIndex={0}
            aria-label="The six rules"
            className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:px-0"
          >
            {H75_RULES.map((rule, i) => (
              <li
                key={rule.title}
                className="relative flex aspect-[4/5] w-[68vw] max-w-[290px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-md p-5 lg:aspect-[6/5] lg:w-auto lg:max-w-none"
              >
                <Image
                  src={rule.src}
                  alt={rule.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, 68vw"
                  className={`object-cover brightness-110 ${rule.crop}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/75 via-40% to-transparent to-75%" />
                <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#f4d23c] text-lg font-black leading-none text-[#050505]">
                  {i + 1}
                </span>
                <h3 className="relative text-2xl font-black uppercase leading-none tracking-[-0.03em]">
                  {rule.title}
                </h3>
                <p className="relative mt-2 font-bold text-[#f4d23c]">{rule.when}</p>
                <p className="relative mt-1.5 min-h-[3.9rem] text-[15px] leading-snug text-white/85 lg:min-h-[2.6rem]">
                  {rule.body}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-3xl font-black uppercase leading-none tracking-[-0.04em] sm:text-4xl">
                60 days out of 75.
                <span className="block text-[#f4d23c]">No restarts.</span>
              </h3>
              <p className={`mt-4 max-w-xl ${body}`}>
                Most challenges send you back to day one when you slip. Here, you miss a day and do the
                next one.
              </p>
            </div>
            <SeventyFiveGrid />
          </div>
        </HomepageSection>

        <HomepageSection id="your-programme" variant="dark" className={section}>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <HomepageHeading className={h2}>
                Same rules for everyone.
                <span className="block text-[#f4d23c]">A programme just for you.</span>
              </HomepageHeading>
              <p className={`mt-5 max-w-xl ${body}`}>
                You don’t get a copy of my training, or the same plan as everyone else. Tell us where
                you’re starting from and you get 12 weeks built for you, so you can keep going and
                build on each week.
              </p>
              <dl className="mt-8 space-y-5" aria-label="Example answers">
                {H75_QUESTIONS.map((item) => (
                  <div key={item.q}>
                    <dt className="font-bold">{item.q}</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {item.options.map((option, i) => (
                        <span
                          key={option}
                          className={
                            i === item.picked
                              ? "rounded-md bg-[#f4d23c] px-3.5 py-2 text-sm font-bold text-[#050505]"
                              : "rounded-md border border-white/20 px-3.5 py-2 text-sm text-white/65"
                          }
                        >
                          {option}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className={`mt-6 max-w-xl ${body}`}>
                You can also tell us about an injury or anything you need to work around.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[300px]">
              <PhoneShot src={H75_DAY[0].src} alt={H75_DAY[0].alt} />
              <p className="mt-4 text-center text-sm text-white/60">An example week in the app</p>
            </div>
          </div>
        </HomepageSection>

        <HomepageSection id="how-it-works" className={section}>
          <HomepageHeading className={h2}>From here to day 1</HomepageHeading>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/[0.1] bg-white/[0.1] sm:grid-cols-2 lg:grid-cols-4">
            {H75_HOW.map((step) => (
              <li key={step.when} className="bg-[#080808] p-6 sm:p-8">
                <p className="text-sm font-bold text-[#f4d23c]">
                  {step.when}
                </p>
                <h3 className="mt-3 text-2xl font-black uppercase leading-none tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className={`mt-4 ${body}`}>{step.body}</p>
              </li>
            ))}
          </ol>
          <JoinButton className="mt-8 w-full sm:w-auto" />
        </HomepageSection>

        <HomepageSection id="a-day" variant="dark" className={`${section} overflow-hidden`}>
          <HomepageHeading className={h2}>Small things, every day</HomepageHeading>
          <ol
            tabIndex={0}
            aria-label="A day in the challenge"
            className="-mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-10 md:px-0"
          >
            {H75_DAY.map((item) => (
              <li key={item.when} className="w-[72vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none">
                <p className="text-sm font-bold text-[#f4d23c]">{item.when}</p>
                <h3 className="mt-2 text-xl font-black uppercase leading-none tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className={`mt-3 min-h-[3.3rem] ${body}`}>{item.body}</p>
                <PhoneShot src={item.src} alt={item.alt} className="mt-6 max-w-[300px]" />
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-white/60">
            Screens from the Hybrid365 app, with example data. Your plan will be different.
          </p>
        </HomepageSection>

        <HomepageSection id="free" className={section}>
          <HomepageHeading className={h2}>What’s free</HomepageHeading>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-md bg-[#f4d23c] p-6 text-[#050505] sm:p-8">
              <h3 className="text-2xl font-black uppercase leading-none tracking-[-0.03em] sm:text-3xl">
                The challenge
              </h3>
              <p className="mt-2 font-bold">Free for all 75 days</p>
              <ul className="mt-5 space-y-2.5">
                {H75_FREE.map((item) => (
                  <li key={item} className="grid grid-cols-[1.5rem_1fr]">
                    <span aria-hidden className="font-black">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-white/20 bg-[#080808] p-6 sm:p-8">
              <h3 className="text-2xl font-black uppercase leading-none tracking-[-0.03em] sm:text-3xl">
                Your programme
              </h3>
              <p className="mt-2 font-bold text-[#f4d23c]">Free for your first 7 days</p>
              <div className={`mt-5 space-y-3 ${body}`}>
                <p>Week 1 is open, with every session ready to log.</p>
                <p>
                  Like it? Keep your programme for £39.99 a month. Weeks open in stages, and you can
                  cancel.
                </p>
                <p>
                  Don’t want to? Do nothing. You won’t be charged, and you can still finish the
                  challenge with your own training.
                </p>
              </div>
            </div>
          </div>
        </HomepageSection>

        <HomepageSection id="kieran" variant="dark" className={section}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[10/9] overflow-hidden rounded-md">
              <Image
                src={`${H75_IMG}/kieran-sled.webp`}
                alt="Kieran Higgs pushing a sled at a HYROX race"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <HomepageHeading className={h2}>I’m Kieran</HomepageHeading>
              <div className={`mt-5 max-w-xl space-y-4 ${body}`}>
                <p>
                  I’m a former professional footballer. I’ve had six ACL surgeries, and I now race
                  HYROX.
                </p>
                <p className="text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">
                  <span className="text-white/50">1:08:37</span> to{" "}
                  <span className="text-[#f4d23c]">56:20</span>
                  <span className="mt-1 block text-sm font-semibold tracking-normal text-white/60">
                    HYROX Pro Solo
                  </span>
                </p>
                <p>
                  I got there by structuring my training, building it up slowly and recovering from it.
                </p>
                <p>
                  This isn’t my training week. It’s the same principles at a level you can hold for 75
                  days.
                </p>
              </div>
            </div>
          </div>
        </HomepageSection>

        <HomepageSection id="join" variant="accent" className={section}>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <HomepageHeading className={h2}>Join {H75_NAME}</HomepageHeading>
              <p className={`mt-5 max-w-md ${body}`}>
                It takes about 30 seconds. Your questions and the group chat link come up on the next
                screen.
              </p>
              <p className={`mt-4 max-w-md ${body}`}>
                Join by Saturday 30 January to start with everyone on day 1. You can still join until
                Sunday 7 February.
              </p>
            </div>
            <Hybrid75Form />
          </div>
        </HomepageSection>

        <HomepageSection id="questions" variant="dark" className={section}>
          <HomepageHeading className={h2}>Questions</HomepageHeading>
          <div className="mt-8 max-w-3xl space-y-2">
            {H75_FAQ.map((item, i) => (
              <details
                key={item.q}
                open={i === 0}
                className="group rounded-md border border-white/[0.12] bg-[#0a0a0a]"
              >
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="shrink-0 text-xl text-[#f4d23c] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className={`px-5 pb-5 ${body}`}>
                  <p>{item.a}</p>
                  {"link" in item ? (
                    <AttributedLink
                      href={item.link.href}
                      className="mt-3 inline-block font-semibold text-[#f4d23c] underline underline-offset-4"
                    >
                      {item.link.label}
                    </AttributedLink>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </HomepageSection>

        <HomepageSection className={`${section} !pb-24 text-center`}>
          <HomepageHeading className="text-balance text-[clamp(2rem,7vw,4rem)] leading-[1]">
            Start on 1 February.
            <span className="block text-[#f4d23c]">Still be going on 16 April.</span>
          </HomepageHeading>
          <JoinButton className="mt-9 w-full sm:w-auto" />
        </HomepageSection>
      </main>
      <Hybrid75Sticky />
    </div>
  );
}
