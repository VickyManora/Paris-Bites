/**
 * ─────────────────────────────────────────────────────────────
 *  ALL PARIS BITES COPY LIVES HERE.
 *  Prices, bowls, links, hours — change them here, nowhere else.
 * ─────────────────────────────────────────────────────────────
 */

export const brand = {
  name: "Paris Bites",
  descriptor: "Chocolaterie & Desserts",
  tagline: "Handcrafted desserts, made fresh to order.",
  city: "Pune",
  area: "Aundh",
  /* One sentence describing the business, used by the page metadata, the
     link preview and the installed app's manifest. It lives here rather than
     beside any one of them so those three can never drift apart. */
  description:
    "Handcrafted chocolate bowls and waffles, made fresh to order at the Paris Bites dessert cart near Westend Mall, Aundh, Pune. Open Tue–Sun, 7–11 PM.",
};

/* ── Opening hours ─────────────────────────────────────────
   The single source for when the cart is open. The structured data Google
   reads (lib/structured-data.ts) is built from this, and the countdown and
   counters in lib/live-activity.ts follow it — so the hours shown on the
   page, the hours in search results and the "open now" pill cannot disagree.
   Change the hours here, then the matching copy below (it says them in words).
   ───────────────────────────────────────────────────────── */
export const openingHours = {
  /** 24-hour clock, local (IST) */
  opens: 19,
  closes: 23,
  /** 0 = Sunday … 6 = Saturday; the cart does not open on these days */
  closedWeekdays: [1] as readonly number[],
  closedDayName: "Monday",
};

/* ── Installed app ─────────────────────────────────────────
   What the phone shows once Paris Bites is on the home screen: the label
   under the icon, and the colours the splash screen is painted in before
   the first frame renders. `theme` matches the page background in
   globals.css (--cream-100) so the splash hands over to the real page
   without a flash of a different cream.
   ───────────────────────────────────────────────────────── */
export const installedApp = {
  /** under the icon on a home screen — long names get truncated, so keep it short */
  shortName: "Paris Bites",
  theme: "#faf8f5",
  background: "#faf8f5",
};

export const links = {
  whatsapp: "https://wa.me/918989942017",
  whatsappNumber: "918989942017",
  instagram: "https://www.instagram.com/parisbitesofficial/",
  /** the Google listing's reviews — every "Read our Google Reviews" link */
  googleReviews: "https://maps.app.goo.gl/Th9Ek6JtDf4gN9D56",
  /** the place itself — used by the map card and "Open in Google Maps" */
  maps: "https://maps.app.goo.gl/NvWorxyM6D2BoDHz6",
  /* "Get Directions" should start navigating, not open a page you then have
     to tap Directions on. This is Google's documented directions URL with
     the business as the destination; it resolves by name and area, which is
     reliable for a listed business. Swap `destination` for a Place ID
     (`&destination_place_id=ChIJ…`) if we ever want it pin-exact. */
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("Paris Bites Chocolaterie & Desserts, Aundh, Pune"),
};

/* ── Google reviews ────────────────────────────────────────
   The live numbers from the Google Business listing. `url` points at the
   listing itself so anyone can check the claim — never state a rating here
   that the listing does not show. Update the rating and the count together.

   `count` is how many people left a rating, which is a much smaller number
   than how many have been served — see hero.stats for that one. The badge
   renders as "4.9 (254)", built from these two fields so the number in the
   copy can never drift from the number here.
   ───────────────────────────────────────────────────────── */
export const reviews = {
  /** out of 5; the fifth star is drawn part-filled, so 4.9 stays 4.9 */
  rating: 4.9,
  outOf: 5,
  /** ratings left on the listing */
  count: 254,
  source: "Google reviews",
  url: links.googleReviews,
  /** the whole claim in one sentence — the stars themselves are decorative */
  aria: "Rated 4.9 out of 5 from 254 Google reviews",
};

