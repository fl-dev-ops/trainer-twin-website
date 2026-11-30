/**
 * Content for the 2026 homepage. Every line here is carried over from the
 * November homepage (components/home-nov) — same promise, same coaches, same
 * quotes, same team — so the redesign changes the presentation, not the claims.
 */

export { COACHES, type Coach } from "@/components/home-nov/coaches";

export const SOURCES = ["Courses", "Videos", "Books", "Posts"] as const;

export const PARTNERS = [
  { name: "Microsoft for Startups", src: "/home-nov/partners/microsoft.png", w: 53, h: 52 },
  { name: "AWS Activate", src: "/home-nov/partners/aws.png", w: 62, h: 38 },
  { name: "NVIDIA Inception", src: "/home-nov/partners/nvidia.png", w: 108, h: 72 },
  { name: "Startup India", src: "/home-nov/partners/startup-india.png", w: 322, h: 72, wordmark: true },
];

/** The three steps, in the words the intro video uses for them. */
export const STEPS = [
  {
    key: "build",
    title: "Build",
    body: "We read what you have already published: your courses, videos, books and posts. Our six-layer coaching pyramid captures how you think, not only what you say.",
    image: "/tt26/step-build.jpg",
    alt: "The coaching pyramid for Olga Sinenko: one exchange becomes a principle, layer by layer.",
  },
  {
    key: "calibrate",
    title: "Calibrate",
    body: "You test your twin and correct it. Every correction goes back into the twin’s brain, until its answers feel like yours.",
    image: "/tt26/step-calibrate.jpg",
    alt: "Olga Sinenko’s twin: 12 calibrations, 80 turns, 9 responses that felt off, 89% overall accuracy.",
  },
  {
    key: "deploy",
    title: "Deploy",
    body: "Put your twin wherever you need it and assign it to your learners. You see every session and every question they ask.",
    image: "/tt26/step-deploy.jpg",
    alt: "Twin agents for specific use cases, such as objection handling and when the client goes silent.",
  },
] as const;

export type StepKey = (typeof STEPS)[number]["key"];

export type ChatLine =
  | { who: "learner" | "twin" | "debrief"; text: string }
  | { who: "note"; text: string };

export type UseCase = {
  title: string;
  body: string;
  url: string;
  /** What the demo panel shows above the conversation. */
  stage: "call" | "roleplay" | "embed";
  lines: ChatLine[];
};

export const USE_CASES: UseCase[] = [
  {
    title: "Course Q&A",
    body: "Learners ask about your course and get answers in your words, any time.",
    url: "yourcourse.com/ask",
    stage: "call",
    lines: [
      { who: "learner", text: "Why do you open with a question instead of the pitch?" },
      { who: "twin", text: "Because people listen better once they’ve said their problem out loud. That’s step one of the method in module 3." },
    ],
  },
  {
    title: "After a live class or masterclass",
    body: "Learners clear their doubts that evening, with your recordings and material behind every answer.",
    url: "yourcourse.com/masterclass",
    stage: "call",
    lines: [
      { who: "learner", text: "From Saturday’s masterclass: what do I do if there’s silence after the price?" },
      { who: "twin", text: "Let the silence sit, then ask one open question." },
      { who: "note", text: "Masterclass recording, from 42:10" },
    ],
  },
  {
    title: "Role-play practice",
    body: "Learners choose a role-play, practise the conversation, then the twin debriefs them using your methodology.",
    url: "yourcourse.com/role-play",
    stage: "roleplay",
    lines: [
      { who: "twin", text: "As your buyer: “Honestly, your price is higher than the other quote.”" },
      { who: "learner", text: "I understand. Can I ask what’s included in theirs?" },
      { who: "debrief", text: "Debrief: good question. Next time, acknowledge the concern first, then ask." },
    ],
  },
  {
    title: "Deal support",
    body: "Learners share a screenshot of a real conversation with a client or buyer and get their next move.",
    url: "yourcourse.com/deals",
    stage: "call",
    lines: [
      { who: "note", text: "chat-with-client.png attached" },
      { who: "learner", text: "They went quiet after my proposal. What should I send?" },
      { who: "twin", text: "Check in on their timeline, not the decision: “When are you hoping to have this in place?”" },
    ],
  },
  {
    title: "A new income stream",
    body: "Embed your twin on your own website. Learners pay as they go, topping up minutes when they need them, and payments come straight to your account.",
    url: "yourwebsite.com/practice",
    stage: "embed",
    lines: [
      { who: "note", text: "30-minute top-up received, paid straight to your account" },
      { who: "learner", text: "Hi! I’ve topped up 30 minutes. Can we practise my pricing conversation?" },
      { who: "twin", text: "Great, let’s start. I’ll play your buyer." },
    ],
  },
];

export const ROLE_PLAYS = [
  { title: "Price objection", body: "The buyer says your quote is too high.", who: "Buyer" },
  { title: "Hesitant client", body: "They like it but keep delaying the decision.", who: "Buyer" },
  { title: "Difficult team member", body: "Give feedback without losing them.", who: "Team member" },
];

