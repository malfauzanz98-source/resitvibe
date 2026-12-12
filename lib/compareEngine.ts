import type { ReceiptLineItem } from "@/lib/roastEngine";

export type CompareRelation = "bestie" | "couple";

export type CompareVibeId =
  | "pure-chaos"
  | "homebody"
  | "roast-first-love"
  | "locked-in-grinder"
  | "always-hungry"
  | "hopeless-delulu";

export interface CompareVibeOption {
  id: CompareVibeId;
  label: string;
  shortLabel: string;
  receiptLine: string;
  receiptPrice: number;
}

export interface CompareInput {
  relation: CompareRelation;
  nameA: string;
  nameB: string;
  vibeA: CompareVibeId;
  vibeB: CompareVibeId;
}

export type DramaRiskLevel = "LOW" | "MODERATE" | "SPICY" | "CRITICAL";

export interface DramaRisk {
  level: DramaRiskLevel;
  percent: number;
  note: string;
}

export interface GeneratedCompareReceipt {
  relation: CompareRelation;
  nameA: string;
  nameB: string;
  vibeA: CompareVibeId;
  vibeB: CompareVibeId;
  vibeALabel: string;
  vibeBLabel: string;
  compatibilityScore: number;
  duoArchetypeCode: string;
  duoArchetype: string;
  verdictStamp: string;
  sharedBraincellsPercent: number;
  sharedBraincellsLabel: string;
  dramaRisk: DramaRisk;
  items: ReceiptLineItem[];
  subtotal: number;
  emotionalTaxLabel: string;
  emotionalTax: number;
  totalCharge: number;
  duoRoast: string;
  footerTagline: string;
  orderNumber: string;
  registerId: string;
  timestamp: string;
  barcodeSeed: string;
  variantIndex: number;
}

export interface ParsedCompareInvite {
  mode: "compare";
  nameA: string;
  relation: CompareRelation;
  vibeA: CompareVibeId;
}

export const COMPARE_VIBES: CompareVibeOption[] = [
  {
    id: "pure-chaos",
    label: "Pure Chaos",
    shortLabel: "Chaos",
    receiptLine: "Unplanned 1 AM Detour",
    receiptPrice: 14.5,
  },
  {
    id: "homebody",
    label: "Homebody",
    shortLabel: "Homebody",
    receiptLine: "Canceled Plans Relief",
    receiptPrice: 9.0,
  },
  {
    id: "roast-first-love",
    label: "Roast-First Love",
    shortLabel: "Roast Love",
    receiptLine: "Affectionate Insults",
    receiptPrice: 6.75,
  },
  {
    id: "locked-in-grinder",
    label: "Locked-In Grinder",
    shortLabel: "Locked-In",
    receiptLine: "Shared Calendar Sync",
    receiptPrice: 11.25,
  },
  {
    id: "always-hungry",
    label: "Always Hungry",
    shortLabel: "Hungry",
    receiptLine: "'What Should We Eat?' Loop",
    receiptPrice: 18.5,
  },
  {
    id: "hopeless-delulu",
    label: "Hopeless Delulu",
    shortLabel: "Delulu",
    receiptLine: "Delusional Pep Talk",
    receiptPrice: 8.25,
  },
];

const VIBE_MAP: Record<CompareVibeId, CompareVibeOption> = COMPARE_VIBES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CompareVibeId, CompareVibeOption>
);

interface DuoArchetypeTemplate {
  code: string;
  name: string;
  verdicts: [string, string];
  emotionalTaxLabel: string;
  emotionalTax: number;
  bonusItems: [ReceiptLineItem, ReceiptLineItem];
  roasts: [
    (a: string, b: string) => string,
    (a: string, b: string) => string,
    (a: string, b: string) => string,
  ];
  footers: [string, string, string];
}

