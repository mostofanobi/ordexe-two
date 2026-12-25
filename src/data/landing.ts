import { BACKDROP_PALETTES, SITE_ASSETS, STONE_ASSETS } from "@/data/backdrops";
import type {
  CtaContent,
  DockContent,
  FaqContent,
  FeaturesContent,
  FooterContent,
  HeroContent,
  NotFoundContent,
  PricingContent,
  SignInContent,
  StepsContent,
} from "@/types/landing";

export const SITE_BRAND = {
  name: "Ordexe",
  homeHref: "/",
} as const;

export const HERO_CONTENT: HeroContent = {
  heading: "Launch a Beautiful, Mobile-friendly Online Store in Minutes.",
  subheading:
    "Easily manage your entire product catalog and receive customer orders directly in your WhatsApp inbox - without paying any commissions or transaction fees.",
  previewImageSrc: SITE_ASSETS.storeBuilderPreview,
  mobileVideoSrc: SITE_ASSETS.heroMobileVideo,
  leftStoneUrl: STONE_ASSETS.cliffLeft,
  rightStoneUrl: STONE_ASSETS.cliffRight,
  backdrop: BACKDROP_PALETTES.coralSky,
};

export const FEATURES_CONTENT: FeaturesContent = {
  headingLine1: "Everything you need",
  headingLine2: "to sell online",
  tabDurationMs: 7500,
  tabs: [
    {
      id: "whatsapp",
      label: "WhatsApp Orders",
      headline: "Receive every order ready to confirm.",
      backdrop: {
        palette: BACKDROP_PALETTES.coralSky,
        stoneUrl: STONE_ASSETS.dome,
      },
      cta: { label: "Start for free", href: "/signin" },
      points: [
        {
          icon: "inbox",
          title: "Formatted on arrival",
          description:
            "Items, quantities, total and customer details arrive neatly in your WhatsApp.",
        },
        {
          icon: "check",
          title: "Saved in your dashboard",
          description:
            "Every order is logged automatically so nothing gets buried in chat.",
        },
        {
          icon: "users",
          title: "Built for repeat buyers",
          description:
            "See customer history and total spend, and follow up in one tap.",
        },
      ],
    },
    {
      id: "catalog",
      label: "Catalog",
      headline: "Keep products, variants and stock tidy.",
      backdrop: {
        palette: BACKDROP_PALETTES.oceanSand,
        stoneUrl: STONE_ASSETS.monolith,
      },
      cta: { label: "Start for free", href: "/signin" },
      points: [
        {
          icon: "layers",
          title: "Photos, variants & stock",
          description:
            "Add product images, sizes, colors, prices and live inventory counts.",
        },
        {
          icon: "grid",
          title: "Organized into categories",
          description:
            "Group items into clean collections shoppers can browse quickly on mobile.",
        },
        {
          icon: "file",
          title: "CSV import & export",
          description:
            "Upload your catalog in bulk or export updates cleanly anytime.",
        },
      ],
    },
    {
      id: "discounts",
      label: "Discounts",
      headline: "Run offers and delivery fees your way.",
      backdrop: {
        palette: BACKDROP_PALETTES.duskSlate,
        stoneUrl: STONE_ASSETS.cliffRight,
        stonePosition: "34% bottom",
        stoneSize: "auto 132%",
      },
      cta: { label: "Start for free", href: "/signin" },
      points: [
        {
          icon: "tag",
          title: "Custom coupon codes",
          description:
            "Launch promo codes with percentage or fixed discounts and min-order rules.",
        },
        {
          icon: "sparkles",
          title: "Automatic cart offers",
          description:
            "Reward larger orders automatically with free delivery or value tiers.",
        },
        {
          icon: "truck",
          title: "Zone delivery fees",
          description:
            "Configure Inside Dhaka, Outside Dhaka, or store pickup options.",
        },
      ],
    },
    {
      id: "domain",
      label: "Storefront",
      headline: "Your brand, your link, your domain.",
      backdrop: {
        palette: BACKDROP_PALETTES.sageGold,
        stoneUrl: STONE_ASSETS.peak,
      },
      cta: { label: "Start for free", href: "/signin" },
      points: [
        {
          icon: "link",
          title: "Free yourstore.ordexe.app",
          description:
            "Launch immediately with a fast, shareable store link on the free plan.",
        },
        {
          icon: "layout",
          title: "Banner, sections & menu",
          description:
            "Customize your storefront layout, colors and navigation on any plan.",
        },
        {
          icon: "globe",
          title: "Connect a custom domain",
          description:
            "Point www.yourshop.com straight to your Ordexe store on Pro.",
        },
      ],
    },
  ],
};

