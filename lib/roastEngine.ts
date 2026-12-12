export type QuestionId =
  | "coffeeOrder"
  | "screenTime"
  | "cartHabit"
  | "replyStyle"
  | "weekendPlan";

export interface RoastOption {
  id: string;
  label: string;
  vibeHint: string;
}

export interface RoastQuestion {
  id: QuestionId;
  prompt: string;
  options: RoastOption[];
}

export type RoastAnswers = Record<QuestionId, string>;

export interface ReceiptLineItem {
  name: string;
  qty: number;
  price: number;
}

export interface ReceiptItemSet {
  items: ReceiptLineItem[];
  emotionalTaxLabel: string;
  emotionalTax: number;
}

export interface RoastArchetype {
  id: string;
  code: string;
  name: string;
  tagline: string;
  roasts: [string, string, string];
  itemSets: [ReceiptItemSet, ReceiptItemSet];
  footerQuotes: [string, string, string];
}

export type ReceiptThemeId = "classic" | "midnight" | "cyber-mint" | "gold-vip";

export interface ReceiptTheme {
  id: ReceiptThemeId;
  name: string;
  isPro: boolean;
  description: string;
  exportBgColor: string;
  storyBackdropClass: string;
  paperClass: string;
  badgeClass: string;
  roastBoxClass: string;
  accentTextClass: string;
  watermarkClass: string;
  barcodeColor: string;
  swatchClass: string;
}

export interface GeneratedReceipt {
  archetypeId: string;
  archetypeCode: string;
  archetypeName: string;
  tagline: string;
  roast: string;
  items: ReceiptLineItem[];
  subtotal: number;
  emotionalTaxLabel: string;
  emotionalTax: number;
  totalCharge: number;
  footerQuote: string;
  orderNumber: string;
  registerId: string;
  timestamp: string;
  barcodeSeed: string;
  variantIndex: number;
}

export const ROAST_QUESTIONS: RoastQuestion[] = [
  {
    id: "coffeeOrder",
    prompt: "Your 3 PM survival fuel?",
    options: [
      { id: "matcha", label: "Iced oat matcha", vibeHint: "aesthetic" },
      { id: "espresso", label: "Triple shot espresso", vibeHint: "wired" },
      { id: "water", label: "Forgot to drink water", vibeHint: "chaotic" },
      { id: "boba", label: "Extra boba milk tea", vibeHint: "sweet" },
    ],
  },
  {
    id: "screenTime",
    prompt: "Your daily screen time report?",
    options: [
      { id: "low", label: "Under 3h (suspicious)", vibeHint: "offline" },
      { id: "mid", label: "5–7h standard scroll", vibeHint: "online" },
      { id: "high", label: "9h+ certified cyborg", vibeHint: "terminal" },
      { id: "off", label: "Turned tracking off", vibeHint: "denial" },
    ],
  },
  {
    id: "cartHabit",
    prompt: "Your 1 AM shopping move?",
    options: [
      { id: "abandon", label: "Fill cart, close tab", vibeHint: "window" },
      { id: "treat", label: "One daily 'little treat'", vibeHint: "impulse" },
      { id: "shipping", label: "Hunt free shipping 40m", vibeHint: "optimizer" },
      { id: "blind", label: "Checkout eyes closed", vibeHint: "reckless" },
    ],
  },
  {
    id: "replyStyle",
    prompt: "How fast do you text back?",
    options: [
      { id: "instant", label: "0.2 seconds flat", vibeHint: "eager" },
      { id: "business", label: "3–5 business days", vibeHint: "elusive" },
      { id: "mental", label: "Replied in my head", vibeHint: "ghost" },
      { id: "voicenote", label: "4-minute voice note", vibeHint: "dramatic" },
    ],
  },
  {
    id: "weekendPlan",
    prompt: "Ideal Sunday energy?",
    options: [
      { id: "rot", label: "Bed rot + 4 alarms", vibeHint: "cozy" },
      { id: "brunch", label: "Overpriced brunch", vibeHint: "social" },
      { id: "walk", label: "6-hour aimless walk", vibeHint: "mainchar" },
      { id: "nap", label: "'Productive' then nap", vibeHint: "delulu" },
    ],
  },
];