/* ── Reviews section ───────────────────────────────────────
   A pointer to the reviews, not a copy of them: the numbers come from
   `reviews` above and the button opens the Google listing, so nothing here
   can claim more than the listing shows. No rating markup goes into the
   structured data — Google ignores self-served ratings for a business.
   ───────────────────────────────────────────────────────── */
export const reviewsSection = {
  kicker: "Google reviews",
  heading: [
    { text: "Read our customer", accent: false },
    { text: "reviews", accent: true },
  ],
  body: "Read what customers are saying about our bowls and waffles, straight from our Google listing.",
  ratingLabel: "Loved by dessert lovers",
  countLabel: "Google reviews",
  countNote: "Customer trust",
  cta: "Read our Google Reviews",
  footerLink: "Read our Google Reviews",
};

/* ── Link preview ──────────────────────────────────────────
   The card WhatsApp, Instagram and X draw when someone shares the URL —
   rendered by app/opengraph-image.tsx. Keep the headline to roughly 40
   characters; past that it starts crowding the cart photo beside it.
   ───────────────────────────────────────────────────────── */
export const share = {
  headline: "Chocolate dessert bowls & waffles",
  sub: "Made fresh to order, every evening",
};

export const nav = {
  links: [
    { label: "Home", href: "#home" },
    { label: "Why Us", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Waffles", href: "#waffles" },
    { label: "Visit", href: "#visit" },
  ],
  hours: "Tue–Sun 7–11 PM",
};

export const hero = {
  // one line per row; `accent` renders in italic gold
  headline: [
    { text: "Paris vibes", accent: false },
    { text: "on your street", accent: true },
  ],
  body: "Street desserts, crafted with Parisian love. Every bowl is made fresh, using quality ingredients and a lot of love.",
  cta: "View menu",
  secondaryCta: "Visit us today",
  stats: [
    { value: "2500+", label: "Bowls served", countUp: 2500 },
    { value: "7 PM", label: "Doors open" },
    { value: "8", label: "Signature bowls", countUp: 8 },
    { value: "100%", label: "Made to order" },
  ],
};

/* ── The hero's reward ticket ──────────────────────────────
   Only the wording for a visitor we do not recognise lives here. Every
   other line the ticket shows — the prize, the invitation to spend it —
   is a milestone's own `short` and `cta` from lib/loyalty/config.ts, so
   the ladder stays the one place a reward is described.
   ───────────────────────────────────────────────────────── */
export const heroTicket = {
  /** first visit: the hook stated as money, not as a programme to join */
  inviteLead: "Your 1st order gets 20% OFF",
  /* An instruction now, not a reassurance: the gift is taken by tapping the
     ticket. It still may not say "sign up" — naming the step in order to deny
     it plants the idea that there is one, and there isn't. */
  inviteCta: "Tap to claim — applied at checkout",
  /* Once taken. It names where the discount went, because someone who has
     just tapped something wants to know it landed somewhere real. */
  claimedLead: "20% OFF is yours",
  claimedCta: "Waiting in your cart — go pick your bowls",
  /** the stamp that lands on the ticket at the moment of claiming */
  claimedStamp: "20% OFF CLAIMED",
  oneAway: "One more order unlocks it",
  /** n more orders unlock it — the 4th Bite carries no reward, so this is 2 */
  moreAway: (n: number) => `${n} more orders unlock it`,
  /* The ribbon across the ticket's top-left corner. Two words at most: it is
     a flourish that says "this is a gift", not a second headline, and the
     lead line underneath is the part carrying the offer. */
  ribbon: {
    invite: "Welcome gift",
    claimed: "Gift claimed",
    reward: "Reward unlocked",
    journey: "Bite Club",
    vip: "Bite Club VIP",
  },
  /** appended while the cart is shut, so "order now" never over-promises */
  opensIn: "doors open in",
  /** used instead of a countdown once it is more than half a day out */
  opensAt: "doors open 7 PM",
  /** today is the day off, or the next opening is after it */
  opensTuesday: "back Tuesday 7 PM",
};

/* ── The ambient band under the hero ───────────────────────
   Low-value, repeated facts — the kind of thing a scrolling strip is
   honest about carrying. The first two were the hero's badge pills; they
   moved here so the first screen could give that row to the ticket.
   Short phrases only: this travels.
   ───────────────────────────────────────────────────────── */
export const marquee = {
  label: "Paris Bites at a glance",
  items: [
    "Prepared fresh after you order",
    "Loved by chocolate lovers in Aundh",
    "Open 7–11 PM · Closed Mondays",
    "Aundh, Pune",
  ],
};

/* ── Live activity ─────────────────────────────────────────
   The counter is a SIMULATION — this project has no order
   backend, so no sale is ever observed here (see
   lib/live-activity.ts). The on-screen disclaimer was removed at
   the owner's request — the figures are still simulated, so keep
   the wording as "served" and never "sold".
   ───────────────────────────────────────────────────────── */
export const liveActivity = {
  heading: "Live activity",
  kicker: "Fresh from the cart",
  closing: "Made fresh. Served warm. Gone quickly.",
  servingTonight: "Serving tonight",
  opening: "Opens at 7 PM",
  ended: "Back tomorrow at 7 PM",
  /** today is the day off, or tonight was the last night before it */
  dayOff: "Closed Mondays · back Tuesday 7 PM",
  statusOpen: "Live",
  /** prefix for the countdown that replaces a plain "opening soon" */
  statusCountdown: "Opens in",
  statusClosed: "Service ended",
  bowls: "Bowls served",
  waffles: "Waffles served",
};

/* ── Website offer ─────────────────────────────────────────
   The blanket 20% is gone: it now belongs to Bite Club, as the reward for
   the 1st and 2nd Bites. A discount everybody gets on every order cannot
   also be a reward for ordering again — see lib/loyalty/config.ts, which
   is the only place a discount is defined.
   ───────────────────────────────────────────────────────── */
export const menuStrip = {
  headline: "Every website order earns a Bite Club reward",
  body: "20% off your next order, a ₹99 Signature Bowl, a free bowl — website only.",
  cta: "See the rewards",
};

/* ── Orders ────────────────────────────────────────────────
   There is no backend: an order leaves as a WhatsApp message the customer
   sends themselves. What the site can do is remember what was sent, on
   this device, so the cart survives a refresh and the last order can be
   repeated with one tap. See lib/orders.ts.
   ───────────────────────────────────────────────────────── */
export const orders = {
  lastTitle: "Your last order",
  reorder: "Order this again",
  placedPrefix: "Sent",
  emptyHistory: "Nothing ordered from this device yet.",
};

export const why = {
  kicker: "Why Paris Bites",
  heading: [
    { text: "The difference quality", accent: false },
    { text: "and care make", accent: true },
  ],
  items: [
    {
      n: "1",
      title: "Premium Chocolate",
      body: "Finest Belgian and French chocolate, sourced from the best chocolatiers.",
    },
    {
      n: "2",
      title: "Clean & Hygienic",
      body: "Maintained to the highest standards of cleanliness and food safety.",
    },
    {
      n: "3",
      title: "No Smoking, No Noise",
      body: "A peaceful, family-friendly environment for everyone to enjoy.",
    },
    {
      n: "4",
      title: "Evening Dessert Spot",
      body: "Perfect place to unwind with sweet treats after a long day.",
    },
  ],
  cta: "See the bowls",
};

/* ── Menu ──────────────────────────────────────────────────
   `combo` is the price for any TWO bowls from that category.
   It is applied automatically in the cart — see lib/pricing.ts.
   ───────────────────────────────────────────────────────── */

export type Bowl = {
  id: string;
  name: string;
  note: string;
  /**
   * The regular size — Medium on a bowl, Regular on a waffle. It is ordered
   * under the bare id, which is what `price` has always meant.
   */
  price: number;
  /** the Mini size: the entry price */
  mini: number;
  /** the Full size; bowls only — a product without one is not sold Full */
  full?: number;
  /**
   * What the regular size cost before the September 2026 repricing, shown
   * struck through beside the new one.
   *
   * Only ever a price this menu actually charged. An "original" we never
   * asked for is an invented discount, and the customer has no way to tell
   * the difference — which is precisely why it must not be done.
   */
  original?: number;
  badge?: string;
  tone: "dark" | "berry" | "caramel" | "cream";
};

export type Category = {
  id: string;
  title: string;
  /* What one item from this category IS, in one word. The menu shows bowls
     and waffles under their own headings, so the page never needs it — but
     an order slip is just a list, and "Death by Chocolate" is both a bowl
     and a waffle at different prices. Whoever is packing the bag has to be
     able to tell them apart. */
  kind: "Bowl" | "Waffle";
  serves: string;
  /** price for any TWO items from this category; omit for no combo offer */
  combo?: number;
  items: Bowl[];
};

export const menu = {
  kicker: "The menu",
  heading: [
    { text: "Our signature", accent: false },
    { text: "desserts", accent: true },
  ],
  body: "Handcrafted with love, served with elegance. Prepared fresh after you order.",
  special: "Today's special: Biscoff Delight",
  firstTime: "First time at Paris Bites? Start with Nutella Bliss or Death by Chocolate.",
  currency: "₹",
  categories: [
    {
      id: "signature",
      title: "Signature Bowls",
      kind: "Bowl" as const,
      serves: "Serves 1 · Rich & filling",
      items: [
        {
          id: "death-by-chocolate",
          name: "Death by Chocolate",
          note: "Rich dark chocolate bowl with brownie chunks, chocolate sauce & whipped cream",
          price: 129,
          mini: 79,
          full: 199,
          original: 149,
          badge: "Bestseller",
          tone: "dark",
        },
        {
          id: "oreo-licious",
          name: "Oreo Licious Bowl",
          note: "Crushed Oreos with vanilla cream and chocolate fudge",
          price: 139,
          mini: 79,
          full: 209,
          original: 159,
          badge: "Most loved",
          tone: "cream",
        },
        {
          id: "kitkat-break",
          name: "KitKat Break Bowl",
          note: "Crunchy KitKat pieces with chocolate mousse and caramel",
          price: 139,
          mini: 79,
          full: 209,
          original: 169,
          tone: "caramel",
        },
      ],
    },
    {
      id: "premium",
      title: "Premium Bowls",
      kind: "Bowl" as const,
      serves: "Serves 1 · Indulgent & luxurious",
      items: [
        {
          id: "tiramisu",
          name: "Tiramisu Indulgence",
          note: "Coffee-soaked ladyfingers with mascarpone cream and cocoa dust",
          price: 169,
          mini: 89,
          full: 249,
          original: 199,
          badge: "Signature",
          tone: "cream",
        },
        {
          id: "strawberry-bliss",
          name: "Strawberry Chocolate Bliss",
          note: "Fresh strawberries with chocolate cream and berry compote",
          price: 169,
          mini: 89,
          full: 249,
          original: 219,
          tone: "berry",
        },
        {
          id: "biscoff-delight",
          name: "Biscoff Delight Bowl",
          note: "Biscoff cookie butter bowl with caramel swirls and cookie crumbles",
          price: 179,
          mini: 99,
          full: 269,
          original: 229,
          tone: "caramel",
        },
        {
          id: "blueberry-bliss",
          name: "Blueberry Chocolate Bliss",
          note: "Fresh blueberries with chocolate cream and white chocolate",
          price: 169,
          mini: 89,
          full: 249,
          original: 229,
          tone: "berry",
        },
        {
          id: "nutella-bliss",
          name: "Nutella Bliss Bowl",
          note: "Creamy Nutella base with hazelnut crunch and chocolate drizzle",
          price: 179,
          mini: 99,
          full: 269,
          original: 239,
          tone: "dark",
        },
      ],
    },
  ] satisfies Category[],
  /* Every bowl comes in three sizes and the card shows all of them, so the
     line under the grid explains the choice rather than a 2-for offer. The combos were
     retired with the September 2026 repricing: two Full Signature bowls came
     to ₹248 against a ₹299 combo, which is not an offer, it is a surcharge. */
  sizeNote: "Every bowl comes in three sizes — Mini to try, Medium for one, Full to share.",
};

/* ── Waffles ───────────────────────────────────────────────
   A category in its own right, so the cart and the WhatsApp
   order message treat waffles exactly like bowls. No `combo`
   here — the 2-for offer is a bowls promotion only.

   `image` is the slug in lib/waffle-images.ts. A waffle with no
   entry there renders the "photo coming soon" card rather than
   borrowing another product's photograph.
   ───────────────────────────────────────────────────────── */
export const waffles = {
  kicker: "Freshly pressed",
  heading: [
    { text: "Paris Bites", accent: false },
    { text: "waffles", accent: true },
  ],
  body: "Crispy, chocolatey & made to melt your heart. Pressed to order and layered while still warm.",
  category: {
    id: "waffles",
    title: "Waffles",
    kind: "Waffle" as const,
    serves: "Serves 1 · Pressed to order",
    items: [
      {
        id: "waffle-death-by-chocolate",
        name: "Death by Chocolate",
        note: "Cocoa waffle layered with dark chocolate and vanilla cream.",
        price: 129,
        mini: 79,
        original: 149,
        tone: "dark" as const,
      },
      {
        id: "waffle-kitkat-break",
        name: "KitKat Break",
        note: "Cocoa waffle stacked with KitKat fingers and chocolate spread.",
        price: 139,
        mini: 89,
        original: 159,
        tone: "caramel" as const,
      },
      {
        id: "waffle-strawberry-bliss",
        name: "Strawberry Bliss",
        note: "Strawberry waffle layered with fresh strawberries and vanilla cream.",
        price: 149,
        mini: 89,
        original: 169,
        tone: "berry" as const,
      },
      {
        id: "waffle-blueberry-dream",
        name: "Blueberry Dream",
        note: "Golden waffle layered with fresh blueberries and cream.",
        price: 149,
        mini: 89,
        original: 169,
        tone: "berry" as const,
      },
      {
        id: "waffle-nutella-indulgence",
        name: "Nutella Indulgence",
        note: "Cocoa waffle folded over layers of hazelnut chocolate spread.",
        price: 169,
        mini: 99,
        original: 189,
        tone: "dark" as const,
      },
      {
        id: "waffle-biscoff-bliss",
        name: "Biscoff Bliss",
        note: "Golden waffle layered with Biscoff spread and biscuit crumb.",
        price: 169,
        mini: 99,
        original: 189,
        tone: "caramel" as const,
      },
    ],
  },
  comingSoon: "Photo coming soon",
};

export const visit = {
  kicker: "Visit us",
  heading: [
    { text: "Find the cart", accent: false },
    { text: "in Aundh", accent: true },
  ],
  /* There IS seating — this line used to say "not a dine-in café", which was
     wrong and was turning away the customer who wanted somewhere to sit. */
  body: "A premium dessert cart with seating — sit and enjoy your bowl, or take it away. Walk-in friendly, no reservation needed.",
  details: [
    {
      title: "Where",
      lines: [
        "Near Nexus Westend Mall, Aundh",
        "Pune",
        "For exact spot click on GET DIRECTION below",
      ],
    },
    {
      title: "When",
      lines: [
        "Open from 7 PM to 11 PM",
        "Tuesday to Sunday · Closed Mondays",
        "Fresh batches, limited quantity",
      ],
    },
  ],
  /** describes the actual photograph, for screen readers and for search */
  cartAlt:
    "The Paris Bites dessert cart in Aundh, Pune — a white cart with a pink and white striped awning and a gold Paris Bites sign, lit up in the evening.",
  cartCaption: "Look for the pink striped awning",
  /** names the landmarks drawn on the artwork, for screen readers and search */
  mapAlt:
    "Illustrated map of Aundh, Pune showing the Paris Bites dessert cart on Nagras Road, near Nexus Westend Mall, The White House, D-Mart Aundh, New DP Road and the Mula River.",
  /* Deliberately not "Get Directions": the map card opens the place page to
     look around, the primary button starts navigation. Two words apart so
     nobody wonders why there are two. */
  mapCta: "View on Google Maps",
  landmarkNote: "Just minutes from Nexus Westend Mall and The White House.",
  /** the one line someone reads out to a driver */
  address: "Near Nexus Westend Mall, Aundh, Pune",
  hoursTitle: "Open from 7 PM to 11 PM",
  hoursLines: ["Tuesday to Sunday · Closed Mondays", "Fresh batches, limited quantity"],
  /* closes the section — the invitation, not another set of facts */
  ctaBody:
    "Just minutes from Nexus Westend Mall, with something delicious waiting for you.",
  instagramHandle: "@parisbitesofficial",
  ctaHeading: [
    { text: "Come find us.", accent: false },
    { text: "Something sweet is waiting.", accent: true },
  ],
  /** three reasons to make the trip, each already true elsewhere on the page */
  highlights: [
    { icon: "route" as const, title: "Easy to reach", body: "Near Nexus Westend Mall & The White House" },
    /* Replaces "Open daily", which repeated the hours card sitting directly
       above it. Three is the row's limit — a fourth crowds a 360px screen. */
    { icon: "clock" as const, title: "Dine-in & takeaway", body: "Sit and enjoy, or take it with you" },
    { icon: "heart" as const, title: "Freshly made", body: "Small batches, big happiness" },
  ],
  /* CTA order is the hierarchy: directions is the job of this section,
     WhatsApp is how people actually order, Instagram is a nice-to-have. */
  mapsCta: "Get Directions",
  whatsappCta: "WhatsApp Us",
  instagramCta: "Follow Us on Instagram",
};

export const cart = {
  title: "Your order",
  empty: "Your cart is empty.",
  emptyHint: "Add a bowl to get started.",
  nameLabel: "Your name",
  namePlaceholder: "Name for the order",
  submit: "Order on WhatsApp",
  note: "We'll confirm within minutes. No login, no payment upfront.",
  savings: "Combo saving",
  /* Used where the line already says "Combo applied", so the longer label
     would read "Combo applied · … · Combo saving ₹29". */
  savingsShort: "you save",
  total: "Total",
  /* Shown when the phone has no connection at all. It says the cart is safe
     because that is the customer's actual worry, and it does not offer to
     send the order later: an order we have not received is not an order, and
     a customer who believes otherwise turns up expecting dessert. */
  offlineTitle: "You're offline",
  offlineBody: "Your cart is saved. Try again once you have signal.",
};

/* ── Installing the app ────────────────────────────────────
   Offered once, on the order-sent screen — the moment a customer has just
   committed. Nowhere else: an install banner on a menu is the thing people dismiss without reading.
   ───────────────────────────────────────────────────────── */
export const install = {
  title: "Keep Paris Bites on your home screen",
  body: "One tap to reorder your favourites, any time.",
  action: "Add to home screen",
  dismiss: "Not now",
  /* iOS has no install prompt a site may trigger, so Safari gets told how
     to do it by hand rather than shown a button that cannot work. */
  iosBody: "Tap the Share button, then “Add to Home Screen”.",
};

export const footer = {
  compliance: "FSSAI compliant · Hygienically prepared · Made fresh daily",
  columns: [
    { title: "Explore", links: [{ label: "Why us", href: "#why" }, { label: "Menu", href: "#menu" }, { label: "Waffles", href: "#waffles" }, { label: "Visit", href: "#visit" }] },
  ],
  credit: "Crafted with care in Pune",
};
