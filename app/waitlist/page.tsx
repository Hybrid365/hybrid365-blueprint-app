import type { Metadata } from "next";
import { isWaitlistTrackId } from "@/app/lib/trackWaitlist";
import { StartShell } from "@/components/start/StartShell";
import { TrackWaitlistForm } from "@/components/waitlist/TrackWaitlistForm";

export const metadata: Metadata = {
  title: "Join the Track waitlist | Hybrid365",
  description: "Leave your details and we'll message you when Hybrid365 Track places open.",
};

export default async function WaitlistPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { track } = await searchParams;

  return (
    <StartShell showLogin>
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-xl">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f4d23c]">
            Hybrid365 Track
          </p>
          <h1 className="text-[clamp(1.75rem,5vw,2.75rem)] font-black uppercase leading-[0.92] tracking-[-0.04em] text-white">
            Join the waitlist
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/60">
            Track places aren&apos;t open right now. Leave your details and I&apos;ll message you when they
            are. There&apos;s nothing to pay today.
          </p>
          <div className="mt-8">
            <TrackWaitlistForm initialTrack={isWaitlistTrackId(track) ? track : null} />
          </div>
        </div>
      </section>
    </StartShell>
  );
}