export const STEPS_CONTENT: StepsContent = {
  heading: "Get started in 4 simple steps",
  items: [
    {
      title: "Create your store",
      description:
        "Set up your online storefront in minutes — pick a name, upload a logo, choose your brand color, and get a shareable link.",
      backdrop: {
        palette: BACKDROP_PALETTES.coralSky,
        stoneUrl: STONE_ASSETS.dome,
        stonePosition: "center bottom",
      },
      image: {
        src: SITE_ASSETS.storeBuilderPreview,
        alt: "Create your store preview",
        width: 1860,
        height: 1424,
      },
    },
    {
      title: "Add products",
      description:
        "Add your products with photos, pricing, variants, and categories. Your catalog goes live instantly on your store link.",
      backdrop: {
        palette: BACKDROP_PALETTES.oceanSand,
        stoneUrl: STONE_ASSETS.monolith,
        stonePosition: "center",
      },
      image: {
        src: SITE_ASSETS.storeBuilderPreview,
        alt: "Add products preview",
        width: 1860,
        height: 1424,
      },
    },
    {
      title: "Get orders on WhatsApp",
      description:
        "Customers browse your store, add to cart, and place orders. The complete order lands directly in your WhatsApp inbox.",
      backdrop: {
        palette: BACKDROP_PALETTES.sageGold,
        stoneUrl: STONE_ASSETS.boulder,
        stonePosition: "center 55%",
        stoneSize: "auto 132%",
      },
      image: {
        src: SITE_ASSETS.storeBuilderPreview,
        alt: "Get orders on WhatsApp preview",
        width: 1860,
        height: 1424,
      },
    },
    {
      title: "Manage your customers",
      description:
        "Every customer who orders is saved with their order count and total spent. Message them on WhatsApp in one tap and grow repeat business.",
      backdrop: {
        palette: BACKDROP_PALETTES.duskSlate,
        stoneUrl: STONE_ASSETS.peak,
        stonePosition: "center 52%",
        stoneSize: "auto 132%",
      },
      image: {
        src: SITE_ASSETS.storeBuilderPreview,
        alt: "Manage your customers preview",
        width: 1860,
        height: 1424,
      },
    },
  ],
};

export const PRICING_CONTENT: PricingContent = {
  headingLine1: "Start Free",
  headingLine2: "Upgrade Anytime",
  currency: "৳",
  saveBadge: "Save 17%",
  defaultYearly: true,
  plans: [
    {
      name: "Basic",
      tagline: "Start selling for free.",
      price: { monthly: "0", yearly: "0" },
      note: {
        monthly: "Free forever, no card required",
        yearly: "Free forever, no card required",
      },
      includedTitle: "What's included:",
      features: [
        "Unlimited products",
        "1 image per product",
        "CSV import",
        "30 orders per month",
        "1 staff account",
      ],
      cta: "Start for free",
      href: "/signin",
    },
    {
      name: "Pro",
      tagline: "For shops that are growing.",
      price: { monthly: "500", yearly: "416" },
      note: { monthly: "Billed monthly", yearly: "Billed yearly at ৳4,990" },
      includedTitle: "Everything in Basic, plus:",
      features: [
        "Unlimited images per product",
        "Unlimited orders per month",
        "Remove SEO branding",
        "Multiple stores",
      ],
      cta: "Get started with Pro",
      href: "/signin",
      popular: true,
    },
  ],
  notice: {
    title: "No automatic renewals.",
    text: "We email an invoice before your plan ends.",
    cta: { label: "Refund policy", href: "/refund-policy" },
    backdrop: {
      palette: BACKDROP_PALETTES.oceanSand,
      stoneUrl: STONE_ASSETS.crest,
      stonePosition: "center 50%",
      stoneSize: "100% auto",
    },
  },
  footnote:
    "Monthly = 30 days, yearly = 365 days. A 2–3.3% processing charge is added on the payment page, depending on the method.",
};

