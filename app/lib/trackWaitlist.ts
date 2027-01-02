import { getWhopJoinUrl } from "@/app/lib/hybrid365PublicLinks";

/**
 * Track sales switch. While false, every public Track join button opens the
 * waitlist. Set to true to send them to the Whop checkout again.
 * Existing memberships and dashboard access do not depend on this.
 */
export const TRACK_SALES_OPEN: boolean = false;

export const WAITLIST_TRACKS = {
  hybrid: "Hybrid Performance Track",
  hyrox: "HYROX Track",
} as const;

export type WaitlistTrackId = keyof typeof WAITLIST_TRACKS;

export function isWaitlistTrackId(value: unknown): value is WaitlistTrackId {
  return value === "hybrid" || value === "hyrox";
}

export function getTrackJoinHref(track?: WaitlistTrackId): string {
  if (TRACK_SALES_OPEN) return getWhopJoinUrl();
  return track ? `/waitlist?track=${track}` : "/waitlist";
}

/** Button text: the page's own label when sales are open, otherwise the waitlist. */
export function trackJoinLabel(openLabel: string): string {
  return TRACK_SALES_OPEN ? openLabel : "Join the waitlist";
}

/** Saved as the enquiry's goal, so waitlist leads stand out in the existing list. */
export function waitlistGoal(track: WaitlistTrackId): string {
  return `Track waitlist: ${WAITLIST_TRACKS[track]}`;
}