export const ARCHETYPES: RoastArchetype[] = [
  {
    id: "delusional-optimizer",
    code: "ARC-01",
    name: "The Delusional Optimizer",
    tagline: "Spends $40 to save $3.99 on shipping.",
    roasts: [
      "You treat minor errands like a NASA launch, then ignore the actual deadline sitting in your inbox. Your calendar is color-coded, yet your sleep schedule is a crime scene.",
      "You spent forty minutes hunting a 10% promo code only to add two impulse items you will never unbox. Efficiency is your aesthetic, not your reality.",
      "Every Sunday you swear this week is the reset. By Tuesday at 2 PM, you are negotiating with yourself over iced coffee and a 47-tab browser.",
    ],
    itemSets: [
      {
        items: [
          { name: "Color-Coded Notion Setup", qty: 1, price: 0.0 },
          { name: "Free Shipping Filler Item", qty: 2, price: 14.5 },
          { name: "Unused Pomodoro Timer", qty: 1, price: 4.25 },
          { name: "3 PM Iced Oat Matcha", qty: 1, price: 7.5 },
        ],
        emotionalTaxLabel: "Overthinking Surcharge",
        emotionalTax: 6.75,
      },
      {
        items: [
          { name: "Promo Code Hunt (42m)", qty: 1, price: 0.0 },
          { name: "Backup Planner Notebook", qty: 1, price: 18.0 },
          { name: "Emergency Snack Stash", qty: 2, price: 5.5 },
          { name: "Unopened Focus Playlist", qty: 1, price: 2.99 },
        ],
        emotionalTaxLabel: "Micro-Optimization Fee",
        emotionalTax: 5.25,
      },
    ],
    footerQuotes: [
      "Productivity is 90% buying the right pen.",
      "Still cheaper than therapy, allegedly.",
      "Tomorrow's you can handle the tabs.",
    ],
  },
  {
    id: "midnight-cart-philosopher",
    code: "ARC-02",
    name: "The 1 AM Cart Philosopher",
    tagline: "Builds $400 carts just to feel something.",
    roasts: [
      "Your wishlist is a museum of personalities you almost tried on at 1:14 AM. You close the tab like a responsible adult, then open it again ten minutes later.",
      "You do not actually want the ceramic lamp; you want the version of yourself who owns a ceramic lamp and drinks herbal tea before 10 PM.",
      "Retail therapy without the checkout button is your cardio. Your browser history is 80% 'maybe next payday' and 20% tracking packages you forgot ordering.",
    ],
    itemSets: [
      {
        items: [
          { name: "Aesthetic Desk Lamp (Saved)", qty: 1, price: 48.0 },
          { name: "Window-Shopping Dopamine", qty: 3, price: 0.0 },
          { name: "1 AM 'Little Treat' Order", qty: 1, price: 16.5 },
          { name: "Express Regret Shipping", qty: 1, price: 7.99 },
        ],
        emotionalTaxLabel: "Late-Night Impulse Tax",
        emotionalTax: 8.5,
      },
      {
        items: [
          { name: "Abandoned Linen Shirt", qty: 1, price: 54.0 },
          { name: "Discount Wheel Spin", qty: 1, price: 0.0 },
          { name: "Mystery Lip Balm", qty: 2, price: 9.0 },
          { name: "Card-Decline Avoidance", qty: 1, price: 4.5 },
        ],
        emotionalTaxLabel: "Wishlist Maintenance Fee",
        emotionalTax: 6.25,
      },
    ],
    footerQuotes: [
      "Saved for later. Forgotten by noon.",
      "If it's in the cart, it's basically yours.",
      "Free shipping is a human right.",
    ],
  },
  {
    id: "iced-matcha-monarch",
    code: "ARC-03",
    name: "The Iced Matcha Monarch",
    tagline: "Hydrates exclusively in $8 increments.",
    roasts: [
      "Water is free, yet your bloodstream is 60% oat milk and vibes. You hold a plastic cup like it's a royal scepter and call it self-care.",
      "Your monthly beverage budget could fund a small municipal bridge, but at least the cup matched your outfit in two Instagram Stories.",
      "You say you are 'cutting back' while ordering extra foam and a pastry you did not even look at the price for.",
    ],
    itemSets: [
      {
        items: [
          { name: "Ceremonial Oat Matcha", qty: 1, price: 8.25 },
          { name: "Oat Milk Upcharge", qty: 1, price: 1.5 },
          { name: "Plain Water (Skipped)", qty: 1, price: 0.0 },
          { name: "Almond Croissant Impulse", qty: 1, price: 6.75 },
        ],
        emotionalTaxLabel: "Liquid Personality Tax",
        emotionalTax: 4.5,
      },
      {
        items: [
          { name: "Iced Vanilla Cold Brew", qty: 2, price: 6.5 },
          { name: "Reusable Cup (Left Home)", qty: 1, price: 0.0 },
          { name: "Cafe Wi-Fi Squatting", qty: 1, price: 3.0 },
          { name: "Tip Screen Guilt", qty: 1, price: 2.5 },
        ],
        emotionalTaxLabel: "Caffeine Dependency Fee",
        emotionalTax: 5.0,
      },
    ],
    footerQuotes: [
      "No thoughts, just ice cubes rattling.",
      "Emotional support beverage acquired.",
      "Hydration is a spectrum.",
    ],
  },
  {
    id: "business-days-texter",
    code: "ARC-04",
    name: "The Business-Days Texter",
    tagline: "Replies in 3–5 working days, mentally instant.",
    roasts: [
      "You read the message from your lock screen, crafted a Pulitzer-worthy reply in your head, and left your friend on delivered until next Thursday.",
      "You start every text with 'Omg so sorry just seeing this!' when you were actively liking memes two minutes after they sent it.",
      "Your unread badge count is a four-digit horror story, yet you still expect an instant answer whenever you ask where everyone is eating.",
    ],
    itemSets: [
      {
        items: [
          { name: "'Sorry Just Saw This!'", qty: 4, price: 0.0 },
          { name: "Mental Draft Reply", qty: 1, price: 3.5 },
          { name: "4-Min Voice Note Ramble", qty: 1, price: 9.0 },
          { name: "Lock-Screen Preview Peek", qty: 6, price: 1.25 },
        ],
        emotionalTaxLabel: "Social Battery Surcharge",
        emotionalTax: 7.25,
      },
      {
        items: [
          { name: "Delivered Since Tuesday", qty: 1, price: 12.0 },
          { name: "Meme Sent Instead of Reply", qty: 2, price: 0.0 },
          { name: "Weekend Plan Bail Fee", qty: 1, price: 15.0 },
          { name: "Do Not Disturb Mode", qty: 1, price: 2.5 },
        ],
        emotionalTaxLabel: "Ghosting Insurance",
        emotionalTax: 5.75,
      },
    ],
    footerQuotes: [
      "Typing... since last October.",
      "I care deeply, just asynchronously.",
      "Please allow 5–7 business days.",
    ],
  },
  {
    id: "chronic-tab-hoarder",
    code: "ARC-05",
    name: "The Chronic Tab Hoarder",
    tagline: "94 open tabs, 12% battery, zero chill.",
    roasts: [
      "Your browser has so many tabs open the favicons turned into tiny unreadable dots, and your laptop fan sounds like it's preparing for takeoff.",
      "You refuse to bookmark anything because 'I'll read it tonight'—a lie you have told yourself since 2023.",
      "Closing a tab feels like losing a limb, even though you haven't clicked on tab #14 since the last solar eclipse.",
    ],
    itemSets: [
      {
        items: [
          { name: "Unclosed Article Tab", qty: 12, price: 0.5 },
          { name: "RAM Abuse Penalty", qty: 1, price: 14.0 },
          { name: "Duplicate Google Search", qty: 3, price: 1.5 },
          { name: "9% Battery Gamble", qty: 1, price: 6.0 },
        ],
        emotionalTaxLabel: "Digital Clutter Tax",
        emotionalTax: 4.99,
      },
      {
        items: [
          { name: "Tab Group Never Opened", qty: 4, price: 3.25 },
          { name: "Low-Power Mode Denial", qty: 1, price: 5.5 },
          { name: "Screenshot Never Revisited", qty: 8, price: 0.75 },
          { name: "Browser Crash Recovery", qty: 1, price: 9.99 },
        ],
        emotionalTaxLabel: "Attention Span Levy",
        emotionalTax: 6.5,
      },
    ],
    footerQuotes: [
      "Do not restart. I need all 88 tabs.",
      "Memory full. Vibes immaculate.",
      "Bookmarking is for quitters.",
    ],
  },
  {
    id: "treat-yourself-economist",
    code: "ARC-06",
    name: "The Treat-Yourself Economist",
    tagline: "Every minor inconvenience earns a reward.",
    roasts: [
      "You answered two emails before noon and immediately decided you deserve a $14 lunch and a new candle. Your financial advisor is sweating.",
      "In your personal economy, returning a parcel counts as earning money, and paying with Apple Pay basically makes it free.",
      "You have turned 'I survived today' into a full-time luxury lifestyle brand.",
    ],
    itemSets: [
      {
        items: [
          { name: "Survived One Meeting", qty: 1, price: 11.5 },
          { name: "Apple Pay Illusion", qty: 1, price: 0.0 },
          { name: "Artisanal Pastry Reward", qty: 1, price: 7.25 },
          { name: "Impulse Tote Bag", qty: 1, price: 19.0 },
        ],
        emotionalTaxLabel: "Girl-Math / Boy-Math Tax",
        emotionalTax: 5.4,
      },
      {
        items: [
          { name: "Sent One Scary Email", qty: 1, price: 13.75 },
          { name: "Return-Refund Profit", qty: 1, price: 0.0 },
          { name: "Matcha + Cookie Combo", qty: 1, price: 12.5 },
          { name: "Delivery App Service Fee", qty: 1, price: 6.99 },
        ],
        emotionalTaxLabel: "Hard-Day Compensation",
        emotionalTax: 4.8,
      },
    ],
    footerQuotes: [
      "Cash doesn't count if it's tap-to-pay.",
      "You earned this (for waking up).",
      "Savings account is a state of mind.",
    ],
  },
  {
    id: "bed-rot-connoisseur",
    code: "ARC-07",
    name: "The Bed-Rot Connoisseur",
    tagline: "Horizontal since Friday, thriving spiritually.",
    roasts: [
      "You set four alarms just to snooze all of them and scroll vertically while lying horizontally. Your mattress knows your spine better than your doctor.",
      "Leaving the house requires three business days of mental prep and a very persuasive snack promise.",
      "You call it 'recharging,' which is impressive considering you've been at 100% horizontal capacity for fourteen hours.",
    ],
    itemSets: [
      {
        items: [
          { name: "Snoozed Alarm Encore", qty: 4, price: 1.5 },
          { name: "DoorDash at Bedroom Door", qty: 1, price: 21.0 },
          { name: "Blanket Cocoon Rental", qty: 1, price: 0.0 },
          { name: "Rewatched Comfort Show", qty: 5, price: 2.0 },
        ],
        emotionalTaxLabel: "Gravity Resistance Fee",
        emotionalTax: 4.5,
      },
      {
        items: [
          { name: "Weekend Sunlight (0m)", qty: 1, price: 0.0 },
          { name: "Pillow Fort Architecture", qty: 1, price: 8.5 },
          { name: "Late-Night Craving Tax", qty: 1, price: 16.75 },
          { name: "Skipped Laundry Mountain", qty: 1, price: 7.0 },
        ],
        emotionalTaxLabel: "Horizontal Living Levy",
        emotionalTax: 5.25,
      },
    ],
    footerQuotes: [
      "Verticality is overrated anyway.",
      "Rest is productive (citation needed).",
      "Do not perceive me before 1 PM.",
    ],
  },
  {
    id: "caffeine-powered-ghost",
    code: "ARC-08",
    name: "The Caffeine-Powered Ghost",
    tagline: "Runs on espresso, skips lunch, vanishes by 6.",
    roasts: [
      "You have had three coffees and zero actual meals, and now you're wondering why your hands are vibrating at 60 frames per second.",
      "People think you're mysterious, when in reality you just forgot to eat and went straight to bed at 8:30 PM.",
      "Your heartbeat sounds like a techno remix, yet you still claim 'coffee doesn't really affect me anymore.'",
    ],
    itemSets: [
      {
        items: [
          { name: "Triple Shot Americano", qty: 2, price: 5.25 },
          { name: "Lunch (Forgotten)", qty: 1, price: 0.0 },
          { name: "3 PM Heart Palpitations", qty: 1, price: 4.5 },
          { name: "Mysterious Early Exit", qty: 1, price: 9.0 },
        ],
        emotionalTaxLabel: "Adrenal Fatigue Fee",
        emotionalTax: 6.0,
      },
      {
        items: [
          { name: "Cold Brew Refill", qty: 2, price: 5.75 },
          { name: "Crackers as Dinner", qty: 1, price: 3.5 },
          { name: "Irish Goodbye at Party", qty: 1, price: 0.0 },
          { name: "2 AM Ceiling Staring", qty: 1, price: 11.0 },
        ],
        emotionalTaxLabel: "Jitter Stabilization Tax",
        emotionalTax: 4.75,
      },
    ],
    footerQuotes: [
      "No food, only bean water.",
      "I'm fine, just vibrating.",
      "See you never (affectionate).",
    ],
  },
  {
    id: "aesthetic-procrastinator",
    code: "ARC-09",
    name: "The Aesthetic Procrastinator",
    tagline: "Makes a moodboard instead of starting.",
    roasts: [
      "Before doing a 20-minute task, you cleaned your desk, lit a cedarwood candle, picked a font, and made a playlist. The task is still untouched.",
      "Your procrastination looks so put-together on Stories that nobody suspects you are three days behind on everything.",
      "You confuse 'setting the vibe' with 'doing the work'—and honestly, your vibes are immaculate.",
    ],
    itemSets: [
      {
        items: [
          { name: "Workspace Desk Reset", qty: 1, price: 0.0 },
          { name: "Soy Candle Ignition", qty: 1, price: 14.0 },
          { name: "Font Selection Spiral", qty: 1, price: 7.5 },
          { name: "Actual Work Completed", qty: 1, price: 0.01 },
        ],
        emotionalTaxLabel: "Vibe-First Surcharge",
        emotionalTax: 6.49,
      },
      {
        items: [
          { name: "Curated Lo-Fi Playlist", qty: 1, price: 3.0 },
          { name: "Matcha Desk Photo", qty: 2, price: 7.5 },
          { name: "Pinterest Rabbit Hole", qty: 1, price: 9.25 },
          { name: "Deadline Panic Buffer", qty: 1, price: 8.0 },
        ],
        emotionalTaxLabel: "Curated Delay Fee",
        emotionalTax: 5.5,
      },
    ],
    footerQuotes: [
      "If the lighting is bad, I can't work.",
      "Process > output (for now).",
      "Looks productive from a distance.",
    ],
  },
  {
    id: "overpriced-brunch-regular",
    code: "ARC-10",
    name: "The Overpriced Brunch Regular",
    tagline: "Pays $24 for toast and calls it networking.",
    roasts: [
      "You happily pay $24 for two poached eggs on sourdough just to sit in natural lighting and debrief drama from three weeks ago.",
      "Your weekend schedule is 40% waiting for a table, 40% splitting the bill awkwardly, and 20% saying 'we should do this more often.'",
      "You never check the menu price for sparkling water until the receipt hits the table like a jump scare.",
    ],
    itemSets: [
      {
        items: [
          { name: "Sourdough Avo Toast", qty: 1, price: 22.0 },
          { name: "Sparkling Water (Tricked)", qty: 1, price: 7.5 },
          { name: "Photo Before Eating", qty: 3, price: 0.0 },
          { name: "2-Hour Table Gossip", qty: 1, price: 10.0 },
        ],
        emotionalTaxLabel: "Natural Lighting Fee",
        emotionalTax: 6.5,
      },
      {
        items: [
          { name: "Truffle Fries (For Table)", qty: 1, price: 15.0 },
          { name: "Bottomless Mimosa Math", qty: 2, price: 12.0 },
          { name: "Venmo Request Delay", qty: 1, price: 3.25 },
          { name: "Sunday Nap Recovery", qty: 1, price: 0.0 },
        ],
        emotionalTaxLabel: "Weekend Aesthetic Tax",
        emotionalTax: 5.75,
      },
    ],
    footerQuotes: [
      "Eggs taste better with a 45m wait.",
      "Camera eats first, always.",
      "Split evenly? Sure, I only had toast.",
    ],
  },
  {
    id: "silent-doomscroller",
    code: "ARC-11",
    name: "The Silent Doomscroller",
    tagline: "9 hours screen time, zero posts since 2022.",
    roasts: [
      "You watch everyone's Stories within four minutes of posting, yet your own grid has been frozen in time like a museum exhibit.",
      "Your thumb has run a marathon today while your face stayed completely expressionless in the dark.",
      "You know niche internet drama from three continents, but you couldn't tell anyone what you had for breakfast.",
    ],
    itemSets: [
      {
        items: [
          { name: "3 AM Reel Spiral", qty: 1, price: 14.5 },
          { name: "Story Views (Anonymous)", qty: 28, price: 0.25 },
          { name: "Blue-Light Eye Strain", qty: 1, price: 8.0 },
          { name: "Original Posts Made", qty: 0, price: 0.0 },
        ],
        emotionalTaxLabel: "Algorithm Rent Fee",
        emotionalTax: 6.25,
      },
      {
        items: [
          { name: "Muted Group Chat Lurking", qty: 1, price: 5.0 },
          { name: "Saved Workout Video", qty: 6, price: 0.0 },
          { name: "Comment Section Reading", qty: 1, price: 11.5 },
          { name: "Thumb Tendonitis Care", qty: 1, price: 7.5 },
        ],
        emotionalTaxLabel: "Lurker Privilege Tax",
        emotionalTax: 4.9,
      },
    ],
    footerQuotes: [
      "Seen by you, 1m ago.",
      "Just observing the simulation.",
      "One more video then sleep (lie).",
    ],
  },
  {
    id: "main-character-commuter",
    code: "ARC-12",
    name: "The Main-Character Commuter",
    tagline: "Headphones on, staring out the window.",
    roasts: [
      "You put on noise-canceling headphones and stared out a rainy window like you're in an indie film finale—all on a 15-minute ride to buy toothpaste.",
      "If your headphones die mid-commute, you experience immediate existential dread and walk twice as fast.",
      "You've walked past three acquaintances this month pretending you didn't see them because your soundtrack was too good to pause.",
    ],
    itemSets: [
      {
        items: [
          { name: "Dramatic Window Stare", qty: 1, price: 9.0 },
          { name: "Noise-Canceling Shield", qty: 1, price: 12.5 },
          { name: "6-Hour Aimless Walk", qty: 1, price: 0.0 },
          { name: "Skipped Small Talk", qty: 3, price: 2.5 },
        ],
        emotionalTaxLabel: "Soundtrack Licensing Fee",
        emotionalTax: 5.0,
      },
      {
        items: [
          { name: "Missed Stop (Vibing)", qty: 1, price: 6.5 },
          { name: "100% Volume Escapism", qty: 1, price: 8.75 },
          { name: "Fake Busy Walk Pace", qty: 1, price: 4.25 },
          { name: "AirPod Battery Panic", qty: 1, price: 7.0 },
        ],
        emotionalTaxLabel: "Main Character Royalty",
        emotionalTax: 6.0,
      },
    ],
    footerQuotes: [
      "Do not speak to me, I'm scoring.",
      "Directed by my Spotify queue.",
      "Plot twist: forgot my keys.",
    ],
  },
  {
    id: "midnight-snack-strategist",
    code: "ARC-13",
    name: "The Midnight Snack Strategist",
    tagline: "Cooks a 3-course meal at 12:45 AM.",
    roasts: [
      "You claimed you weren't hungry at dinner, and now at 12:48 AM you are standing in fridge light negotiating with shredded cheese.",
      "Your stealth skills when closing the microwave at 0:01 seconds deserve a government clearance.",
      "Delivery drivers know your porch light better than your neighbors do.",
    ],
    itemSets: [
      {
        items: [
          { name: "12:45 AM Instant Noodles", qty: 1, price: 6.5 },
          { name: "Fridge Light Staring", qty: 3, price: 0.0 },
          { name: "Secret Ice Cream Pint", qty: 1, price: 9.75 },
          { name: "Microwave 0:01s Defusal", qty: 1, price: 4.0 },
        ],
        emotionalTaxLabel: "Nocturnal Craving Tax",
        emotionalTax: 5.75,
      },
      {
        items: [
          { name: "Late-Night Delivery Surge", qty: 1, price: 18.5 },
          { name: "Extra Garlic Sauce", qty: 2, price: 1.5 },
          { name: "Dishwasher Denial", qty: 1, price: 5.0 },
          { name: "Morning Bloating Fee", qty: 1, price: 6.25 },
        ],
        emotionalTaxLabel: "After-Hours Kitchen Fee",
        emotionalTax: 4.5,
      },
    ],
    footerQuotes: [
      "Calories sleep after midnight.",
      "Shredded cheese hits different at 1 AM.",
      "Worth it. Ask me again at 8 AM.",
    ],
  },
  {
    id: "inbox-zero-cosplayer",
    code: "ARC-14",
    name: "The Inbox Zero Cosplayer",
    tagline: "Archives everything, solves nothing.",
    roasts: [
      "You select-all and 'Mark as Read' every Friday like a digital magician, pretending 412 unread newsletters never existed.",
      "You type 'Per my last email' with polite fury, then immediately need a 20-minute lie-down.",
      "Your to-do list is three apps deep and all of them have overdue tasks from April.",
    ],
    itemSets: [
      {
        items: [
          { name: "Select All -> Mark Read", qty: 1, price: 0.0 },
          { name: "'Hope This Finds You Well'", qty: 4, price: 2.25 },
          { name: "Calendar Reschedule", qty: 2, price: 6.5 },
          { name: "Polite Passive-Aggression", qty: 1, price: 8.0 },
        ],
        emotionalTaxLabel: "Corporate Masking Fee",
        emotionalTax: 5.25,
      },
      {
        items: [
          { name: "30-Min Could-Be-Email", qty: 1, price: 15.0 },
          { name: "Muted Slack Channel", qty: 3, price: 1.5 },
          { name: "Weekend Laptop Guilt", qty: 1, price: 9.5 },
          { name: "'Circle Back' Delay", qty: 1, price: 4.0 },
        ],
        emotionalTaxLabel: "Inbox Mirage Levy",
        emotionalTax: 4.75,
      },
    ],
    footerQuotes: [
      "Let's take this offline (never).",
      "Out of office in spirit.",
      "Archived = resolved.",
    ],
  },
  {
    id: "spontaneous-burnout",
    code: "ARC-15",
    name: "The Spontaneous Burnout",
    tagline: "Says yes to everything, regrets by Tuesday.",
    roasts: [
      "On Monday you agree to three dinners, a side project, and a 7 AM workout. By Wednesday you are staring at a wall wondering who signed you up for this.",
      "You run on pure adrenaline and unrealistic optimism until your body schedules an unapproved 12-hour nap.",
      "Your favorite sentence is 'I'm down!' followed 48 hours later by 'Hey, super random, can we move to next month?'",
    ],
    itemSets: [
      {
        items: [
          { name: "Overcommitted Plans", qty: 3, price: 8.0 },
          { name: "7 AM Alarm Optimism", qty: 1, price: 4.5 },
          { name: "Emergency Raincheck", qty: 2, price: 5.25 },
          { name: "4-Hour Unplanned Nap", qty: 1, price: 0.0 },
        ],
        emotionalTaxLabel: "People-Pleasing Tax",
        emotionalTax: 7.0,
      },
      {
        items: [
          { name: "Side-Quest Sign-Up", qty: 1, price: 14.0 },
          { name: "Energy Drink Rescue", qty: 2, price: 4.25 },
          { name: "Social Calendar Regret", qty: 1, price: 9.5 },
          { name: "Blank Stare Recovery", qty: 1, price: 3.0 },
        ],
        emotionalTaxLabel: "Overbooking Penalty",
        emotionalTax: 6.25,
      },
    ],
    footerQuotes: [
      "I said yes when I was a different person.",
      "Schedule full. Soul tired.",
      "Next month is definitely my month.",
    ],
  },
];

