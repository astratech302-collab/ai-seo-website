// Experimentation product page (/products/experiments). Edit copy here, not in components.
// Same shape as ADS_PRODUCT so DetailPage + AgentFeatureShowcase render it.
import { TAGLINE } from "@/config/site";

export const EXPERIMENTS_PATH = "/products/experiments";

// Product-menu entry (read by Header, Footer, sitemap via data/nav.js).
export const EXPERIMENTS_NAV = {
  name: "Experimentation",
  short: "Change your store with a prompt and A/B test it, no developer needed",
  href: EXPERIMENTS_PATH,
};

// Homepage section heading.
export const EXPERIMENTS_SECTION = {
  headline: "Write a prompt. Test it on real shoppers.",
};

export const EXPERIMENTS_PRODUCT = {
  slug: "experiments",
  name: "Experimentation",
  tagline: TAGLINE,
  short: "Change your store with a simple prompt, then A/B test it",
  desc: "Describe the change you want in plain words. Geobuild creates the new version, tests it against your current page and shows you which one wins. No developer needed.",
  metaTitle: "A/B Testing for Shopify Without a Developer | Geobuild",
  metaDescription:
    "Change your Shopify store with a simple prompt and A/B test it against your current page. See which version wins and keep it, with no developer needed.",
  features: [
    {
      title: "Pick the page you want to improve",
      desc: "Product, collection, home or landing page.",
      body: "Add Geobuild to your store once. Then choose the page you want to test: a product page, a collection, your home page or a landing page.",
      why: ["Start where shoppers drop off", "No theme files to open"],
    },
    {
      title: "Describe the change in a prompt",
      desc: "Say what you want in plain words.",
      body: "Type what you want to try, like a new headline, a different button or reviews higher up. Geobuild creates the new version of your page from that prompt.",
      why: ["No code and no design tool", "An idea becomes a version without a developer's queue"],
      cta: "See it on your store",
    },
    {
      title: "Launch the A/B test",
      desc: "Your current page against the new version.",
      body: "Launch the test and Geobuild splits your traffic between the original page and the new version, so both are judged on real shoppers over the same period.",
      why: ["Your current page stays in the test as the baseline", "Decisions come from shoppers, not opinions"],
    },
    {
      title: "Keep the winner",
      desc: "See which version sells more.",
      body: "See which version won on conversion and keep it for everyone. If the new version loses, you stay with your current page.",
      why: ["A change stays only when the numbers back it", "Then write the next prompt"],
      cta: "Run your first test",
    },
  ],
  why: "Good ideas lose their value while they wait for a developer. When a change is one prompt away, you can test more of them and keep what sells.",
};

export const EXPERIMENTS_FAQS = [
  {
    q: "Do I need a developer to run an A/B test?",
    a: "No. You describe the change in a prompt, launch the test and keep the winner yourself.",
  },
  {
    q: "How do I make a change to my store?",
    a: "You write what you want in plain words, such as a new headline or a different button, and Geobuild creates the new version of the page.",
  },
  {
    q: "Which pages can I test?",
    a: "Product pages, collection pages, your home page and landing pages.",
  },
  {
    q: "How do I know which version won?",
    a: "Geobuild splits traffic between your original page and the new version and shows which one converts better.",
  },
];
