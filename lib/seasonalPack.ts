import type {
  GeneratedReceipt,
  ReceiptItemSet,
  RoastOption,
} from "@/lib/roastEngine";

export type YearEndQuestionId =
  | "spending2026"
  | "sleep2026"
  | "groupChat2026"
  | "resolutions2026"
  | "plotTwist2026";

export interface YearEndQuestion {
  id: YearEndQuestionId;
  prompt: string;
  options: RoastOption[];
}

export type YearEndAnswers = Record<YearEndQuestionId, string>;

export interface YearEndArchetype {
  id: string;
  code: string;
  name: string;
  tagline: string;
  roasts: [string, string, string];
  itemSets: [ReceiptItemSet, ReceiptItemSet];
  footerQuotes: [string, string, string];
}

export const YEAR_END_QUESTIONS: YearEndQuestion[] = [
  {
    id: "spending2026",
    prompt: "Your 2026 spending era?",
    options: [
      { id: "treats", label: "Death by $8 iced drinks", vibeHint: "sipper" },
      { id: "delivery", label: "Delivery fees paid rent", vibeHint: "couch" },
      { id: "hobby", label: "Bought gear for 2-week hobby", vibeHint: "phase" },
      { id: "savings", label: "'No-buy month' lasted 4 days", vibeHint: "denial" },
    ],
  },
  {
    id: "sleep2026",
    prompt: "Your 2026 sleep schedule?",
    options: [
      { id: "revenge", label: "2 AM revenge scrolling", vibeHint: "owl" },
      { id: "alarms", label: "7 alarms, still 10m late", vibeHint: "snooze" },
      { id: "nap", label: "Accidental 3-hour 'power nap'", vibeHint: "chaotic" },
      { id: "fixed", label: "Fixed it once in April", vibeHint: "myth" },
    ],
  },
  {
    id: "groupChat2026",
    prompt: "Your 2026 group chat legacy?",
    options: [
      { id: "lurker", label: "Read all, replied in emojis", vibeHint: "silent" },
      { id: "planner", label: "Planned trips that never left", vibeHint: "hopeful" },
      { id: "flaker", label: "RSVP'd yes, stayed in bed", vibeHint: "cozy" },
      { id: "essay", label: "Dropped 6-part drama recaps", vibeHint: "narrator" },
    ],
  },
  {
    id: "resolutions2026",
    prompt: "Fate of your 2026 resolutions?",
    options: [
      { id: "feb", label: "Quietly expired in February", vibeHint: "classic" },
      { id: "gym", label: "Paid gym rent all 12 months", vibeHint: "donor" },
      { id: "pivot", label: "Pivoted to 'just survive'", vibeHint: "realist" },
      { id: "forgot", label: "Forgot what I even wrote", vibeHint: "blank" },
    ],
  },
  {
    id: "plotTwist2026",
    prompt: "Biggest 2026 plot twist?",
    options: [
      { id: "sidequest", label: "Random side quest stole Q3", vibeHint: "wild" },
      { id: "peace", label: "Actually chose peace (shocking)", vibeHint: "growth" },
      { id: "burnout", label: "Booked too much, vanished", vibeHint: "drained" },
      { id: "delulu", label: "Delusion somehow worked out", vibeHint: "lucky" },
    ],
  },
];

