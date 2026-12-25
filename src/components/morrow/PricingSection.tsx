"use client";

import { useState } from "react";
import { BTN_BASE } from "./constants";

type BillingCycle = "monthly" | "yearly";

interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  featured?: boolean;
  priceMonthly: string;
  priceYearly: string;
  noteMonthly: string;
  noteYearly: string;
  period?: string;
  tagline: string;
  includesLabel: string;
  features: string[];
  cta: string;
  href: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: "basic",
    name: "Basic",
    priceMonthly: "৳0",
    priceYearly: "৳0",
    noteMonthly: "Free forever, no card required",
    noteYearly: "Free forever, no card required",
    tagline: "Start selling for free.",
    includesLabel: "What's included:",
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
    id: "pro",
    name: "Pro",
    badge: "Popular",
    featured: true,
    priceMonthly: "৳499",
    priceYearly: "৳416",
    noteMonthly: "Billed monthly",
    noteYearly: "Billed yearly at ৳4,990",
    period: "/month",
    tagline: "For shops that are growing.",
    includesLabel: "Everything in Basic, plus:",
    features: [
      "Unlimited images per product",
      "Unlimited orders per month",
      "Remove SEO branding",
      "Multiple stores",
    ],
    cta: "Get started with Pro",
    href: "/signin",
  },
  {
    id: "growth",
    name: "Growth",
    priceMonthly: "৳1,299",
    priceYearly: "৳1,083",
    noteMonthly: "Billed monthly",
    noteYearly: "Billed yearly at ৳12,990",
    period: "/month",
    tagline: "For busy shops with a team.",
    includesLabel: "Everything in Pro, plus:",
    features: [
      "Remove Ordexe branding",
      "Unlimited staff accounts",
      "Dedicated support",
    ],
    cta: "Get started with Growth",
    href: "/signin",
  },
];