export const FAQ_CONTENT: FaqContent = {
  headingLine1: "Frequently",
  headingLine2: "Asked Questions",
  subheading:
    "Everything you need to know about setting up and running your store.",
  items: [
    {
      question: "Is Ordexe free?",
      shortQuestion: "Is Ordexe free?",
      keywords: ["free", "cost", "price", "pricing", "plan", "basic", "pro"],
      answer:
        "Yes. The Basic plan is free forever and needs no card. Paid plans raise the limits on orders and product images, and add features such as connecting your own domain. See Pricing for details.",
    },
    {
      question: "How do my customers place an order?",
      shortQuestion: "How do customers order?",
      keywords: ["order", "checkout", "buy", "cart", "shop", "customer"],
      answer:
        "They open your store link, add products to their bag and check out with their name and phone number. No app or account is needed. The order is saved in your dashboard and sent to your WhatsApp.",
    },
    {
      question: "Do my customers need WhatsApp?",
      shortQuestion: "Need WhatsApp?",
      keywords: ["whatsapp", "inbox", "message"],
      answer:
        "It helps, but it isn't required. Every order is saved in your dashboard the moment the customer checks out. Customers with WhatsApp then tap once to send you the order details, and you can reply to confirm.",
    },
    {
      question: "Do you take a commission on my sales?",
      shortQuestion: "Any sales commission?",
      keywords: ["commission", "fee", "fees", "charge", "cut", "percent"],
      answer:
        "No. Ordexe charges no commission or transaction fees. Your customers pay you cash on delivery.",
    },
    {
      question: "Can I use my own domain?",
      shortQuestion: "Custom domain?",
      keywords: ["domain", "url", "link", "www", "custom"],
      answer:
        "Every store gets a free address at yourstore.ordexe.app. On the Pro plan you can also connect a domain you own, such as www.yourshop.com.",
    },
    {
      question: "What happens when I reach 30 orders on Basic?",
      shortQuestion: "30 orders limit?",
      keywords: ["30", "limit", "locked", "upgrade"],
      answer:
        "Your shoppers can still order: nothing is turned away. But the orders after the 30th, in each 30-day period (counted from the day your plan started), are locked: you see that they are there and their total, and they open when you upgrade to Pro.",
    },
    {
      question: "Can my staff help manage the store?",
      shortQuestion: "Staff accounts?",
      keywords: ["staff", "team", "growth", "member"],
      answer:
        "Yes, on the Growth plan. Invite staff from your store settings. Basic and Pro are for you alone, and Growth has no limit on staff accounts.",
    },
  ],
};

export const CTA_CONTENT: CtaContent = {
  heading: "Ready to launch your store?",
  subheading:
    "Create your storefront in minutes and start receiving orders on WhatsApp today.",
  cta: { label: "Start for free", href: "/signin" },
  backdrop: {
    palette: BACKDROP_PALETTES.coralSky,
    stoneUrl: STONE_ASSETS.dome,
  },
};

export const FOOTER_CONTENT: FooterContent = {
  brand: SITE_BRAND.name,
  tagline:
    "Launch your online store, take orders on WhatsApp, and manage every order from one place.",
  groups: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Compare plans", href: "/pricing#compare-plans" },
      ],
    },
    {
      title: "Account",
      links: [{ label: "Sign in", href: "/signin" }],
    },
    {
      title: "Support",
      links: [
        { label: "Contact us", href: "mailto:support@ordexe.app" },
        { label: "support@ordexe.app", href: "mailto:support@ordexe.app" },
      ],
    },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Security", href: "/security" },
  ],
  copyright: "© 2026 Ordexe. All rights reserved.",
};

export const DOCK_CONTENT: DockContent = {
  cta: { label: "Get started", href: "/signin" },
  nav: [
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#steps" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  signIn: { label: "Sign in", href: "/signin" },
  chatTitle: "Ask Ordexe",
  chatPlaceholder: "Ask anything about Ordexe",
  typingDelayMs: 520,
};

export const SIGN_IN_CONTENT: SignInContent = {
  title: "Sign in to Ordexe",
  subtitle:
    "Continue with your Google account to manage your storefront and WhatsApp orders.",
  googleButtonLabel: "Continue with Google",
  backLabel: "Back",
  termsText: "By continuing, you agree to Ordexe's Terms and Privacy Policy.",
  noticeText: "Google sign-in isn't connected in this preview yet.",
};

export const NOT_FOUND_CONTENT: NotFoundContent = {
  code: "404",
  title: "Page not found",
  subtitle:
    "The link you followed may be broken, or the page may have been moved.",
  primaryCta: { label: "Back to home", href: "/" },
  secondaryCta: { label: "View pricing", href: "/pricing" },
};
