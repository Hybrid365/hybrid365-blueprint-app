/**
 * Hybrid 75, 2027: page copy and the one sign-up switch.
 *
 * Keep HYBRID75_SIGNUPS_OPEN false until the go decision. While it is false the
 * page returns 404 on the live site and the form can't be used. Before it turns
 * true, Kieran needs to confirm: price, cancelling terms, dates, founder times,
 * and that the app opens week 1 free for 7 days and can unlock the rest.
 * The form still needs somewhere to save (joint review with the app team).
 */
export const HYBRID75_SIGNUPS_OPEN: boolean = false;

export const H75_IMG = "/images/hybrid75-2027";
export const H75_CTA = "Start my 7 free days";
export const H75_JOIN = "#join";

export const H75_HOW = [
  {
    when: "Before day 1",
    title: "Tell us how you train",
    body: "Give us your days, your kit and your level. Your 12-week plan is built from your answers.",
  },
  {
    when: "Days 1 to 7",
    tag: "Free",
    title: "Use the app",
    body: "Week 1 of your plan is open. Log your sessions, tick off your basics each day and do your first Saturday Test.",
  },
  {
    when: "Day 8 onwards",
    title: "Decide",
    body: "Unlock the rest of your plan for £39.99 a month. Or stay in the group for free, follow the rules and do the Saturday Tests with your own training.",
  },
] as const;

export const H75_DAY = [
  {
    when: "Morning",
    title: "See what’s on",
    body: "Open your plan and see today’s session, or your rest day.",
    src: `${H75_IMG}/app-plan.webp`,
    alt: "Hybrid365 app showing week 1 sessions, with later weeks locked",
  },
  {
    when: "After training",
    title: "Log it",
    body: "Record how it went, then tell the group.",
    src: `${H75_IMG}/app-log.webp`,
    alt: "Hybrid365 app showing the form for logging a session",
  },
  {
    when: "Evening",
    title: "Tick off your basics",
    body: "Protein, water, movement and sleep. It takes a few seconds.",
    src: `${H75_IMG}/app-basics.webp`,
    alt: "Hybrid365 app showing daily habits, with water and protein ticked off",
  },
] as const;

export const H75_RULES = [
  { title: "Do your sessions", body: "Three to five a week. You choose how many." },
  { title: "Take your rest", body: "At least one full day a week. It counts." },
  {
    title: "Hit three of four basics each day",
    body: "Protein with every meal. Regular drinks. 10 minutes of walking or mobility. A good night’s sleep.",
  },
  { title: "Do the Saturday Test", body: "One short workout, scaled to you." },
  { title: "Check in on Sunday", body: "Tell the group your days done and how the week went." },
] as const;

export const H75_LEVELS = [
  { days: "3", body: "You’re new to this, or coming back after time off." },
  { days: "4", body: "You train most weeks." },
  { days: "5", body: "You already run and lift, and recover well." },
] as const;

export const H75_TABLE = [
  { item: "Week 1 of your plan", free: "Yes", paid: "Yes" },
  { item: "Weeks 2 to 12", free: "No", paid: "Yes, opening in stages" },
  { item: "Session logging", free: "First 7 days", paid: "Yes" },
  { item: "Telegram group, rules and Saturday Tests", free: "Yes", paid: "Yes" },
] as const;

export const H75_FAQ = [
  {
    q: "What’s free and what isn’t?",
    a: "The app and week 1 of your plan are free for 7 days. The Telegram group and the Saturday Tests are free for all 75. The rest of your plan is £39.99 a month.",
  },
  {
    q: "What happens after 7 days?",
    a: "Your plan locks unless you choose to unlock it. Nothing is charged automatically, because we don’t ask for a card.",
  },
  {
    q: "If I unlock it, do I get all 12 weeks at once?",
    a: "No. The weeks open in stages over about two months. You can cancel.",
  },
  {
    q: "Can I finish the challenge without paying?",
    a: "Yes. Follow the rules, do your own training and check in with the group.",
  },
  {
    q: "What if I miss a few days?",
    a: "Carry on with the next session. You need 60 days out of 75 to finish.",
  },
  {
    q: "I’ve never run before. Can I do it?",
    a: "Yes, if you’re well enough to exercise. Choose Beginner and three days, and walk whenever you need to.",
  },
  {
    q: "What if something hurts?",
    a: "Stop and rest. Those days still count. Get it checked if it doesn’t settle. This is a training plan, not medical advice or rehab.",
  },
  {
    q: "Should I check with a doctor first?",
    a: "Yes, if you have a heart condition, chest pain, dizziness or an injury, if you’re pregnant or recently gave birth, or if you’ve been told to limit exercise.",
  },
  {
    q: "Will I lose weight?",
    a: "That isn’t what we measure. There are no weigh-ins, photos or calorie targets.",
  },
  {
    q: "I have a HYROX race coming up. Is this for me?",
    a: "It will build general fitness, but it isn’t race preparation. Look at HYROX Team instead.",
    link: { href: "/hyrox-team", label: "See HYROX Team" },
  },
  {
    q: "Can I join late?",
    a: "Yes, until Sunday 7 February. You’ll still get seven full days from when your plan opens.",
  },
] as const;
