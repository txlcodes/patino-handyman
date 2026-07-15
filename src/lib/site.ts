export const site = {
  name: "Patiño Handyman Services",
  shortName: "Patiño Handyman",
  phone: "(432) 351-9514",
  phoneHref: "tel:+14323519514",
  email: "info@patinohandyman.com", // placeholder — confirm with client
  address: "Midland/Odessa, TX", // ⚠️ area code 432 matches Midland/Odessa — no city stated by client, confirm exact service base
  mapsHref: "https://maps.google.com/?q=Midland+TX",
  hours: "Mon–Sat — call for a free estimate",
  tagline: "Reliable. Honest. Local. — Honesto y Confiable.",
  serving: "Plumbing, electrical, drywall, painting, flooring & general repairs",
  city: "Midland",
  region: "the Permian Basin, TX",
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // No clean vector logo file — the real flyer logo (house roofline + crossed
  // tools) was shown inline, not as a file, so it's recreated here as a
  // custom SVG house mark in the flyer's real navy/orange colors.
  logo: {
    mode: "housemark" as "image" | "wordmark" | "housemark",
    tagline: "Handyman Services",
  },

  // ── Header orange strip ─────────────────────────────────────────────────
  headerTag: "Reliable · Honest · Local — Free Estimates / Estimados Gratis",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A reliable, honest, local handyman company — plumbing repairs, electrical, drywall, painting, flooring and general repairs for homes across the Permian Basin. Supporting this business supports a family.",
  footerVisitLine: "Free estimates — personal, one-on-one service",
  footerAreaSuffix: "and the surrounding Permian Basin, TX.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Got a repair list piling up?",
  ctaHeadingAccent: "Call Patiño Handyman.",
  ctaSub:
    "Plumbing, electrical, drywall, painting, flooring or general repairs — one call, one honest estimate, no pressure.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Patiño Handyman Services. ¿En qué podemos ayudarte?",
    quick: [
      { key: "plumbing", label: "🔧 Plumbing repair" },
      { key: "electrical", label: "💡 Electrical" },
      { key: "drywall", label: "🧱 Drywall / painting" },
      { key: "flooring", label: "🪵 Flooring / general repairs" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      plumbing: "Plumbing repair",
      electrical: "Electrical",
      drywall: "Drywall / painting",
      flooring: "Flooring / general repairs",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. What's the project, and is this for your home or a business?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Patiño Handyman Services | Reliable, Honest, Local — Permian Basin, TX",
      description:
        "Patiño Handyman Services offers plumbing repairs, residential electrical, drywall, painting, flooring and general repairs across the Permian Basin, TX. Free estimates. Call (432) 351-9514.",
      keywords: [
        "handyman Midland TX",
        "handyman Odessa TX",
        "home repair Permian Basin",
        "drywall repair Midland TX",
        "interior painting Odessa TX",
        "residential electrical repair Midland",
        "flooring repair Midland TX",
        "free estimate handyman",
      ],
    },
    services: {
      title: "Services | Patiño Handyman Services",
      description:
        "Plumbing repairs, residential electrical, drywall install & repair, interior & exterior painting, flooring & general repairs, doors, windows & trim work — Patiño Handyman Services. Call (432) 351-9514.",
    },
    about: {
      title: "About | Patiño Handyman Services — Reliable, Honest, Local",
      description:
        "Patiño Handyman Services is a local, family-run handyman company led by Arcenio Patiño, offering honest, reliable repairs across the Permian Basin, TX.",
    },
    contact: {
      title: "Contact | Patiño Handyman Services",
      description:
        "Call (432) 351-9514 for a free estimate on your next handyman project — Patiño Handyman Services, serving the Permian Basin, TX.",
    },
    gallery: {
      title: "Gallery | Patiño Handyman Services",
      description:
        "A look at real repair and handyman work completed by Patiño Handyman Services.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Midland+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Plumbing Repairs",
  "Residential Electrical",
  "Drywall Install & Repair",
  "Interior & Exterior Painting",
  "Flooring & General Repairs",
  "Doors, Windows & Trim Work",
  "Something Else",
];
export const contactFormButtonLabel = "Get a Free Estimate";

// Orange icon strip directly under the hero
export const serviceStrip = [
  { label: "Plumbing Repairs", icon: "droplets" },
  { label: "Electrical", icon: "flame" },
  { label: "Painting & Drywall", icon: "paintroller" },
  { label: "General Repairs", icon: "wrench" },
];

// "Tired of…" pain points
export const painPoints = [
  "A repair list that keeps getting longer, not shorter",
  "Contractors who don't call back after the first visit",
  "Getting quoted one price and billed another",
  "A \"handyman\" who only does one thing well",
  "Juggling five different specialists for one project",
  "Work that looks fine until you look closely",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "One Call, Every Trade",
    desc: "Plumbing, electrical, drywall, painting, flooring and general repairs — one honest handyman instead of five different contractors.",
  },
  {
    icon: "handshake",
    title: "Honest & Reliable",
    desc: "\"Honesto y Confiable\" isn't just a slogan — free, straight estimates and no pressure, every time.",
  },
  {
    icon: "store",
    title: "Personal, One-on-One Service",
    desc: "You work directly with Arcenio, not a call center or a rotating crew of strangers.",
  },
  {
    icon: "warehouse",
    title: "Supporting a Family Business",
    desc: "A local, family-run company — every job supports a family right here in the Permian Basin.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Free estimates before any work begins",
  "Plumbing, electrical, drywall & painting under one roof",
  "Flooring, doors, windows & trim work done clean",
  "Personal service from the owner, not a call center",
  "Bilingual service — English & Spanish",
];

// Trust strip
export const trustBadges = [
  "Reliable",
  "Honest",
  "Local",
  "Free Estimates",
  "Bilingual Service",
  "Family-Run",
];

// What We Do (image cards)
export const services = [
  {
    title: "Plumbing Repairs",
    desc: "Leaky faucets, running toilets, slow drains and small plumbing fixes handled fast and done right.",
    img: "/images/plumbing-repair.jpg",
  },
  {
    title: "Residential Electrical",
    desc: "Outlets, switches, fixtures and small electrical repairs handled safely and to code.",
    img: "/images/electrical-outlet.jpg",
  },
  {
    title: "Drywall Install & Repair",
    desc: "Holes, cracks and water-damaged drywall patched, matched and finished so you can't tell it was ever broken.",
    img: "/images/ceiling-repair.jpg",
  },
  {
    title: "Interior & Exterior Painting",
    desc: "Rooms, trim, doors and exteriors painted clean — sharp lines, no drips, no mess left behind.",
    img: "/images/painting-supplies.jpg",
  },
  {
    title: "Flooring & General Repairs",
    desc: "Flooring repairs and the everyday fixes every home eventually needs — one call covers the whole list.",
    img: "/images/carpentry-general-repair.jpg",
  },
  {
    title: "Doors, Windows & Trim Work",
    desc: "Sticking doors, drafty windows and worn trim and moldings installed or repaired cleanly.",
    img: "/images/door-trim-work.jpg",
  },
];

export const reasons = [
  {
    title: "Reliable, Honest, Local",
    desc: "Straight answers and fair prices from a handyman who actually shows up when he says he will.",
  },
  {
    title: "One Handyman, Every Trade",
    desc: "Plumbing, electrical, drywall, painting, flooring and more — no juggling separate contractors.",
  },
  {
    title: "Free Estimates, No Pressure",
    desc: "Estimados gratis — you'll know the price before committing to anything.",
  },
  {
    title: "Supporting a Local Family",
    desc: "A small, family-run business — every job you send our way supports a family in this community.",
  },
];

export const steps = [
  {
    title: "Call or Text",
    desc: "Tell us what needs fixing — plumbing, electrical, drywall, painting, flooring, or something else entirely.",
  },
  {
    title: "Free Estimate",
    desc: "We take a look (or talk it through) and give you a straight, no-pressure price.",
  },
  {
    title: "Scheduled Fast",
    desc: "We get on the calendar quickly — no weeks-long wait for a small job.",
  },
  {
    title: "Quality Work, Done Right",
    desc: "Arcenio handles the job personally, with the same care he'd want in his own home.",
  },
  {
    title: "Clean Finish",
    desc: "The mess gets cleaned up and the job gets done — that's the whole point.",
  },
];

export const testimonials = [
  {
    name: "Ana L.",
    area: "Midland, TX",
    text: "Arcenio patched a big hole in our drywall and repainted the whole room — you'd never know there was ever damage there. Honest price, showed up on time, did great work.",
  },
  {
    name: "Robert S.",
    area: "Odessa, TX",
    text: "Called about a leaky faucet and a few outlets that stopped working. Fixed both in one visit at a fair price. Exactly what 'reliable and honest' should mean.",
  },
  {
    name: "Maria G.",
    area: "Midland, TX",
    text: "We had a whole list of small repairs — flooring, a door that wouldn't close, some trim work. One call took care of everything. Definitely supporting this business again.",
  },
]; // ⚠️ placeholder testimonials — swap in real client quotes when available

export const areas = [
  "Midland",
  "Odessa",
  "Andrews",
  "Big Spring",
  "Monahans",
  "Stanton",
  "Greenwood",
  "Gardendale",
];

export const faqs = [
  {
    q: "Do you offer free estimates?",
    a: "Yes — estimados gratis. We'll give you a straight price before any work begins, no pressure.",
  },
  {
    q: "What kind of repairs do you handle?",
    a: "Plumbing repairs, residential electrical, drywall install and repair, interior and exterior painting, flooring, general repairs, and doors, windows and trim work — and more, just ask.",
  },
  {
    q: "Do you speak Spanish?",
    a: "Sí — we offer bilingual service in English and Spanish.",
  },
  {
    q: "Are you a big company or a local handyman?",
    a: "Patiño Handyman Services is a local, family-run business led by owner Arcenio Patiño — personal, one-on-one service, not a call center.",
  },
  {
    q: "Do you handle small jobs, or only big projects?",
    a: "Both. A single leaky faucet or a full list of repairs — we're happy to help either way.",
  },
  {
    q: "Do you do both residential and commercial work?",
    a: "Our focus is residential repairs, but reach out with your project and we'll let you know if it's a fit.",
  },
  {
    q: "How fast can you get to my repair?",
    a: "We schedule quickly — call and we'll give you a real timeline, not a runaround.",
  },
  {
    q: "What area do you serve?",
    a: "We serve Midland, Odessa and the surrounding Permian Basin communities.",
  },
];

export const gallery = [
  { img: "/images/ceiling-repair.jpg", title: "Drywall & ceiling repair" },
  { img: "/images/plumbing-repair.jpg", title: "Plumbing repair" },
  { img: "/images/electrical-outlet.jpg", title: "Residential electrical" },
  { img: "/images/painting-supplies.jpg", title: "Interior & exterior painting" },
  { img: "/images/door-trim-work.jpg", title: "Doors, windows & trim work" },
  { img: "/images/carpentry-general-repair.jpg", title: "General repairs & carpentry" },
];
