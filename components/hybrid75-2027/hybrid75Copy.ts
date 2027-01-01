/**
 * Hybrid 75, 2027: page copy and the one sign-up switch.
 *
 * Keep HYBRID75_SIGNUPS_OPEN false until the go decision. While it is false the
 * page returns 404 on the live site and the form can't be used. Before it turns
 * true, Kieran needs to confirm: price, cancelling terms, dates, founder times,
 * and that the app opens week 1 free for 7 days and can unlock the rest.
 * The page also promises: free daily ticks for all 75 days, the group link and
 * questions straight after sign-up, and a plan that is ready straight away.
 * The form still needs somewhere to save (joint review with the app team).
 */
export const HYBRID75_SIGNUPS_OPEN: boolean = false;

export const H75_IMG = "/images/hybrid75-2027";
/** Matches the launch post cover. */
export const H75_NAME = "75 Hybrid Hard";
export const H75_CTA = "Join free";
export const H75_JOIN = "#join";

export const H75_HOW = [
  {
    when: "About 30 seconds",
    title: "Join free",
    body: "Your first name and email. No card.",
  },
  {
    when: "About 2 minutes",
    title: "Answer a few questions",
    body: "Your fitness now, your goal, your days and your kit. We use your answers to build your programme.",
  },
  {
    when: "Straight after",
    title: "Get in the group chat",
    body: "Say hello on Telegram and tell us the one thing you want from the 75 days.",
  },
  {
    when: "Monday 1 February",
    title: "Start day 1",
    body: "Open the app, do your first session and tick off your five.",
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
  {
    title: "Train",
    body: "Do today’s session, or take your planned rest. Both count.",
    src: `${H75_IMG}/rule-train.webp`,
    alt: "Kieran Higgs running on a treadmill",
  },
  {
    title: "Eat to train",
    body: "Have protein with every meal. No banned foods.",
    src: `${H75_IMG}/rule-protein.webp`,
    alt: "Kieran Higgs sitting in the gym",
  },
  {
    title: "Drink water",
    body: "Through the day, and more when you train.",
    src: `${H75_IMG}/rule-water.webp`,
    alt: "Kieran Higgs drinking from a bottle of water",
  },
  {
    title: "Move",
    body: "Ten minutes of walking or mobility.",
    src: `${H75_IMG}/rule-move.webp`,
    alt: "Kieran Higgs walking on a running track",
  },
  {
    title: "Sleep",
    body: "Protect it like a session.",
    src: `${H75_IMG}/rule-sleep.webp`,
    alt: "Kieran Higgs resting after training",
  },
] as const;

/** Same questions the app's plan builder already uses. */
export const H75_QUESTIONS = [
  { q: "Where are you now?", options: ["Beginner", "Intermediate", "Advanced"], picked: 0 },
  { q: "What’s your goal?", options: ["Run faster", "Get stronger", "Get fitter all round"], picked: 2 },
  { q: "How many days can you train?", options: ["3", "4", "5"], picked: 1 },
  { q: "What kit do you have?", options: ["Full gym", "Home gym", "Not much", "Outdoors"], picked: 1 },
] as const;

/** Depends on Kieran keeping the daily ticks free after day 7. */
export const H75_FREE = [
  "The five rules and your daily ticks",
  "The Telegram group chat",
  "A Saturday Test every week",
  "Your day count, up to 60 and beyond",
] as const;

export const H75_FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. Joining, the five rules, your daily ticks, the group chat and the Saturday Tests are free for all 75 days. Your personal programme is free for the first 7 days. If you want to keep it after that, it’s £39.99 a month.",
  },
  {
    q: "What happens after 7 days?",
    a: "You choose. Keep your programme for £39.99 a month, or carry on with the challenge for free using your own training. We never take a card when you join, so nothing is charged automatically.",
  },
  {
    q: "If I keep my programme, do I get all 12 weeks at once?",
    a: "No. The weeks open in stages over about two months. You can cancel.",
  },
  {
    q: "Can I finish the challenge without paying?",
    a: "Yes. Do your own training, tick off your five each day and check in with the group.",
  },
  {
    q: "What if I miss a few days?",
    a: "Carry on with the next one. You need 60 days out of 75 to finish, and you never go back to day one.",
  },
  {
    q: "Is my programme really personal?",
    a: "Yes. It’s built by the Hybrid365 app from your answers: your level, your goal, your days and your kit. Someone with a full gym and five days won’t get the same plan as someone training at home three days a week.",
  },
  {
    q: "What makes a day count?",
    a: "Train, plus any three of the other four rules. A planned rest day counts as training. So does resting because you’re ill or hurt.",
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
