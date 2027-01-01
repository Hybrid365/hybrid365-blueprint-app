/**
 * Privacy notice. What is collected, and which services hold it, was read from the code on
 * 1 January 2027; update this file when a form or a service changes.
 *
 * The facts below can only come from Kieran. Until every one is filled in, /privacy stays "not
 * found" on the live site and no form links to it, so an unfinished notice can't be published.
 */

type Fact = {
  /** Kieran's confirmed answer. */
  answer: string | null;
  /** Shown highlighted on drafts while the answer is missing. */
  needed: string;
};

export const PRIVACY_FACTS = {
  updated: { answer: null, needed: "date this goes live" },
  business: { answer: null, needed: "legal business name, e.g. a sole trader's full name or a limited company and its number" },
  address: { answer: null, needed: "business postal address" },
  email: { answer: null, needed: "email address for privacy requests" },
  enquiryRetention: { answer: null, needed: "how long you keep enquiries and unsuccessful applications (suggested: 12 months)" },
  memberRetention: { answer: null, needed: "how long you keep training records after someone leaves (suggested: 12 months)" },
  paymentRetention: { answer: null, needed: "how long you keep payment records (ask your accountant)" },
  healthConsent: { answer: null, needed: "how members give explicit consent for health information (the app has no consent step for this yet)" },
  transfers: { answer: null, needed: "the safeguard each overseas service relies on, from its data agreement" },
  marketing: { answer: null, needed: "whether Kit sends marketing emails, and to whom" },
  minimumAge: { answer: null, needed: "minimum age to join" },
} as const satisfies Record<string, Fact>;

export type PrivacyFactId = keyof typeof PRIVACY_FACTS;

export const PRIVACY_COMPLETE = Object.values<Fact>(PRIVACY_FACTS).every((fact) => fact.answer);

/** Drafts are readable on previews and local builds, never on the live site. */
export const PRIVACY_IS_PUBLIC = PRIVACY_COMPLETE;
export const PRIVACY_IS_VISIBLE = PRIVACY_COMPLETE || process.env.VERCEL_ENV !== "production";

/** {name} marks a fact above. */
export const PRIVACY_SECTIONS: readonly {
  title: string;
  body?: readonly string[];
  list?: readonly (readonly [string, string])[];
  after?: readonly string[];
}[] = [
  {
    title: "Who we are",
    body: [
      "Hybrid365 is run by {business}, {address}. We decide how your information is used and are responsible for it.",
      "For anything about your information, email {email}.",
    ],
  },
  {
    title: "What we collect",
    list: [
      ["When you enquire", "Your first name, Instagram handle, goal and, if you give them, your email, race plans and HYROX time."],
      ["When you apply for coaching", "Your name, email, goals, training and results, and why you want coaching. Depending on the form, also your Instagram, location, age, phone number, and any injuries you tell us about."],
      ["When you ask for a free week", "Your first name, email, goal, training days, equipment, experience, 5K time and any notes."],
      ["When you use the app", "Your login email, assessment answers, sessions, test results, habits, check-ins and notes."],
      ["When you pay", "Your email and the status of your payment or membership. Whop or Stripe takes the payment, so we never see your full card number."],
      ["When you message us", "What you send us on Instagram, Telegram or email."],
      ["How you found us", "The link or campaign that brought you to a form, and the page you sent it from."],
    ],
  },
  {
    title: "Health information",
    body: [
      "Some answers are about your health, such as injuries, sleep, stress, soreness, recovery and bodyweight. We use them only to plan and adjust your training safely.",
      "The law gives this information extra protection. We rely on your explicit consent to use it: {healthConsent}. You can withdraw your consent at any time by emailing {email}.",
    ],
  },
  {
    title: "Why we use it",
    list: [
      ["To reply to you and consider your application", "You asked us to, before agreeing to coaching. For general enquiries, we have a legitimate interest in answering you."],
      ["To provide your plan, coaching and app", "We need it to deliver what you signed up for."],
      ["To see which posts and pages bring people to us", "We have a legitimate interest in knowing what works."],
      ["To send marketing emails", "{marketing}. Every marketing email has an unsubscribe link."],
      ["To keep payment records", "The law requires it."],
    ],
    after: [
      "If you leave out something a form marks as required, we can't reply, build your plan or set up your account. Everything else is optional.",
      "Free weeks and Track plans are built automatically from your answers. Coaching applications are always read by a person.",
      "We don't sell your information.",
    ],
  },
  {
    title: "Who we share it with",
    body: ["These services store or process information for us, and only see what they need:"],
    list: [
      ["Supabase", "Our database and app login, hosted in Ireland."],
      ["Vercel", "Runs this website and the app."],
      ["Airtable", "Stores free week plans."],
      ["Kit", "Sends emails to people who ask for a free week or apply for Hybrid 1-1."],
      ["Whop and Stripe", "Take payments. Each also has its own privacy policy."],
      ["Instagram and Telegram", "Carry messages when you contact us there or join our group."],
      ["Anthropic", "Provides Claude, the AI assistant we use to organise enquiries and prepare replies."],
    ],
    after: [
      "If you join a challenge leaderboard, other people can see the name and points shown on it.",
      "We may also share information where the law requires it.",
    ],
  },
  {
    title: "Information sent outside the UK",
    body: ["Some of these services hold information outside the UK, including in the United States. It is protected by {transfers}."],
  },
  {
    title: "How long we keep it",
    list: [
      ["Enquiries and unsuccessful applications", "{enquiryRetention}"],
      ["Coaching, training and check-in records", "{memberRetention}"],
      ["Payment records", "{paymentRetention}"],
    ],
  },
  {
    title: "Cookies and videos",
    body: [
      "We use cookies to keep you logged in, and small browser storage to remember your answers and choices on this device. We don't use advertising cookies.",
      "Some pages include YouTube videos. YouTube may use its own cookies when you play one.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You can ask for a copy of your information, or ask us to correct it, delete it, limit how we use it or move it to another service. You can object to us using it, and you can withdraw consent at any time.",
      "Email {email}. It's free, and we'll reply within one month.",
    ],
  },
  {
    title: "Complaints",
    body: [
      "If you're unhappy with how we've used your information, email {email}. We'll confirm we've received your complaint within 30 days, look into it and tell you the outcome.",
      "You can also complain to the Information Commissioner's Office, the UK regulator, at ico.org.uk/make-a-complaint.",
    ],
  },
  {
    title: "Age",
    body: ["Hybrid365 is for people aged {minimumAge} and over."],
  },
  {
    title: "Changes",
    body: ["If this notice changes, we'll update this page. Last updated: {updated}."],
  },
];