const BESTIE_ARCHETYPES: DuoArchetypeTemplate[] = [
  {
    code: "BST-01",
    name: "Certified Menace Duo",
    verdicts: ["UNSTOPPABLE HAZARD", "MUTUAL ENABLERS"],
    emotionalTaxLabel: "Bad Influence Tax",
    emotionalTax: 7.5,
    bonusItems: [
      { name: "6-Min Voice Note Debrief", qty: 2, price: 3.5 },
      { name: "Eye-Contact Telepathy", qty: 1, price: 0.0 },
    ],
    roasts: [
      (a, b) =>
        `${a} suggests a terrible idea and ${b} has already ordered the Uber. Neither of you has ever talked the other out of an impulse purchase.`,
      (a, b) =>
        `Put ${a} and ${b} in the same room and common sense exits immediately. One shared glance turns a 20-minute coffee into a 5-hour debrief.`,
      (a, b) =>
        `${a} brings the plot twists and ${b} brings the screenshots. Together you operate like an unlicensed PR crisis team.`,
    ],
    footers: [
      "Partners in crime, split on delivery fees.",
      "Zero regrets. Plenty of screenshots.",
      "Do not separate in public.",
    ],
  },
  {
    code: "BST-02",
    name: "Co-Dependent Roast Club",
    verdicts: ["TOUGH LOVE PROS", "ZERO FILTER BOND"],
    emotionalTaxLabel: "Emotional Damage Discount",
    emotionalTax: 5.25,
    bonusItems: [
      { name: "Unfiltered Reality Check", qty: 2, price: 4.0 },
      { name: "Emergency Hype Session", qty: 1, price: 0.0 },
    ],
    roasts: [
      (a, b) =>
        `${a} and ${b} bully each other relentlessly in DMs, yet would immediately go to war if a stranger looked at the other sideways.`,
      (a, b) =>
        `Your love language is sending unflattering photos and brutally honest outfit reviews. Somehow ${a} and ${b} are each other's safest space.`,
      (a, b) =>
        `If ${a} says 'be honest,' ${b} already has a PowerPoint ready. Harsh delivery, 100% loyalty underneath.`,
    ],
    footers: [
      "Only I am allowed to roast you.",
      "Mean in texts, loyal for life.",
      "Certified bully-to-bestie pipeline.",
    ],
  },
  {
    code: "BST-03",
    name: "Cancelled Plans Syndicate",
    verdicts: ["COZY CO-CONSPIRATORS", "HOMEBODY ELITE"],
    emotionalTaxLabel: "Social Battery Surcharge",
    emotionalTax: 4.8,
    bonusItems: [
      { name: "Mutual Bail-Out Text", qty: 1, price: 0.0 },
      { name: "Parallel Phone Scrolling", qty: 2, price: 3.25 },
    ],
    roasts: [
      (a, b) =>
        `${a} and ${b} hype up Friday plans all week just to celebrate when someone finally says 'should we stay in?' Elite low-effort harmony.`,
      (a, b) =>
        `${a} and ${b}'s favorite hangout is sitting on opposite ends of the same couch sending each other TikToks from three feet away.`,
      (a, b) =>
        `${a} hates leaving the house and ${b} needs three business days to recharge. Nobody cancels with cleaner mutual relief.`,
    ],
    footers: [
      "Best plans are the ones we skip.",
      "Together in spirit, horizontal in peace.",
      "Same couch, separate algorithms.",
    ],
  },
  {
    code: "BST-04",
    name: "Delusional Hype Department",
    verdicts: ["BLIND LOYALTY 10/10", "UNHINGED SUPPORT"],
    emotionalTaxLabel: "Main-Character Subsidy",
    emotionalTax: 6.4,
    bonusItems: [
      { name: "'Text Them Back' Council", qty: 1, price: 5.5 },
      { name: "Delusion Co-Sign Stamp", qty: 2, price: 2.75 },
    ],
    roasts: [
      (a, b) =>
        `${a} comes in with a wildly unrealistic plan and ${b} immediately replies 'Wait, you're onto something.' Accountability left the chat years ago.`,
      (a, b) =>
        `Between ${a} and ${b}, every tiny coincidence gets decoded like a detective drama. Reality is optional; vibes are mandatory.`,
      (a, b) =>
        `${a} writes the risky message and ${b} presses send. You two are the sole reason your group chat stays entertaining.`,
    ],
    footers: [
      "Co-signing bad ideas since day one.",
      "Reality check declined at register.",
      "Two halves of one dramatic narrator.",
    ],
  },
  {
    code: "BST-05",
    name: "Late-Night Snack Cartel",
    verdicts: ["PERMANENTLY HUNGRY", "FOOD-FIRST ALLIANCE"],
    emotionalTaxLabel: "Craving Escalation Fee",
    emotionalTax: 6.9,
    bonusItems: [
      { name: "40-Min Restaurant Debate", qty: 1, price: 4.5 },
      { name: "Shared Fries Border War", qty: 1, price: 6.0 },
    ],
    roasts: [
      (a, b) =>
        `Half of ${a} and ${b}'s friendship is saying 'I don't mind, you pick' for forty minutes before landing at the exact same spot as last week.`,
      (a, b) =>
        `One text from ${a} saying 'lowkey hungry' is all it takes for ${b} to abandon every healthy habit and split three appetizers.`,
      (a, b) =>
        `${a} claims they just want a bite while ${b} silently orders extra fries knowing the truth. Peak friendship foresight.`,
    ],
    footers: [
      "Bonded by iced drinks and shared fries.",
      "I'll just have one bite (historic lie).",
      "Dinner debate starts at 4 PM sharp.",
    ],
  },
  {
    code: "BST-06",
    name: "Power-Couple Platonic Ops",
    verdicts: ["LOCKED-IN LEGENDS", "HIGH-OUTPUT DUO"],
    emotionalTaxLabel: "Overachiever Levy",
    emotionalTax: 5.5,
    bonusItems: [
      { name: "Co-Working Cafe Sprint", qty: 1, price: 7.5 },
      { name: "5-Min Break Turned 1 Hr", qty: 1, price: 3.5 },
    ],
    roasts: [
      (a, b) =>
        `${a} and ${b} book study dates to 'lock in,' spend 45 minutes catching up on gossip, then somehow still crush every deadline.`,
      (a, b) =>
        `You treat brunch like a quarterly board meeting. ${a} brings the strategy while ${b} keeps the chaos suspiciously productive.`,
      (a, b) =>
        `High ambition, low sleep, immaculate teamwork. ${a} and ${b} could run a startup if you ever stopped pitching fake side quests.`,
    ],
    footers: [
      "Locked in, caffeinated, slightly unhinged.",
      "Quarterly friendship review: exceeded KPIs.",
      "Gossip first, spreadsheets second.",
    ],
  },
];

