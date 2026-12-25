export interface OrdexeFeature {
  title: string;
  description: string;
}

export interface OrdexeStep {
  number: string;
  title: string;
  description: string;
}

export interface OrdexeTestimonial {
  quote: string;
  name: string;
  role: string;
}

export interface OrdexeFaqItem {
  question: string;
  answer: string;
}

export const ORDEXE_BRAND = {
  name: "Ordexe",
  heroLine1: "Launch a beautiful,",
  heroLine2: "mobile-friendly online store",
  heroItalic: "in minutes.",
  heroSubheading:
    "Ordexe lets you manage your product catalog and receive customer orders directly in WhatsApp — with zero commissions or transaction fees.",
  heroPrimaryCta: "Start Free",
  heroSecondaryCta: "See How It Works",
  heroNote: "Free forever · No commission on sales",
  splitLeft: "Your store",
  splitRight: "goes live today",
  featuresHeading: "Everything you need to sell online",
  featuresLead:
    "Simple tools built for F-commerce sellers, working quietly behind every order.",
  stepsHeading: "Start selling in three simple steps",
  closeHeading: "Ready to launch your store?",
  closeLead:
    "Create your storefront in minutes and start receiving orders on WhatsApp today.",
  closeCta: "Start for Free",
  copyright: "© 2026 Ordexe. All rights reserved.",
} as const;

export const ORDEXE_NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const ORDEXE_PROOF_STATS = [
  { value: "0%", label: "Sales commission", star: false },
  { value: "30s", label: "To create a store", star: false },
  { value: "24/7", label: "WhatsApp ordering", star: false },
  { value: "100%", label: "Cash on delivery", star: false },
] as const;

export const ORDEXE_FEATURES: readonly OrdexeFeature[] = [
  {
    title: "WhatsApp Orders",
    description:
      "Every order arrives neatly formatted in your WhatsApp inbox and saved in your dashboard.",
  },
  {
    title: "Delivery Zones",
    description:
      "Set custom delivery fees for Inside Dhaka, Outside Dhaka, or pickup in seconds.",
  },
  {
    title: "Sales Insights",
    description:
      "Track orders, repeat buyers, and weekly revenue clearly from one clean dashboard.",
  },
  {
    title: "Promo & Coupons",
    description:
      "Launch percentage or fixed coupon codes and automatic free-delivery offers anytime.",
  },
  {
    title: "Live Alerts",
    description:
      "Get instant order updates across your phone and watch the moment customers check out.",
  },
  {
    title: "Zero Commission",
    description:
      "Keep every taka you earn. Your customer list and order history stay completely yours.",
  },
];

export const ORDEXE_STEPS: readonly OrdexeStep[] = [
  {
    number: "1",
    title: "Create your store",
    description:
      "Pick a name, upload your logo, and get a shareable yourstore.ordexe.app link.",
  },
  {
    number: "2",
    title: "Add your products",
    description:
      "Add photos, prices, variants, and stock — or import your catalog in bulk via CSV.",
  },
  {
    number: "3",
    title: "Take orders on WhatsApp",
    description:
      "Customers check out in seconds and orders land ready to confirm in your inbox.",
  },
];

export const ORDEXE_FEATURED_TESTIMONIAL: OrdexeTestimonial = {
  quote:
    "\u201CI moved my Facebook page to Ordexe in ten minutes. Every order now arrives clean in WhatsApp.\u201D",
  name: "Tanvir Ahmed",
  role: "Menswear Seller, Dhaka",
};

export const ORDEXE_PAIR_TESTIMONIALS: readonly OrdexeTestimonial[] = [
  {
    quote:
      "\u201CNo more scrolling through Messenger to find sizes and addresses. Everything is saved in one dashboard.\u201D",
    name: "Nusrat Jahan",
    role: "Skincare Boutique",
  },
  {
    quote:
      "\u201CThe free plan got us started with zero risk. Now we run custom domains and coupon offers every week.\u201D",
    name: "Farhan Karim",
    role: "Home Decor Shop",
  },
];

export const ORDEXE_FREE_PLAN = {
  name: "Basic",
  price: "৳0",
  period: "/month",
  description: "Start selling for free, no card required",
  features: [
    "Unlimited products",
    "1 image per product",
    "CSV import",
    "30 orders per month",
    "1 staff account",
  ],
  cta: "Start for free",
  href: "/signin",
} as const;

export const ORDEXE_PRO_PLAN = {
  name: "Pro",
  badge: "Most Popular",
  price: "৳416",
  period: "/month",
  description: "Billed yearly at ৳4,990 (or ৳500/month)",
  features: [
    "Unlimited images per product",
    "Unlimited orders per month",
    "Custom domain support",
    "Remove SEO branding",
    "Multiple stores",
  ],
  cta: "Get started with Pro",
  href: "/signin",
} as const;

export const ORDEXE_FAQ_ITEMS: readonly OrdexeFaqItem[] = [
  {
    question: "Is Ordexe free?",
    answer:
      "Yes. The Basic plan is free forever and needs no card. Paid plans raise the limits on orders and product images, and add features like connecting your own domain.",
  },
  {
    question: "How do my customers place an order?",
    answer:
      "They open your store link, add products to their bag, and check out with their name and phone number. No app or account is needed. The order is saved in your dashboard and sent to your WhatsApp.",
  },
  {
    question: "Do my customers need WhatsApp?",
    answer:
      "It helps, but it isn’t required. Every order is saved in your dashboard the moment the customer checks out. Customers with WhatsApp tap once to send you the order details.",
  },
  {
    question: "Do you take a commission on my sales?",
    answer:
      "No. Ordexe charges zero commission or transaction fees. Your customers pay you cash on delivery.",
  },
  {
    question: "Can I use my own domain?",
    answer:
      "Every store gets a free address at yourstore.ordexe.app. On the Pro plan you can also connect a custom domain you own, such as www.yourshop.com.",
  },
];
