/**
 * Hybrid 75, 2027: page copy and the one sign-up switch.
 *
 * Keep HYBRID75_SIGNUPS_OPEN false until the go decision. While it is false the
 * page returns 404 on the live site and the form can't be used. Before it turns
 * true, Kieran needs to confirm: price, cancelling terms, dates, founder times,
 * and that the app opens week 1 free for 7 days and can unlock the rest.
 * The page also promises: free daily ticks for all 75 days, the group link and
 * plans with 3 runs and 2 lifts a week (2 and 2 for new runners), and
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
    body: "Open the app, do your first session and tick off your day.",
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
    title: "Tick off your day",
    body: "Training, food and water. It takes a few seconds.",
    src: `${H75_IMG}/app-basics.webp`,
    alt: "Hybrid365 app showing daily habits, with water and protein ticked off",
  },
] as const;

/** Agreed by Kieran, 1 January 2027. The launch post and app brief use the same six. */
export const H75_RULES = [
  {
    title: "Run",
    when: "3 times a week",
    body: "Any pace. Your plan sets the distance. New to running? Do 2 run-walks.",
    src: `${H75_IMG}/rule-train.webp`,
    alt: "Kieran Higgs running on a treadmill",
    crop: "object-top",
  },
  {
    title: "Lift heavy",
    when: "2 times a week",
    body: "Heavy for you. Last reps hard, form still good.",
    src: `${H75_IMG}/kieran-strength.webp`,
    alt: "Kieran Higgs lifting a dumbbell",
    crop: "object-[60%_50%]",
  },
  {
    title: "Mobility",
    when: "Once or twice a week",
    body: "10 minutes or more. Rest days are ideal.",
    src: `${H75_IMG}/rule-move.webp`,
    alt: "Kieran Higgs walking on a running track",
    crop: "object-top",
  },
  {
    title: "Eat clean",
    when: "Every day",
    body: "Mostly whole foods, protein in every meal. Nothing is banned.",
    src: `${H75_IMG}/rule-protein.webp`,
    alt: "Kieran Higgs sitting in the gym",
    crop: "object-center",
  },
  {
    title: "Drink 3–4 litres",
    when: "Every day",
    body: "Spread it out. Smaller, or a rest day? 2–3 litres.",
    src: `${H75_IMG}/rule-water.webp`,
    alt: "Kieran Higgs drinking from a bottle of water",
    crop: "object-center",
  },
  {
    title: "Log it",
    when: "Every day",
    body: "Tick off your day in the app before bed.",
    src: `${H75_IMG}/rule-log.webp`,
    alt: "Hybrid365 app showing daily habits being ticked off",
    crop: "object-top",
  },
] as const;

/** Same questions the app's plan builder already uses. */
export const H75_QUESTIONS = [
  { q: "Where are you now?", options: ["Beginner", "Intermediate", "Advanced"], picked: 0 },
  { q: "What’s your goal?", options: ["Run faster", "Get stronger", "Get fitter all round"], picked: 2 },
  { q: "How many days can you train?", options: ["4", "5"], picked: 0 },
  { q: "What kit do you have?", options: ["Full gym", "Home gym", "Not much", "Outdoors"], picked: 1 },
] as const;

/** Depends on Kieran keeping the daily ticks free after day 7. */
export const H75_FREE = [
  "The six rules and your daily ticks",
  "The Telegram group chat",
  "A Saturday Test every week",
  "Your day count, up to 60 and beyond",
] as const;

export const H75_FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. Joining, the six rules, your daily ticks, the group chat and the Saturday Tests are free for all 75 days. Your personal programme is free for the first 7 days. If you want to keep it after that, it’s £39.99 a month.",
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
    a: "Yes. Do your own training, stick to the six rules, tick off each day and check in with the group.",
  },
  {
    q: "What if I miss a few days?",
    a: "Carry on with the next one. You need 60 days out of 75 to finish, and you never go back to day one.",
  },
  {
    q: "Is my programme really personal?",
    a: "Yes. It’s built by the Hybrid365 app from your answers: your level, your goal, your days and your kit. Someone with a full gym and five days won’t get the same plan as someone training at home four days a week.",
  },
  {
    q: "What makes a day count?",
    a: "Do what’s on your plan that day, eat clean, drink your water and log it. A planned rest day counts. So does resting because you’re ill or hurt.",
  },
  {
    q: "I’ve never run before. Can I do it?",
    a: "Yes, if you’re well enough to exercise. Choose Beginner and you do 2 run-walks a week instead of 3 runs. Walk whenever you need to.",
  },
  {
    q: "Do I have to drink 4 litres?",
    a: "No. 3 to 4 litres suits most people on training days. If you’re smaller, or it’s a rest day, aim for 2 to 3. Spread it through the day and never force down a lot at once. If you have a heart or kidney condition, or you’ve been told to limit fluids, follow your doctor’s advice instead. Your day still counts.",
  },
  {
    q: "What if something hurts?",
    a: "Stop and rest. Those days still count. Get it checked if it doesn’t settle. This is a training plan, not medical advice or rehab.",
  },
  {
    q: "Should I check with a doctor first?",
    a: "Yes, if you have a heart or kidney condition, chest pain, dizziness or an injury, if you’re pregnant or recently gave birth, or if you’ve been told to limit exercise.",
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