const COUPLE_ARCHETYPES: DuoArchetypeTemplate[] = [
  {
    code: "CPL-01",
    name: "Chaotic Soulmates Inc.",
    verdicts: ["CERTIFIED ENDGAME", "HIGH-VOLTAGE PAIR"],
    emotionalTaxLabel: "Cute Menace Surcharge",
    emotionalTax: 6.5,
    bonusItems: [
      { name: "Stolen Hoodie Rental", qty: 1, price: 0.0 },
      { name: "Midnight Drive Therapy", qty: 1, price: 8.5 },
    ],
    roasts: [
      (a, b) =>
        `${a} and ${b} alternate between acting like an old married couple and two raccoons fighting over snacks. Somehow everyone around you is jealous.`,
      (a, b) =>
        `${a} brings the dramatic storyline and ${b} brings the calm eye-roll—until ${b} joins in five minutes later. Annoyingly wholesome.`,
      (a, b) =>
        `${a} and ${b} roast each other in public like rivals, then share one blanket at home like a rom-com finale.`,
    ],
    footers: [
      "Zero chill, 100% locked in.",
      "Annoyingly cute, officially audited.",
      "Hoodie custody remains unresolved.",
    ],
  },
  {
    code: "CPL-02",
    name: "Couch Potato Royalty",
    verdicts: ["PEAK COZY MATCH", "DO NOT DISTURB"],
    emotionalTaxLabel: "Blanket Monopoly Fee",
    emotionalTax: 4.75,
    bonusItems: [
      { name: "30-Min Movie Pick Scroll", qty: 1, price: 3.5 },
      { name: "Fell Asleep At Min 12", qty: 1, price: 0.0 },
    ],
    roasts: [
      (a, b) =>
        `${a} and ${b} call 'picking a show for 40 minutes then falling asleep' a five-star date night. Honestly, elite domestic peace.`,
      (a, b) =>
        `${a} and ${b}'s favorite couple activity is declining invitations together and ordering way too much takeout in matching sweats.`,
      (a, b) =>
        `${a} controls the snacks and ${b} controls the thermostat—a delicate treaty that has somehow kept your empire thriving.`,
    ],
    footers: [
      "Date night: sweats and takeout.",
      "Are you still watching? Yes.",
      "Peak peace, minimal footwear.",
    ],
  },
  {
    code: "CPL-03",
    name: "Dinner Indecision Partners",
    verdicts: ["HUNGRY & DEVOTED", "SNACK SOULMATES"],
    emotionalTaxLabel: "Hangry De-Escalation Fee",
    emotionalTax: 6.25,
    bonusItems: [
      { name: "'Anything Is Fine' Trap", qty: 2, price: 4.25 },
      { name: "Taxed First Bite", qty: 1, price: 2.5 },
    ],
    roasts: [
      (a, b) =>
        `${a} says 'I'm not hungry' and immediately eats 35% of ${b}'s plate. Still, ${b} never learns and keeps ordering extra just in case.`,
      (a, b) =>
        `Your relationship runs on a strict 4-hour snack timer. Feed ${a} and ${b} on schedule and there is zero drama in sight.`,
      (a, b) =>
        `${a} and ${b} reject five restaurants in a row before driving straight to your default spot. Predictable, well-fed, deeply committed.`,
    ],
    footers: [
      "Always order the extra fries.",
      "Love is giving up the last bite.",
      "Hangry peace treaty renewed.",
    ],
  },
  {
    code: "CPL-04",
    name: "Soft-Launch Power Couple",
    verdicts: ["AESTHETIC LOCK-IN", "MYSTERIOUS & SMUG"],
    emotionalTaxLabel: "Vibe Curation Fee",
    emotionalTax: 5.9,
    bonusItems: [
      { name: "Two Coffee Cups Story", qty: 1, price: 14.0 },
      { name: "Synced Ambition Energy", qty: 1, price: 0.0 },
    ],
    roasts: [
      (a, b) =>
        `${a} and ${b} post one aesthetic photo of two drinks on a table and leave the entire timeline guessing. Low-key, locked-in, thriving.`,
      (a, b) =>
        `Between ${a}'s calendar and ${b}'s standards, even your spontaneous dates look like they had a creative director.`,
      (a, b) =>
        `${a} and ${b} motivate each other like a two-person mastermind group, then unwind by gossiping for two straight hours.`,
    ],
    footers: [
      "Private life, immaculate receipts.",
      "Built for brunch and big plans.",
      "Soft-launched to perfection.",
    ],
  },
  {
    code: "CPL-05",
    name: "Roast-To-Romance Classics",
    verdicts: ["BANTER CHAMPIONS", "FLIRTY MENACES"],
    emotionalTaxLabel: "Sarcasm Translation Tax",
    emotionalTax: 5.4,
    bonusItems: [
      { name: "Playful Eye-Roll Streak", qty: 3, price: 1.5 },
      { name: "Secret Soft-Spot Moment", qty: 1, price: 0.0 },
    ],
    roasts: [
      (a, b) =>
        `Strangers think ${a} and ${b} are arguing, when you're actually flirting at 100% capacity. Your banter deserves its own sitcom.`,
      (a, b) =>
        `${a} acts unbothered while ${b} refuses to break character, yet you both save every single cute screenshot in a hidden folder.`,
      (a, b) =>
        `Zero cheesy captions, maximum sarcasm—${a} and ${b} are secretly obsessed with each other, and the math checks out.`,
    ],
    footers: [
      "Sarcasm is our primary love language.",
      "Act cool, obsess privately.",
      "Roasting gently since day one.",
    ],
  },
  {
    code: "CPL-06",
    name: "Hopeless Romantics Unlimited",
    verdicts: ["DELULU & DEVOTED", "ROM-COM LEAD ENERGY"],
    emotionalTaxLabel: "Main-Couple Soundtrack Fee",
    emotionalTax: 6.1,
    bonusItems: [
      { name: "Shared Playlist Lore", qty: 1, price: 4.5 },
      { name: "Overanalyzed Cute Text", qty: 2, price: 2.25 },
    ],
    roasts: [
      (a, b) =>
        `${a} and ${b} turn a quick grocery run into a cinematic montage. Every tiny moment becomes instant relationship lore.`,
      (a, b) =>
        `${a} and ${b} already planned three imaginary vacations and a dream apartment before finishing your iced drinks. Keep the dream alive.`,
      (a, b) =>
        `${a} remembers the exact outfit from day one and ${b} already has the anniversary playlist queued. Peak main-character devotion.`,
    ],
    footers: [
      "Directed by mutual delusion.",
      "Grocery run felt like Paris.",
      "Officially too cute to audit.",
    ],
  },
];

