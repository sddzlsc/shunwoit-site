export const site = {
  name: "Shunwo",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://shunwoit.com").replace(/\/$/, ""),
  tagline: "WeChat Mini Programs and China-market software for global brands.",
  description:
    "Shunwo designs and builds WeChat Mini Programs, WeChat AI agents and China-ready web and app backends for teams in the US, Canada, UK/EU and Australia. Focused builds from US$3,900.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sddzlsc@gmail.com",
  phoneDisplay: "+86 183 1585 2058",
  phoneHref: "tel:+8618315852058",
  markets: ["United States", "Canada", "United Kingdom & EU", "Australia"],
  updated: "2026-12-25",
} as const;

export const whatsappBase = "https://wa.me/8618315852058?s=p";

export function whatsappHref(
  text = "Hi Shunwo, I would like to talk about a WeChat Mini Program or China launch.",
) {
  return `${whatsappBase}&text=${encodeURIComponent(text)}`;
}

export function mailto(subject = "WeChat Mini Program or China launch", body = "") {
  const query = new URLSearchParams({ subject });
  if (body) query.set("body", body);
  return `mailto:${site.email}?${query.toString()}`;
}

export const offers = {
  wechat: { name: "WeChat Mini Program", from: 3900 },
  wechatAi: { name: "WeChat AI agent", from: 4900 },
  chinaSoftware: { name: "China-market software", from: 4900 },
  care: { name: "Care & evolution", from: 300, unit: "month" },
} as const;

export type Service = {
  slug: string;
  number: string;
  name: string;
  short: string;
  cardBlurb: string;
  cardPoints: string[];
  pricing: string;
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "wechat-mini-program-development",
    number: "01",
    name: "WeChat Mini Program development",
    short: "WeChat",
    cardBlurb:
      "Native-feeling Mini Programs for retail, membership, bookings and field operations in mainland China — built for teams outside China.",
    cardPoints: [
      "Retail, booking and membership flows",
      "WeChat login and WeChat Pay",
      "Launch, review and filing coordination",
    ],
    pricing: "Focused builds from US$3,900",
    keywords: [
      "wechat mini program development company",
      "wechat mini program development agency",
      "hire wechat mini program developer",
      "wechat mini program development cost",
    ],
  },
  {
    slug: "wechat-ai-agents",
    number: "02",
    name: "WeChat AI agents",
    short: "WeChat AI",
    cardBlurb:
      "AI assistants inside your Mini Program or WeChat service flow: answer questions, qualify leads, help people book and hand off to a person when it matters.",
    cardPoints: [
      "Knowledge-grounded replies",
      "Booking, lead capture and human handoff",
      "Evaluation, logs and guardrails",
    ],
    pricing: "Focused builds from US$4,900",
    keywords: [
      "wechat chatbot development",
      "wechat ai agent",
      "wechat customer service automation",
      "ai assistant for wechat mini program",
    ],
  },
  {
    slug: "china-market-software",
    number: "03",
    name: "China-market software",
    short: "China software",
    cardBlurb:
      "Websites, H5 and app backends that work for China: WeChat login, payments, local hosting and the integrations your team needs.",
    cardPoints: [
      "H5, web portals and app backends",
      "WeChat login and payments",
      "Local hosting and data mapping",
    ],
    pricing: "Focused builds from US$4,900",
    keywords: [
      "china market software development",
      "wechat integration for existing app",
      "china ready website development",
      "wechat login integration",
    ],
  },
];

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "Do we need a Chinese company to launch a WeChat Mini Program?",
    a: "It depends on your entity, category and which capabilities you need. Many brands launch with a mainland China entity; WeChat also supports overseas entities in some cases, but available features and payment options can differ. We help you understand the technical implications during discovery. Entity, tax and licensing questions should go to a qualified adviser in China.",
  },
  {
    q: "How much does a WeChat Mini Program cost?",
    a: "A focused build with Shunwo starts at US$3,900. A small booking or membership Mini Program is very different from a storefront with payments, inventory and staff workflows. After a short scoping call you get a written scope and fixed quote. WeChat certification and third-party service fees are separate.",
  },
  {
    q: "How long does it take to build one?",
    a: "Most focused builds take around four to eight weeks after scope is agreed. Account registration, verification, mainland China filing (ICP备案), and WeChat review can add calendar time and depend on your documents and category. We plan those in parallel with design and engineering so they are not surprises.",
  },
  {
    q: "Do you handle WeChat Pay?",
    a: "We implement WeChat Pay in the product: payment flows, callbacks, order status and reconciliation support. The merchant account and settlement account must be in your (or your China entity’s) name. We coordinate with your finance team and WeChat’s onboarding process.",
  },
  {
    q: "Can you build an AI agent inside WeChat?",
    a: "Yes. We build assistants that answer from approved knowledge, qualify leads, help users book or apply, and hand off to a human when confidence is low. We use evaluation sets, logging and guardrails. All of this is subject to WeChat platform policies and what your account type permits.",
  },
  {
    q: "Can you use our existing Shopify, CRM or backend?",
    a: "Often, yes, if the APIs are reachable from the Mini Program’s backend and comply with the data rules that apply to you. We commonly build a thin backend between WeChat and your existing systems. Network reachability and cross-border data flows are checked in the first week.",
  },
  {
    q: "Do you work with teams in the US, Canada, UK, EU and Australia?",
    a: "Yes. We work from UTC+8 and keep overlapping hours for calls and demos. We deliver in English and keep scope and decisions in writing. If you need general website or app development outside China, our sister studio Wiwana (wiwana.com) handles that; for AI agents and forward-deployed engineering, see GreenFDE (greenfde.com).",
  },
  {
    q: "Do you provide legal, tax or data-compliance advice?",
    a: "No. We are engineers. We can explain how the technical requirements affect the product and share a practical checklist. Filing, entity, tax, licences and data-compliance questions should be confirmed with a qualified adviser in China.",
  },
];

export const navLinks = [
  { href: "/services/wechat-mini-program-development/", label: "WeChat" },
  { href: "/services/wechat-ai-agents/", label: "WeChat AI" },
  { href: "/services/china-market-software/", label: "China software" },
  { href: "/pricing/", label: "Pricing" },
];
