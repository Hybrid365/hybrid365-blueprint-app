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
  H75_HOW,
  H75_IMG,
  H75_LEVELS,
  H75_RULES,
  H75_TABLE,
  HYBRID75_SIGNUPS_OPEN,
} from "@/components/hybrid75-2027/hybrid75Copy";

const title = "Hybrid 75: 75-day run and lift challenge, first 7 days free | Hybrid365";
const description =
  "Get a 12-week plan built around you and use the app free for 7 days. Rest days count and there are no restarts. Starts Monday 1 February 2027.";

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
              <HomepageEyebrow>First 7 days free · Starts 1 February</HomepageEyebrow>
              <h1 className="font-black uppercase leading-[0.86] tracking-[-0.05em] text-[clamp(2.4rem,13vw,5.5rem)] md:text-[clamp(2.9rem,6.6vw,5.5rem)]">
                75 days.
                <span className="block text-[#f4d23c]">No restarts.</span>
              </h1>
              <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-white/75 sm:text-lg">
                Get a 12-week plan built around you, and use the app free for 7 days. Train, tick off
                your basics and check in with the group. Then decide if you want to unlock the rest.
              </p>
              <JoinButton className="mt-7 w-full sm:w-auto" />
              <p className="mt-4 text-sm text-white/60">
                No card needed · Over-18s · £39.99 a month to unlock the rest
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

        <HomepageSection variant="accent" className={section}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <HomepageHeading className={h2}>Built to be finished</HomepageHeading>
              <div className={`mt-5 max-w-xl space-y-4 ${body}`}>
                <p>
                  Most challenges send you back to day one when you slip. That teaches you to quit in
                  week three.
                </p>
                <p className="font-semibold text-white">
                  Hybrid 75 asks for 60 good days out of 75. Rest days count. If you miss a session, do
                  the next one.
                </p>
                <p>
                  You’ll finish with something better than a streak: a test result you can compare with
                  week one.
                </p>
              </div>
            </div>
            <SeventyFiveGrid />
          </div>
        </HomepageSection>

        <HomepageSection id="how-it-works" variant="dark" className={section}>
          <HomepageHeading className={h2}>Try it properly for 7 days</HomepageHeading>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/[0.1] bg-white/[0.1] md:grid-cols-3">
            {H75_HOW.map((step) => (
              <li key={step.when} className="bg-[#080808] p-6 sm:p-8">
                <p className="flex items-center gap-3 text-sm font-bold text-[#f4d23c]">
                  {step.when}
                  {"tag" in step ? (
                    <span className="rounded-full bg-[#f4d23c] px-2.5 py-0.5 text-xs font-black text-[#050505]">
                      {step.tag}
                    </span>
                  ) : null}
                </p>
                <h3 className="mt-3 text-2xl font-black uppercase leading-none tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className={`mt-4 ${body}`}>{step.body}</p>
              </li>
            ))}
          </ol>
        </HomepageSection>

        <HomepageSection id="a-day" className={`${section} overflow-hidden`}>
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

        <HomepageSection id="rules" variant="dark" className={section}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <HomepageHeading className={h2}>
                Five rules.
                <span className="block text-[#f4d23c]">That’s it.</span>
              </HomepageHeading>
              <div className="relative mt-8 hidden aspect-[2/1] overflow-hidden rounded-md lg:block">
                <Image
                  src={`${H75_IMG}/kieran-strength.webp`}
                  alt="Kieran Higgs lifting a dumbbell in the gym"
                  fill
                  sizes="460px"
                  className="object-cover"
                />
              </div>
            </div>
            <ol className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
              {H75_RULES.map((rule, i) => (
                <li key={rule.title} className="grid grid-cols-[2.75rem_1fr] py-5 sm:grid-cols-[4rem_1fr]">
                  <span className="text-3xl font-black leading-none tabular-nums text-[#f4d23c] sm:text-4xl">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-black leading-tight tracking-[-0.02em] sm:text-xl">
                      {rule.title}
                    </h3>
                    <p className={`mt-1.5 ${body}`}>{rule.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </HomepageSection>

        <HomepageSection id="who" className={section}>
          <HomepageHeading className={h2}>Start where you are</HomepageHeading>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/[0.1] bg-white/[0.1] md:grid-cols-3">
            {H75_LEVELS.map((level) => (
              <li key={level.days} className="flex items-center gap-5 bg-[#080808] p-6 md:block md:p-8">
                <p className="shrink-0 text-[#f4d23c]">
                  <span className="block text-6xl font-black leading-none tracking-[-0.05em]">
                    {level.days}
                  </span>
                  <span className="text-sm font-bold">days</span>
                </p>
                <p className={`md:mt-5 ${body}`}>{level.body}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-2xl ${body}`}>
            Not sure? Pick fewer days. Finishing matters more than starting big. Tell us what kit you
            have and anything you need to work around.
          </p>
        </HomepageSection>

        <HomepageSection id="what-you-get" variant="dark" className={section}>
          <HomepageHeading className={h2}>Free, and what you can unlock</HomepageHeading>
          <div className="mt-10 overflow-hidden rounded-md border border-white/[0.12]">
            <table className="w-full table-fixed border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="bg-[#0c0c0c]">
                  <th className="w-[44%] p-4 sm:p-5">
                    <span className="sr-only">What you get</span>
                  </th>
                  <th scope="col" className="p-4 font-black sm:p-5">Free</th>
                  <th scope="col" className="bg-[#f4d23c] p-4 font-black text-[#050505] sm:p-5">
                    Unlocked
                    <span className="block text-xs font-bold sm:text-sm">£39.99 a month</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {H75_TABLE.map((row) => (
                  <tr key={row.item} className="border-t border-white/[0.1] align-top">
                    <th scope="row" className="p-4 font-semibold sm:p-5">{row.item}</th>
                    <td className="p-4 text-white/70 sm:p-5">{row.free}</td>
                    <td className="bg-[#f4d23c]/[0.07] p-4 sm:p-5">{row.paid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </HomepageSection>

        <HomepageSection id="kieran" className={section}>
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
              <HomepageHeading className={h2}>Join Hybrid 75</HomepageHeading>
              <ol className={`mt-8 space-y-6 ${body}`}>
                {[
                  ["Tell us how you train.", "Do it by Saturday 30 January so your plan is ready for day 1."],
                  ["Join the group and say hello.", ""],
                  ["Open your plan on Monday 1 February.", "Your 7 free days start then."],
                ].map(([lead, rest], i) => (
                  <li key={lead} className="grid grid-cols-[2.25rem_1fr]">
                    <span className="text-xl font-black leading-tight text-[#f4d23c]">{i + 1}</span>
                    <span>
                      <strong className="text-white">{lead}</strong> {rest}
                    </span>
                  </li>
                ))}
              </ol>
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