export function getDefaultCompareInput(): CompareInput {
  return {
    relation: "bestie",
    nameA: "",
    nameB: "",
    vibeA: "pure-chaos",
    vibeB: "roast-first-love",
  };
}

export function isValidCompareVibe(value: string): value is CompareVibeId {
  return value in VIBE_MAP;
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

function cleanNameInput(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 24);
}

function sanitizeDisplayName(raw: string, fallback: string): string {
  const cleaned = cleanNameInput(raw);
  return cleaned.length > 0 ? cleaned : fallback;
}

function formatCompareTimestamp(seed: number): string {
  const monthNames = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  const month = monthNames[seed % 12];
  const day = String(((seed >> 4) % 28) + 1).padStart(2, "0");
  const hour24 = (seed >> 9) % 24;
  const minute = String((seed >> 14) % 60).padStart(2, "0");
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = String(hour24 % 12 === 0 ? 12 : hour24 % 12).padStart(2, "0");
  return `${month} ${day} • ${hour12}:${minute} ${period}`;
}

function computeDramaRisk(
  vibeA: CompareVibeId,
  vibeB: CompareVibeId,
  hash: number
): DramaRisk {
  const chaoticVibes = new Set<CompareVibeId>([
    "pure-chaos",
    "roast-first-love",
    "hopeless-delulu",
  ]);
  const chaosCount =
    (chaoticVibes.has(vibeA) ? 1 : 0) + (chaoticVibes.has(vibeB) ? 1 : 0);

  let percent: number;
  if (chaosCount === 2) {
    percent = 72 + (hash % 24); // 72-95%
  } else if (chaosCount === 1) {
    percent = 42 + (hash % 32); // 42-73%
  } else {
    percent = 14 + (hash % 30); // 14-43%
  }

  if (percent >= 80) {
    return { level: "CRITICAL", percent, note: "Group chat on standby" };
  }
  if (percent >= 58) {
    return { level: "SPICY", percent, note: "Mild chaos, high entertainment" };
  }
  if (percent >= 34) {
    return { level: "MODERATE", percent, note: "Manageable side quests" };
  }
  return { level: "LOW", percent, note: "Suspiciously peaceful" };
}