export const RECEIPT_THEMES: Record<ReceiptThemeId, ReceiptTheme> = {
  classic: {
    id: "classic",
    name: "Classic",
    isPro: false,
    description: "Original warm thermal paper",
    exportBgColor: "#dcd8cd",
    storyBackdropClass:
      "bg-gradient-to-b from-[#e8e5dc] via-[#dcd8cd] to-[#cfcabd]",
    paperClass:
      "[--receipt-paper:#fcfbf7] [--receipt-ink:#161616] [--receipt-ink-muted:#575651] [--receipt-rule:rgba(22,22,22,0.28)]",
    badgeClass:
      "border border-[#161616]/25 bg-[#161616]/5 text-[#161616]",
    roastBoxClass:
      "border border-dashed border-[#161616]/35 bg-[#161616]/[0.03] text-[#161616]",
    accentTextClass: "text-[#161616]",
    watermarkClass: "text-[#161616]/55",
    barcodeColor: "#161616",
    swatchClass: "bg-[#fcfbf7] border-[#d6d1c4]",
  },
  midnight: {
    id: "midnight",
    name: "Midnight Thermal",
    isPro: true,
    description: "Inverted dark thermal stock",
    exportBgColor: "#111116",
    storyBackdropClass:
      "bg-gradient-to-b from-[#09090b] via-[#111116] to-[#18181f]",
    paperClass:
      "[--receipt-paper:#141418] [--receipt-ink:#f4f4f0] [--receipt-ink-muted:#a1a1aa] [--receipt-rule:rgba(244,244,240,0.24)]",
    badgeClass:
      "border border-[#f4f4f0]/25 bg-[#f4f4f0]/10 text-[#f4f4f0]",
    roastBoxClass:
      "border border-dashed border-[#f4f4f0]/30 bg-[#f4f4f0]/[0.05] text-[#f4f4f0]",
    accentTextClass: "text-[#f4f4f0]",
    watermarkClass: "text-[#f4f4f0]/60",
    barcodeColor: "#f4f4f0",
    swatchClass: "bg-[#141418] border-[#3f3f46]",
  },
  "cyber-mint": {
    id: "cyber-mint",
    name: "Cyber Mint",
    isPro: true,
    description: "CRT terminal mint paper",
    exportBgColor: "#08382e",
    storyBackdropClass:
      "bg-gradient-to-b from-[#062922] via-[#08382e] to-[#05201b]",
    paperClass:
      "[--receipt-paper:#e8fff6] [--receipt-ink:#062c22] [--receipt-ink-muted:#226654] [--receipt-rule:rgba(6,44,34,0.28)]",
    badgeClass:
      "border border-[#062c22]/25 bg-[#10b981]/15 text-[#062c22]",
    roastBoxClass:
      "border border-dashed border-[#062c22]/35 bg-[#10b981]/10 text-[#062c22]",
    accentTextClass: "text-[#064e3b]",
    watermarkClass: "text-[#a7f3d0]/70",
    barcodeColor: "#062c22",
    swatchClass: "bg-[#e8fff6] border-[#6ee7b7]",
  },
  "gold-vip": {
    id: "gold-vip",
    name: "Gold VIP",
    isPro: true,
    description: "Warm champagne VIP stock",
    exportBgColor: "#2c2214",
    storyBackdropClass:
      "bg-gradient-to-b from-[#1f1910] via-[#2c2214] to-[#17120b]",
    paperClass:
      "[--receipt-paper:#fbf3dc] [--receipt-ink:#261b08] [--receipt-ink-muted:#6e5628] [--receipt-rule:rgba(38,27,8,0.28)]",
    badgeClass:
      "border border-[#855f16]/35 bg-[#d4a017]/15 text-[#3d2b07]",
    roastBoxClass:
      "border border-dashed border-[#855f16]/40 bg-[#d4a017]/10 text-[#261b08]",
    accentTextClass: "text-[#5c4009]",
    watermarkClass: "text-[#f5dfa0]/70",
    barcodeColor: "#261b08",
    swatchClass: "bg-[#fbf3dc] border-[#d4a017]",
  },
};

