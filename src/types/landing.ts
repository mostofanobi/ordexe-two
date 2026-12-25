export type NavLink = {
  label: string;
  href: string;
};

export type BackdropPalette = {
  color: string;
  gradient: string;
};

export type StoneBackdropConfig = {
  palette: BackdropPalette;
  stoneUrl: string;
  stonePosition?: string;
  stoneSize?: string;
};

export type HeroContent = {
  heading: string;
  subheading: string;
  previewImageSrc: string;
  mobileVideoSrc: string;
  leftStoneUrl: string;
  rightStoneUrl: string;
  backdrop: BackdropPalette;
};

export type FeatureTabId = "whatsapp" | "catalog" | "discounts" | "domain";

export type FeaturePointIcon =
  | "inbox"
  | "check"
  | "users"
  | "layers"
  | "grid"
  | "file"
  | "tag"
  | "sparkles"
  | "truck"
  | "link"
  | "layout"
  | "globe";

export type FeaturePoint = {
  icon: FeaturePointIcon;
  title: string;
  description: string;
};

export type FeatureTab = {
  id: FeatureTabId;
  label: string;
  headline: string;
  backdrop: StoneBackdropConfig;
  cta: NavLink;
  points: FeaturePoint[];
};

export type FeaturesContent = {
  headingLine1: string;
  headingLine2: string;
  tabDurationMs: number;
  tabs: FeatureTab[];
};

export type StepMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type StepItem = {
  title: string;
  description: string;
  backdrop: StoneBackdropConfig;
  image: StepMedia;
};

export type StepsContent = {
  heading: string;
  items: StepItem[];
};

export type BillingPeriod = "monthly" | "yearly";

export type PricingPlan = {
  name: string;
  tagline: string;
  price: Record<BillingPeriod, string>;
  note: Record<BillingPeriod, string>;
  includedTitle: string;
  features: string[];
  cta: string;
  href: string;
  popular?: boolean;
};

export type PricingNotice = {
  title: string;
  text: string;
  cta: NavLink;
  backdrop: StoneBackdropConfig;
};

export type PricingContent = {
  headingLine1: string;
  headingLine2: string;
  currency: string;
  saveBadge: string;
  defaultYearly: boolean;
  plans: PricingPlan[];
  notice: PricingNotice;
  footnote: string;
};

export type FaqItem = {
  question: string;
  answer: string;
  shortQuestion: string;
  keywords: string[];
};

export type FaqContent = {
  headingLine1: string;
  headingLine2: string;
  subheading: string;
  items: FaqItem[];
};

export type CtaContent = {
  heading: string;
  subheading: string;
  cta: NavLink;
  backdrop: StoneBackdropConfig;
};

export type FooterGroup = {
  title: string;
  links: NavLink[];
};

export type FooterContent = {
  brand: string;
  tagline: string;
  groups: FooterGroup[];
  legal: NavLink[];
  copyright: string;
};

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  id: number;
  role: ChatRole;
  text: string;
};

export type DockContent = {
  cta: NavLink;
  nav: NavLink[];
  signIn: NavLink;
  chatTitle: string;
  chatPlaceholder: string;
  typingDelayMs: number;
};

export type SignInContent = {
  title: string;
  subtitle: string;
  googleButtonLabel: string;
  backLabel: string;
  termsText: string;
  noticeText: string;
};

export type NotFoundContent = {
  code: string;
  title: string;
  subtitle: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
};
