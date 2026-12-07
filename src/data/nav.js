// Single source of truth for site navigation. Both Header (mega-menu) and Footer
// read from here so the two never drift. Link builders derive from agents/services data.
import { AGENTS } from "@/data/agents";
import { SERVICES } from "@/data/services";
import { ADS_NAV } from "@/data/cro";
import { ONSITE_NAV } from "@/data/onsite";
import { EXPERIMENTS_NAV } from "@/data/experiments";
import { GROWTH_PRODUCTS } from "@/data/growth";
import { CASE_STUDIES_PATH } from "@/data/caseStudies";

export const agentHref = (slug) => `/agents/${slug}`;
export const serviceHref = (slug) => `/services/${slug}`;

// Product mega-menu: Strategy (lead) is featured, the rest are the specialist grid.
export const FEATURED_AGENT = AGENTS.find((a) => a.lead) || AGENTS[0] || null;
export const SPECIALIST_AGENTS = AGENTS.filter((a) => !a.lead);

// Resources dropdown.
export const RESOURCES = [
  { label: "Blog", href: "/blog", desc: "Playbooks on AI visibility and AI search." },
  { label: "FAQ", href: "/pricing#faq", desc: "Answers to the questions we hear most." },
];

// Promo cards shown on the right of each mega-menu.
export const PROMO = {
  product: {
    eyebrow: "The team",
    title: "Five agents, one brand brain",
    blurb:
      "A Strategy orchestrator directs four specialists — with a human strategist on the final call.",
    href: "/#system",
    cta: "Meet the agents",
  },
  services: {
    eyebrow: "Full stack",
    title: "AEO · GEO · SEO, run end to end",
    blurb:
      "From answer-engine content to Reddit and technical foundations — one team, one system.",
    href: serviceHref(SERVICES[0]?.slug ?? ""),
    cta: "Explore services",
  },
};

// Products in the header menu, mobile drawer and footer. `key` names icons and events.
export const PRODUCT_LINKS = [
  { ...ONSITE_NAV, key: "onsite_discovery" },
  { ...ADS_NAV, key: "ad_to_landing" },
  { ...EXPERIMENTS_NAV, key: "experiments" },
  ...GROWTH_PRODUCTS.map((p) => ({ key: p.key, name: p.data.name, short: p.data.short, href: p.path })),
];

// Footer columns.
export const FOOTER_COLS = [
  {
    heading: "Product",
    links: [
      ...AGENTS.map((a) => ({ label: a.name, href: agentHref(a.slug) })),
      ...PRODUCT_LINKS.map((p) => ({ label: p.name, href: p.href })),
    ],
  },
  {
    heading: "Services",
    links: SERVICES.map((s) => ({ label: s.name, href: serviceHref(s.slug) })),
  },
  {
    heading: "Resources",
    links: RESOURCES.map((r) => ({ label: r.label, href: r.href })),
  },
  {
    heading: "Company",
    links: [
      { label: "Contact", href: "/contact-us" },
      { label: "Pricing", href: "/pricing" },
      { label: "Case studies", href: CASE_STUDIES_PATH },
    ],
  },
].filter((col) => col.links.length > 0);