function CheckIcon({ light }: { light?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      className={`h-[18px] w-[18px] shrink-0 ${
        light ? "text-[#93c5fd]" : "text-[#0b4cf2]"
      }`}
    >
      <circle
        cx="9"
        cy="9"
        r="8.25"
        fill="currentColor"
        fillOpacity={light ? "0.22" : "0.10"}
      />
      <path
        d="M5.75 9.25L7.9 11.4L12.35 6.85"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("yearly");

  return (
    <section
      className="pricing block min-[820px]:grid min-[820px]:grid-cols-12 min-[820px]:gap-x-[24px] px-[var(--edge)] pt-[104px] min-[820px]:pt-[180px]"
      id="pricing"
    >
      <p className="label hidden min-[820px]:block min-[820px]:col-[1/3] min-[820px]:pt-[calc(var(--heading)*0.4)] text-[14px] leading-[1.5] text-soft">
        Pricing
      </p>

      <div className="min-[820px]:col-[3/13]">
        <div className="flex flex-col gap-[24px] min-[820px]:flex-row min-[820px]:items-end min-[820px]:justify-between">
          <div>
            <h2 className="font-serif text-[length:var(--heading)] font-normal leading-[1.06] tracking-[-0.032em] text-ink [text-wrap:balance]">
              Start free, upgrade anytime
            </h2>
            <p className="lead mt-[8px] min-[820px]:mt-[12px] text-[15px] min-[820px]:text-[17px] text-soft">
              No automatic renewals. Zero commission on every sale.
            </p>
          </div>

          {/* Monthly / Yearly billing toggle */}
          <div
            role="tablist"
            aria-label="Billing cycle"
            className="inline-flex w-fit items-center rounded-full border border-[rgba(10,22,40,0.08)] bg-[#f3f6fc] p-[4px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={billing === "monthly"}
              onClick={() => setBilling("monthly")}
              className={`cursor-pointer rounded-full px-[18px] py-[8px] text-[14px] font-medium transition-[background-color,color,box-shadow] duration-300 ${
                billing === "monthly"
                  ? "bg-white text-ink shadow-[0_2px_8px_rgba(10,22,40,0.08)]"
                  : "text-soft hover:text-ink"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={billing === "yearly"}
              onClick={() => setBilling("yearly")}
              className={`inline-flex cursor-pointer items-center gap-[8px] rounded-full px-[18px] py-[8px] text-[14px] font-medium transition-[background-color,color,box-shadow] duration-300 ${
                billing === "yearly"
                  ? "bg-white text-ink shadow-[0_2px_8px_rgba(10,22,40,0.08)]"
                  : "text-soft hover:text-ink"
              }`}
            >
              Yearly
              <span className="rounded-full bg-[#e8f0ff] px-[8px] py-[2px] text-[11px] font-semibold text-[#0b4cf2]">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* 3-column pricing grid */}
        <div className="mt-[36px] min-[820px]:mt-[52px] grid grid-cols-1 min-[820px]:grid-cols-3 gap-[20px] min-[820px]:gap-[24px] items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isYearly = billing === "yearly";
            const price = isYearly ? tier.priceYearly : tier.priceMonthly;
            const note = isYearly ? tier.noteYearly : tier.noteMonthly;

            if (tier.featured) {
              return (
                <div
                  key={tier.id}
                  className="premium relative flex min-h-[500px] flex-col overflow-hidden rounded-[24px] bg-[#061844] p-[28px] min-[820px]:p-[34px] text-white shadow-[0_28px_64px_-24px_rgba(8,44,134,0.42)]"
                >
                  {/* Synced aveen.co electric royal-blue aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_65%_at_84%_10%,rgba(56,152,255,0.46)_0%,transparent_66%),radial-gradient(75%_60%_at_16%_94%,rgba(11,76,242,0.58)_0%,transparent_64%)]"
                  />
                  <svg
                    className="trails absolute inset-0 h-full w-full opacity-40"
                    viewBox="0 0 660 660"
                    preserveAspectRatio="xMidYMin slice"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center justify-between gap-[12px]">
                    <h3 className="text-[18px] font-medium tracking-[-0.01em] text-white">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="rounded-full bg-[rgba(255,255,255,0.16)] px-[11px] py-[3px] text-[12px] font-medium text-white backdrop-blur-sm">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p className="relative mt-[22px] flex items-baseline gap-[4px]">
                    <b className="font-serif text-[52px] min-[820px]:text-[56px] font-normal leading-none tracking-[-0.04em] text-white">
                      {price}
                    </b>
                    {tier.period && (
                      <span className="text-[15px] text-[rgba(255,255,255,0.78)]">
                        {tier.period}
                      </span>
                    )}
                  </p>
                  <p className="relative mt-[8px] text-[14px] text-[rgba(255,255,255,0.74)]">
                    {note}
                  </p>

                  <p className="relative mt-[22px] text-[15px] font-medium text-white">
                    {tier.tagline}
                  </p>
                  <p className="relative mt-[20px] text-[13px] font-medium text-[rgba(255,255,255,0.72)]">
                    {tier.includesLabel}
                  </p>

                  <ul className="relative mt-[14px] mb-[28px] flex flex-col gap-[12px] text-[15px] text-[rgba(255,255,255,0.92)]">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-[10px]">
                        <CheckIcon light />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    className={`${BTN_BASE} relative mt-auto w-full bg-white text-[#082c86] hover:bg-[#eaf2ff]`}
                    href={tier.href}
                  >
                    {tier.cta}
                  </a>
                </div>
              );
            }

            return (
              <div
                key={tier.id}
                className="flex min-h-[500px] flex-col rounded-[24px] border border-[rgba(10,22,40,0.09)] bg-white p-[28px] min-[820px]:p-[34px] shadow-[0_14px_40px_-28px_rgba(10,22,40,0.16)]"
              >
                <div className="flex items-center justify-between gap-[12px]">
                  <h3 className="text-[18px] font-medium tracking-[-0.01em] text-ink">
                    {tier.name}
                  </h3>
                </div>

                <p className="mt-[22px] flex items-baseline gap-[4px]">
                  <b className="font-serif text-[52px] min-[820px]:text-[56px] font-normal leading-none tracking-[-0.04em] text-ink">
                    {price}
                  </b>
                  {tier.period && (
                    <span className="text-[15px] text-soft">{tier.period}</span>
                  )}
                </p>
                <p className="mt-[8px] text-[14px] text-soft">{note}</p>

                <p className="mt-[22px] text-[15px] font-medium text-ink">
                  {tier.tagline}
                </p>
                <p className="mt-[20px] text-[13px] font-medium text-soft">
                  {tier.includesLabel}
                </p>

                <ul className="mt-[14px] mb-[28px] flex flex-col gap-[12px] text-[15px] text-ink">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-[10px]">
                      <CheckIcon />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  className={`${BTN_BASE} mt-auto w-full bg-[#f3f6fc] text-ink shadow-[inset_0_0_0_1px_rgba(10,22,40,0.10)] hover:bg-ink hover:text-white`}
                  href={tier.href}
                >
                  {tier.cta}
                </a>
              </div>
            );
          })}
        </div>

        {/* Billing footnote */}
        <p className="mx-auto mt-[32px] max-w-[68ch] text-center text-[13px] leading-[1.6] text-soft">
          Monthly = 30 days, yearly = 365 days. A 2–3.3% processing charge is added on the payment page, depending on the method. No automatic renewals: we email an invoice before your plan ends.{" "}
          <a
            href="/pricing"
            className="underline decoration-[rgba(10,22,40,0.3)] underline-offset-2 transition-colors hover:text-ink"
          >
            Refund policy
          </a>
        </p>
      </div>
    </section>
  );
}