export type Note =
  | { kind: "image"; src: string; w: number; h: number; alt: string; name: string; role: string; avatar: string }
  | { kind: "message"; text: string; time: string; name: string; role: string; avatar: string }
  | { kind: "quote"; text: string; name: string; role: string; initial: string };

export const NOTES: Note[] = [
  {
    kind: "image",
    src: "/home-nov/notes/olga-whatsapp.jpg",
    w: 876,
    h: 260,
    alt: "WhatsApp message from Olga: I finished 2 sessions. Feels good enough to be honest.",
    name: "Olga Sinenko",
    role: "Real-estate sales coach, Dubai. Calibrating her twin.",
    avatar: "/home-nov/coaches/olga-sinenko.jpg",
  },
  {
    kind: "message",
    text: "The analysis is very good.",
    time: "5:26 pm",
    name: "Prathosh A P",
    role: "Assoc. Prof., IISc / IITD, on our coaching method",
    avatar: "/home-nov/notes/prathosh-avatar.jpg",
  },
  {
    kind: "message",
    text: "You have created an interesting product…",
    time: "8:22 pm",
    name: "Gopal RajGuru",
    role: "Sales, leadership & negotiation coach",
    avatar: "/home-nov/notes/gopal-avatar.jpg",
  },
  {
    kind: "quote",
    text: "So I usually work with a twin… just send a screenshot of the chat with the buyer, and then the twin is replying what should be next.",
    name: "E.",
    role: "Learner using Olga’s twin",
    initial: "E",
  },
];

export const TEAM = [
  { name: "Shanmuga Anandaraman", role: "Co-founder & CEO", cred: "Ex-Director of Product, Freshworks", photo: "/home-nov/team/shyam-anandaraman.jpg", linkedin: "https://www.linkedin.com/in/shyamanandaraman/" },
  { name: "Harini Shekar", role: "Co-founder & CTO", cred: "Ex-AI Director, PayPal", photo: "/home-nov/team/harini-shekar.jpg", linkedin: "https://www.linkedin.com/in/harini-shekar/" },
  { name: "Dharshini Jenefer", role: "Partnerships", cred: "MA Education, Azim Premji University", photo: "/home-nov/team/dharshini-jenefer.jpg", linkedin: "https://www.linkedin.com/in/dharshini-jenefer-b8445398/" },
  { name: "Catherine Nivedha", role: "Growth and Product", cred: "British Council coach, 9 years", photo: "/home-nov/team/catherine-nivedha.jpg", linkedin: "https://www.linkedin.com/in/catherine-nivedha-7a27811b0/" },
  { name: "Lalith Kumar", role: "GTM Engineer", cred: "Ex-co-founder, Cliency", photo: "/home-nov/team/lalith-kumar.jpg", linkedin: "https://www.linkedin.com/in/lalithlogs/" },
  { name: "Surya Umapathy", role: "Founding AI Engineer", cred: "Ex-Freshworks", photo: "/home-nov/team/surya-umapathy.jpg", linkedin: "https://www.linkedin.com/in/suryaumapathy2812/" },
  { name: "Bhuvan T", role: "Founding Designer", cred: "Ex-Freshworks", photo: "/home-nov/team/bhuvan-t.jpg", linkedin: "https://www.linkedin.com/in/bhuvanui/" },
  { name: "Sandhya Shanmuga Sundaram", role: "Admin & HR", cred: "Ex-Siemens (US), Ex-Amazon (India)", photo: "/home-nov/team/sandhya.jpg", linkedin: "https://www.linkedin.com/company/trainertwin-by-forever-learning/" },
];

export const WHO_OPTIONS = ["Learners", "Prospects", "Clients", "Cohort members", "Internal teams"];
export const JOB_OPTIONS = ["Ask questions", "Practise a conversation", "Role-play", "Get feedback", "Get support between sessions"];

/** Demo times are set in India time (the team's hours) and shown in whatever zone the visitor picks. */
export const TIME_ZONES: [string, string][] = [
  ["Asia/Kolkata", "India"],
  ["Asia/Dubai", "UAE"],
  ["Asia/Singapore", "Singapore"],
  ["Europe/London", "UK"],
  ["Europe/Dublin", "Ireland"],
  ["Europe/Stockholm", "Sweden"],
  ["Europe/Rome", "Italy"],
  ["Europe/Zurich", "Switzerland"],
  ["America/New_York", "US Eastern"],
  ["America/Chicago", "US Central"],
  ["America/Los_Angeles", "US Pacific"],
  ["America/Toronto", "Canada Eastern"],
  ["America/Vancouver", "Canada Pacific"],
  ["Australia/Sydney", "Australia Eastern"],
  ["Australia/Perth", "Australia Western"],
];

export const WHATSAPP_URL = "https://wa.me/919840717917";
export const INTRO_VIDEO = { src: "/home-nov/trainertwin-video.mp4", poster: "/home-nov/trainertwin-video-poster.jpg" };