export function getDefaultAnswers(): RoastAnswers {
  return {
    coffeeOrder: ROAST_QUESTIONS[0].options[0].id,
    screenTime: ROAST_QUESTIONS[1].options[1].id,
    cartHabit: ROAST_QUESTIONS[2].options[0].id,
    replyStyle: ROAST_QUESTIONS[3].options[1].id,
    weekendPlan: ROAST_QUESTIONS[4].options[3].id,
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

function formatDeterministicTimestamp(seed: number): string {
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

export function generateRoastReceipt(
  answers: RoastAnswers,
  variantIndex = 0
): GeneratedReceipt {
  const normalizedVariant = Math.max(0, Math.floor(variantIndex));
  const signature = ROAST_QUESTIONS.map(
    (q) => `${q.id}:${answers[q.id] ?? q.options[0].id}`
  ).join("|");

  const baseHash = hashString(signature);
  const archetypeIndex = baseHash % ARCHETYPES.length;
  const archetype = ARCHETYPES[archetypeIndex];

  const variantHash = hashString(`${signature}|v:${normalizedVariant}`);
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

  const orderDigits = String(1000 + (variantHash % 9000));
  const registerDigits = String(1 + (baseHash % 9)).padStart(2, "0");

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
    orderNumber: `RV-${orderDigits}`,
    registerId: `POS-${registerDigits}`,
    timestamp: formatDeterministicTimestamp(variantHash),
    barcodeSeed: `${archetype.code}-${orderDigits}-${normalizedVariant}`,
    variantIndex: normalizedVariant,
  };
}