export const YEAR_END_ARCHETYPES: YearEndArchetype[] = [
  {
    id: "soft-launch-survivor-2026",
    code: "YR26-01",
    name: "2026 Soft-Launch Survivor",
    tagline: "Made it through 12 months on iced drinks and silence.",
    roasts: [
      "You treated 2026 like a movie trailer where nothing was ever officially announced. You vanished for six weeks at a time, reappeared with one cryptic Story, and still survived every crisis.",
      "Your 2026 strategy was 70% protecting your peace and 30% pretending unread notifications cannot hurt you. Honestly, somehow it worked.",
      "You spent all year softly pivoting away from drama and straight into $9 beverages. Not a single resolution survived, yet your aura remained suspiciously intact.",
    ],
    itemSets: [
      {
        items: [
          { name: "Cryptic Story Soft-Launch", qty: 4, price: 3.5 },
          { name: "Unbothered Silence Era", qty: 1, price: 0.0 },
          { name: "Q3 Iced Drink Bailout", qty: 3, price: 8.25 },
          { name: "Last-Minute Year-End Glow", qty: 1, price: 12.0 },
        ],
        emotionalTaxLabel: "2026 Character Arc Tax",
        emotionalTax: 7.25,
      },
      {
        items: [
          { name: "Strategic Disappearance", qty: 2, price: 9.0 },
          { name: "Boundary Set (Via Text)", qty: 1, price: 5.5 },
          { name: "Saved Drafts Never Posted", qty: 11, price: 0.5 },
          { name: "December Survival Bonus", qty: 1, price: 0.0 },
        ],
        emotionalTaxLabel: "Peace-Keeping Surcharge",
        emotionalTax: 6.5,
      },
    ],
    footerQuotes: [
      "Survived 2026 with zero press statements.",
      "New year, same mysterious schedule.",
      "Audit complete. Vibes carried forward.",
    ],
  },
  {
    id: "q1-resolution-fugitive-2026",
    code: "YR26-02",
    name: "Q1 Resolution Fugitive",
    tagline: "Big January promises. Missing since February 4.",
    roasts: [
      "In January you bought a water bottle, a planner, and a new personality. By February 4th you had quietly entered witness protection from your own goals.",
      "Your 2026 gym membership functioned strictly as a monthly charity donation, and your 'no-buy month' ended during a Tuesday lunch break.",
      "You rolled over the exact same three resolutions from last year and honestly? Respect for consistency.",
    ],
    itemSets: [
      {
        items: [
          { name: "Unused Gym Rent (12 Mos)", qty: 1, price: 48.0 },
          { name: "January 1st Planner Page", qty: 1, price: 16.5 },
          { name: "4-Day 'No-Buy' Challenge", qty: 1, price: 0.0 },
          { name: "2027 Goal Copy-Paste", qty: 3, price: 2.0 },
        ],
        emotionalTaxLabel: "Optimism Depreciation",
        emotionalTax: 8.5,
      },
      {
        items: [
          { name: "Abandoned Hobby Starter Kit", qty: 1, price: 39.0 },
          { name: "5 AM Club (Attended Once)", qty: 1, price: 4.5 },
          { name: "February Pivot to 'Vibes'", qty: 1, price: 0.0 },
          { name: "Self-Help Book (Ch. 1 Only)", qty: 1, price: 18.0 },
        ],
        emotionalTaxLabel: "Resolution Rollover Fee",
        emotionalTax: 5.75,
      },
    ],
    footerQuotes: [
      "2027 is definitely the real start date.",
      "January me was writing checks I couldn't cash.",
      "Refund denied on unused planners.",
    ],
  },
  {
    id: "group-chat-historian-2026",
    code: "YR26-03",
    name: "Group Chat Historian",
    tagline: "Zero trips made it out of the chat. 400 screenshots saved.",
    roasts: [
      "Your group chat planned four international trips in 2026 and successfully met for dinner twice. You still delivered elite commentary from your couch.",
      "You reacted with a skull emoji to 14 life updates, left three polls unanswered, and still dropped a 6-part voice note whenever real drama broke.",
      "Nobody knows your actual work schedule, yet everyone comes to you first when they need receipts from March.",
    ],
    itemSets: [
      {
        items: [
          { name: "Trip That Stayed In Chat", qty: 4, price: 12.0 },
          { name: "6-Part Drama Voice Note", qty: 1, price: 7.5 },
          { name: "Unanswered Dinner Poll", qty: 9, price: 0.75 },
          { name: "Archive Screenshot Vault", qty: 1, price: 0.0 },
        ],
        emotionalTaxLabel: "Social Flake Levy",
        emotionalTax: 6.25,
      },
      {
        items: [
          { name: "'We Need To Link!' Lie", qty: 6, price: 2.5 },
          { name: "Last-Minute Bail Excuse", qty: 2, price: 11.0 },
          { name: "Emoji-Only Check-In", qty: 15, price: 0.25 },
          { name: "Year-End Tea Debrief", qty: 1, price: 9.0 },
        ],
        emotionalTaxLabel: "Chat Lurker Surcharge",
        emotionalTax: 5.5,
      },
    ],
    footerQuotes: [
      "We are definitely booking it in 2027.",
      "Read by everyone. Confirmed by no one.",
      "Official archivist of unfinished plans.",
    ],
  },
  {
    id: "fiscal-delusion-finalist-2026",
    code: "YR26-04",
    name: "Fiscal Delusion Finalist",
    tagline: "Swore 2026 was the saving era. Funded three cafes.",
    roasts: [
      "You entered 2026 promising to cook at home and ended the year with VIP status on two delivery apps. Your bank app now opens with a jump-scare warning.",
      "Every minor Tuesday inconvenience magically turned into a $28 'little treat' because you had 'a long week'—on Monday.",
      "You checked your banking statement with one eye closed all twelve months and somehow still managed to justify express shipping.",
    ],
    itemSets: [
      {
        items: [
          { name: "2026 Delivery App Fees", qty: 1, price: 64.5 },
          { name: "Groceries That Wilted", qty: 3, price: 9.0 },
          { name: "'I Deserve This' Combo", qty: 2, price: 14.25 },
          { name: "Bank App Avoidance", qty: 1, price: 0.0 },
        ],
        emotionalTaxLabel: "Tap-To-Pay Amnesia Tax",
        emotionalTax: 9.99,
      },
      {
        items: [
          { name: "Cafe Loyalty (Unofficial)", qty: 4, price: 8.5 },
          { name: "Impulse Sale 'Savings'", qty: 1, price: 42.0 },
          { name: "Subscription Forgot To Cut", qty: 2, price: 11.99 },
          { name: "Cook-At-Home Fantasy", qty: 1, price: 0.0 },
        ],
        emotionalTaxLabel: "Budget Mirage Fee",
        emotionalTax: 7.45,
      },
    ],
    footerQuotes: [
      "Money returns. 2026 memories stay.",
      "Do not open the annual spend summary.",
      "Savings era postponed until Q1 2027.",
    ],
  },
  {
    id: "plot-twist-magnet-2026",
    code: "YR26-05",
    name: "2 AM Plot-Twist Magnet",
    tagline: "Asked for a quiet year. Got a three-season arc.",
    roasts: [
      "You asked 2026 for a calm, predictable chapter and immediately stumbled into three unscripted side quests before October.",
      "Half your year looked like pure chaos from the outside, yet somehow your last-minute improvisation landed better than anyone's actual plan.",
      "Every time you said 'I'm staying in this weekend,' the universe took it as a personal challenge.",
    ],
    itemSets: [
      {
        items: [
          { name: "Unscripted Q3 Side Quest", qty: 1, price: 29.0 },
          { name: "Spontaneous Bad Idea", qty: 2, price: 13.5 },
          { name: "Character Development", qty: 1, price: 0.0 },
          { name: "Emergency Story Debrief", qty: 1, price: 11.25 },
        ],
        emotionalTaxLabel: "Plot Armor Renewal Fee",
        emotionalTax: 8.75,
      },
      {
        items: [
          { name: "'Quick Catch-Up' Till 2AM", qty: 2, price: 15.0 },
          { name: "Delusion That Paid Off", qty: 1, price: 0.0 },
          { name: "Impulse Detour Ticket", qty: 1, price: 34.0 },
          { name: "Post-Chaos Silence Day", qty: 1, price: 7.5 },
        ],
        emotionalTaxLabel: "Main-Arc Whiplash Tax",
        emotionalTax: 6.8,
      },
    ],
    footerQuotes: [
      "Renewed for Season 2027 by popular demand.",
      "Could not have scripted this if I tried.",
      "Chaotic neutral, audited and approved.",
    ],
  },
  {
    id: "sleep-debt-millionaire-2026",
    code: "YR26-06",
    name: "Sleep-Debt Millionaire",
    tagline: "Ran all of 2026 on 5.5 hours and pure stubbornness.",
    roasts: [
      "You swore every single night of 2026 that you'd be in bed by 10:30 PM, then negotiated with your phone screen until 1:47 AM.",
      "Your alarm app has more consecutive snooze streaks than your language app, and your afternoon '20-minute nap' routinely woke up in a new time zone.",
      "Somehow you still delivered every deadline while running on caffeine, dark-mode screens, and sheer audacity.",
    ],
    itemSets: [
      {
        items: [
          { name: "2 AM Revenge Bedtime", qty: 5, price: 4.0 },
          { name: "7-Alarm Snooze Symphony", qty: 1, price: 9.5 },
          { name: "3-Hour 'Quick Power Nap'", qty: 1, price: 14.0 },
          { name: "8-Hour Sleep (April Only)", qty: 1, price: 0.0 },
        ],
        emotionalTaxLabel: "Circadian Deficit Tax",
        emotionalTax: 7.5,
      },
      {
        items: [
          { name: "Dark-Mode Ceiling Scroll", qty: 4, price: 3.75 },
          { name: "Double Espresso Patch", qty: 2, price: 6.25 },
          { name: "10:30 PM Bedtime Myth", qty: 1, price: 0.0 },
          { name: "Weekend Recovery Coma", qty: 1, price: 18.0 },
        ],
        emotionalTaxLabel: "REM Interest Charge",
        emotionalTax: 6.4,
      },
    ],
    footerQuotes: [
      "Sleeping early starts tomorrow (for real).",
      "Balance due: 412 hours of REM sleep.",
      "Powered by snooze buttons since Jan 1.",
    ],
  },
];