function computeBraincells(
  vibeA: CompareVibeId,
  vibeB: CompareVibeId,
  hash: number
): { percent: number; label: string } {
  const sameVibeBonus = vibeA === vibeB ? 18 : 0;
  const percent = Math.min(96, Math.max(18, 22 + (hash % 60) + sameVibeBonus));

  if (percent >= 82) {
    return { percent, label: "1 SHARED CELL (MAX SYNC)" };
  }
  if (percent >= 62) {
    return { percent, label: "1.5 / 2 CELLS ONLINE" };
  }
  if (percent >= 40) {
    return { percent, label: "1 CELL TAKING TURNS" };
  }
  return { percent, label: "0.5 CELLS (PURE VIBES)" };
}

export function generateCompareReceipt(
  input: CompareInput,
  variantIndex = 0
): GeneratedCompareReceipt {
  const normalizedVariant = Math.max(0, Math.floor(variantIndex));
  const relation: CompareRelation =
    input.relation === "couple" ? "couple" : "bestie";
  const nameA = sanitizeDisplayName(input.nameA, "Alex");
  const nameB = sanitizeDisplayName(
    input.nameB,
    relation === "couple" ? "Jordan" : "Sam"
  );
  const vibeA: CompareVibeId = isValidCompareVibe(input.vibeA)
    ? input.vibeA
    : "pure-chaos";
  const vibeB: CompareVibeId = isValidCompareVibe(input.vibeB)
    ? input.vibeB
    : "roast-first-love";

  const canonicalKey = [
    relation,
    nameA.toLowerCase(),
    nameB.toLowerCase(),
    vibeA,
    vibeB,
  ].join("|");

  const baseHash = hashString(`compare|${canonicalKey}`);
  const variantHash = hashString(
    `compare|${canonicalKey}|v:${normalizedVariant}`
  );

  // Deterministic compatibility score strictly between 58 and 99 (inclusive)
  const compatibilityScore = 58 + (baseHash % 42);

  const pool =
    relation === "couple" ? COUPLE_ARCHETYPES : BESTIE_ARCHETYPES;
  const template = pool[baseHash % pool.length];

  const verdictStamp =
    compatibilityScore >= 82 ? template.verdicts[0] : template.verdicts[1];

  const braincells = computeBraincells(vibeA, vibeB, baseHash >> 3);
  const dramaRisk = computeDramaRisk(vibeA, vibeB, baseHash >> 7);

  const vibeOptA = VIBE_MAP[vibeA];
  const vibeOptB = VIBE_MAP[vibeB];

  // Combine vibe-specific line items + archetype shared line items
  const variantOffset = normalizedVariant % 2;
  const combinedItems: ReceiptLineItem[] =
    variantOffset === 0
      ? [
          {
            name: `${nameA}: ${vibeOptA.receiptLine}`,
            qty: 1,
            price: vibeOptA.receiptPrice,
          },
          {
            name: `${nameB}: ${vibeOptB.receiptLine}`,
            qty: 1,
            price: vibeOptB.receiptPrice,
          },
          template.bonusItems[0],
          template.bonusItems[1],
        ]
      : [
          {
            name: `${vibeOptA.shortLabel} x ${vibeOptB.shortLabel} Energy`,
            qty: 2,
            price: roundCurrency(
              (vibeOptA.receiptPrice + vibeOptB.receiptPrice) / 2
            ),
          },
          template.bonusItems[1],
          template.bonusItems[0],
          {
            name:
              relation === "couple"
                ? "Joint Date Indecision"
                : "Emergency Bestie Debrief",
            qty: 1,
            price: 5.5,
          },
        ];

  const subtotal = roundCurrency(
    combinedItems.reduce((sum, item) => sum + item.qty * item.price, 0)
  );
  const totalCharge = roundCurrency(subtotal + template.emotionalTax);

  const roastFn =
    template.roasts[(baseHash + normalizedVariant) % template.roasts.length];
  const duoRoast = roastFn(nameA, nameB);
  const footerTagline =
    template.footers[
      (baseHash + normalizedVariant + 1) % template.footers.length
    ];

  const orderDigits = String(2000 + (variantHash % 8000));
  const registerDigits = relation === "couple" ? "2X-LOVE" : "2X-BFF";

  return {
    relation,
    nameA,
    nameB,
    vibeA,
    vibeB,
    vibeALabel: vibeOptA.label,
    vibeBLabel: vibeOptB.label,
    compatibilityScore,
    duoArchetypeCode: template.code,
    duoArchetype: template.name,
    verdictStamp,
    sharedBraincellsPercent: braincells.percent,
    sharedBraincellsLabel: braincells.label,
    dramaRisk,
    items: combinedItems,
    subtotal,
    emotionalTaxLabel: template.emotionalTaxLabel,
    emotionalTax: template.emotionalTax,
    totalCharge,
    duoRoast,
    footerTagline,
    orderNumber: `DUO-${orderDigits}`,
    registerId: registerDigits,
    timestamp: formatCompareTimestamp(variantHash),
    barcodeSeed: `${template.code}-${orderDigits}-${normalizedVariant}`,
    variantIndex: normalizedVariant,
  };
}

