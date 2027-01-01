import type { Metadata } from "next";
import { startHrefFromInsideApp } from "@/app/lib/start/startFlow";
import { InsideTheApp } from "@/components/inside-the-app/InsideTheApp";
import { StartShell } from "@/components/start/StartShell";

export const metadata: Metadata = {
  title: "Inside the app",
  description:
    "See the Hybrid365 app: today's session, logging, check-ins and daily habits, with Kieran's coaching behind it.",
};

export default async function InsideTheAppPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const startHref = startHrefFromInsideApp((await searchParams).from);
  return (
    <StartShell backHref={startHref} backLabel="Find my option">
      <InsideTheApp startHref={startHref} />
    </StartShell>
  );
}