export function getDefaultYearEndAnswers(): YearEndAnswers {
  return {
    spending2026: YEAR_END_QUESTIONS[0].options[0].id,
    sleep2026: YEAR_END_QUESTIONS[1].options[0].id,
    groupChat2026: YEAR_END_QUESTIONS[2].options[1].id,
    resolutions2026: YEAR_END_QUESTIONS[3].options[0].id,
    plotTwist2026: YEAR_END_QUESTIONS[4].options[0].id,
  };
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

function formatYearEndTimestamp(seed: number): string {
  const day = String(15 + (seed % 17)).padStart(2, "0"); // DEC 15 - DEC 31
  const hour24 = 18 + ((seed >> 5) % 6); // 6 PM - 11 PM year-end audit vibe
  const minute = String((seed >> 10) % 60).padStart(2, "0");
  const hour12 = String(hour24 % 12 === 0 ? 12 : hour24 % 12).padStart(2, "0");
  return `DEC ${day}, 2026 • ${hour12}:${minute} PM`;
}

export function generateYearEndReceipt(
  answers: YearEndAnswers,
  variantIndex = 0
): GeneratedReceipt {
  const normalizedVariant = Math.max(0, Math.floor(variantIndex));
  const signature = YEAR_END_QUESTIONS.map(
    (q) => `${q.id}:${answers[q.id] ?? q.options[0].id}`
  ).join("|");

  const baseHash = hashString(`yearend-2026|${signature}`);
  const archetypeIndex = baseHash % YEAR_END_ARCHETYPES.length;
  const archetype = YEAR_END_ARCHETYPES[archetypeIndex];

  const variantHash = hashString(
    `yearend-2026|${signature}|v:${normalizedVariant}`
  );
  const roast =
    archetype.roasts[(baseHash + normalizedVariant) % archetype.roasts.length];
  const itemSet =
    archetype.itemSets[
      (Math.floor(normalizedVariant / archetype.roasts.length) +
        (baseHash % 2)) %
        archetype.itemSets.length
    ];
  const footerQuote =
    archetype.footerQuotes[
      (baseHash + normalizedVariant + 1) % archetype.footerQuotes.length
    ];

  const subtotal = roundCurrency(
    itemSet.items.reduce((sum, item) => sum + item.qty * item.price, 0)
  );
  const totalCharge = roundCurrency(subtotal + itemSet.emotionalTax);

  const orderDigits = String(2600 + (variantHash % 7400));
  const registerDigits = String(1 + (baseHash % 6)).padStart(2, "0");

  return {
    archetypeId: archetype.id,
    archetypeCode: archetype.code,
    archetypeName: archetype.name,
    tagline: archetype.tagline,
    roast,
    items: itemSet.items,
    subtotal,
    emotionalTaxLabel: itemSet.emotionalTaxLabel,
    emotionalTax: itemSet.emotionalTax,
    totalCharge,
    footerQuote,
    orderNumber: `YR26-${orderDigits}`,
    registerId: `AUD-${registerDigits}`,
    timestamp: formatYearEndTimestamp(variantHash),
    barcodeSeed: `${archetype.code}-${orderDigits}-${normalizedVariant}`,
    variantIndex: normalizedVariant,
  };
}