export function buildCompareInviteUrl(
  params: {
    nameA: string;
    relation: CompareRelation;
    vibeA: CompareVibeId;
  },
  baseUrl?: string
): string {
  const search = new URLSearchParams();
  search.set("m", "compare");
  const trimmedName = cleanNameInput(params.nameA);
  if (trimmedName) {
    search.set("a", trimmedName);
  }
  search.set("r", params.relation);
  search.set("va", params.vibeA);

  if (baseUrl) {
    try {
      const url = new URL(baseUrl);
      url.search = search.toString();
      url.hash = "";
      return url.toString();
    } catch {
      const cleanBase = baseUrl.split("?")[0]?.split("#")[0] || "/";
      return `${cleanBase}?${search.toString()}`;
    }
  }

  if (typeof window !== "undefined") {
    return `${window.location.origin}${window.location.pathname}?${search.toString()}`;
  }

  return `/?${search.toString()}`;
}

export function parseCompareInviteParams(
  search: string | URLSearchParams
): ParsedCompareInvite | null {
  try {
    const params =
      typeof search === "string" ? new URLSearchParams(search) : search;

    if (params.get("m") !== "compare") {
      return null;
    }

    const rawRelation = params.get("r");
    const relation: CompareRelation =
      rawRelation === "couple" ? "couple" : "bestie";

    const rawVibeA = params.get("va") ?? "";
    const vibeA: CompareVibeId = isValidCompareVibe(rawVibeA)
      ? rawVibeA
      : "pure-chaos";

    const nameA = cleanNameInput(params.get("a") ?? "");

    return {
      mode: "compare",
      nameA,
      relation,
      vibeA,
    };
  } catch {
    return null;
  }
}
