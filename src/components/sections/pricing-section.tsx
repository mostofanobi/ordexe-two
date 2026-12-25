"use client";

import { useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import StoneBackdrop from "@/components/ui/stone-backdrop";
import { PRICING_CONTENT } from "@/data/landing";
import { makeSpring, useDownwardReveal } from "@/lib/motion";
import type { BillingPeriod } from "@/types/landing";

const PRICING_MOTION_CSS = `
.price-root{--smooth:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.45,.64,1)}
@supports (transition-timing-function: linear(0, 1)){.price-root{--spring:${makeSpring(0.58, 11.5)}}}

.price-stage{perspective:1400px}

/* hidden / reset state */
.price-copy{
  opacity:0;transform:translate3d(0,22px,0);filter:blur(8px);
  transition:opacity .3s var(--smooth),transform .4s var(--smooth),filter .3s var(--smooth)}
.price-tray{
  opacity:0;transform:translate3d(0,48px,0) rotateX(6deg) scale(.96);transform-origin:50% 100%;
  transition:opacity .35s var(--smooth),transform .45s var(--smooth)}
.price-card{
  opacity:0;transform:translate3d(0,24px,0) scale(.97);
  transition:opacity .3s var(--smooth),transform .4s var(--smooth)}

/* revealed state */
.price-root[data-in="true"] .price-copy{
  opacity:1;transform:none;filter:blur(0);
  transition:opacity .6s var(--smooth) calc(var(--d) * 1ms),filter .7s var(--smooth) calc(var(--d) * 1ms),transform .95s var(--spring) calc(var(--d) * 1ms)}
.price-root[data-in="true"] .price-tray{
  opacity:1;transform:none;
  transition:opacity .6s var(--smooth) .1s,transform 1.05s var(--spring) .1s}
.price-root[data-in="true"] .price-card{
  opacity:1;transform:none;
  transition:opacity .6s var(--smooth) calc(var(--c) * 1ms),transform .95s var(--spring) calc(var(--c) * 1ms),box-shadow .35s var(--smooth)}

/* billing switch + price pop */
.price-thumb{transition:transform .55s var(--spring)}
@keyframes price-pop{
  0%{opacity:.25;filter:blur(6px);transform:translate3d(0,8px,0) scale(.94)}
  100%{opacity:1;filter:none;transform:none}}
.price-pop{animation:price-pop .55s var(--spring) both}

/* buttons */
.price-btn{transition:transform .5s var(--spring),filter .2s var(--smooth),background-color .2s var(--smooth)}
.price-btn:active{transform:scale(.96);transition-duration:.12s,.2s,.2s}
@media (hover:hover){
  .price-btn:hover{transform:translate3d(0,-1px,0) scale(1.015)}
}

/* refund notice card reveal */
.notice-card{
  opacity:0;transform:translate3d(0,44px,0) rotateX(8deg) scale(.95);transform-origin:50% 100%;
  transition:opacity .35s var(--smooth),transform .45s var(--smooth)}
.notice-wrap[data-in="true"] .notice-card{
  opacity:1;transform:none;
  transition:opacity .6s var(--smooth),transform 1.05s var(--spring)}
.notice-copy{
  opacity:0;transform:translate3d(0,16px,0);filter:blur(6px);
  transition:opacity .3s var(--smooth),transform .4s var(--smooth),filter .3s var(--smooth)}
.notice-wrap[data-in="true"] .notice-copy{
  opacity:1;transform:none;filter:blur(0);
  transition:opacity .6s var(--smooth) calc(var(--d) * 1ms),filter .7s var(--smooth) calc(var(--d) * 1ms),transform .95s var(--spring) calc(var(--d) * 1ms)}

@media (prefers-reduced-motion: reduce){
  .price-copy,.price-tray,.price-card,.notice-card,.notice-copy{
    opacity:1 !important;transform:none !important;filter:none !important;transition:none !important}
  .price-pop{animation:none !important}
  .price-thumb,.price-btn{transition:none !important}
}
`;

export default function PricingSection() {
  const [yearly, setYearly] = useState(PRICING_CONTENT.defaultYearly);
  const rootRef = useRef<HTMLElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);
  useDownwardReveal(rootRef);
  useDownwardReveal(noticeRef);

  const period: BillingPeriod = yearly ? "yearly" : "monthly";

  return (
    <section
      id="pricing"
      ref={rootRef}
      className="price-root relative overflow-hidden px-4 py-16 lg:py-24"
    >
      <style href="pricing-motion" precedence="medium">
        {PRICING_MOTION_CSS}
      </style>

      <div className="price-stage relative mx-auto max-w-5xl rounded-4xl lg:rounded-[44px]">
        <div className="text-center">
          <h2
            className="price-copy mt-5 text-4xl font-light tracking-tight lg:text-6xl"
            style={{ "--d": 0 } as CSSProperties}
          >
            {PRICING_CONTENT.headingLine1} <br /> {PRICING_CONTENT.headingLine2}
          </h2>
        </div>

        <div
          className="price-copy mt-8 flex items-center justify-center gap-3 text-sm font-light"
          style={{ "--d": 90 } as CSSProperties}
        >
          <button
            type="button"
            onClick={() => setYearly(false)}
            className={`cursor-pointer transition-colors ${
              yearly ? "text-neutral-400" : "text-neutral-950"
            }`}
          >
            Monthly
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Bill yearly"
            onClick={() => setYearly((v) => !v)}
            className={`relative h-7 w-12 cursor-pointer rounded-full transition-colors duration-250 ${
              yearly
                ? "bg-neutral-900 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)]"
                : "bg-neutral-300/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)]"
            }`}
          >
            <span
              className={`price-thumb absolute left-0.5 top-0.5 size-6 rounded-full bg-white shadow-[0_2px_6px_rgba(15,23,42,0.22),0_0_0_0.5px_rgba(0,0,0,0.04)] ${
                yearly ? "translate-x-5" : ""
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setYearly(true)}
            className={`flex cursor-pointer items-center gap-2 transition-colors ${
              yearly ? "text-neutral-950" : "text-neutral-400"
            }`}
          >
            Yearly
            <span
              className={`rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 ring-1 ring-blue-500/15 transition-transform duration-300 ${
                yearly ? "scale-100" : "scale-95 opacity-70"
              }`}
            >
              {PRICING_CONTENT.saveBadge}
            </span>
          </button>
        </div>

        <div className="price-tray ios-tray mt-10 grid gap-2 rounded-[40px] p-2 md:grid-cols-2">
          {PRICING_CONTENT.plans.map((plan, index) => {
            const price = plan.price[period];
            return (
              <article
                key={plan.name}
                style={{ "--c": 160 + index * 90 } as CSSProperties}
                className={`price-card flex flex-col rounded-[32px] p-6 lg:p-8 ${
                  plan.popular ? "ios-surface" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <PlanIcon popular={plan.popular} />
                  {plan.popular && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-orange-200/80 bg-orange-50/90 px-2.5 py-1 text-xs font-semibold text-orange-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                      <FlameIcon />
                      Popular
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-xl font-medium tracking-tight text-neutral-950">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-neutral-500">{plan.tagline}</p>

                <p
                  key={period}
                  className="price-pop mt-6 flex items-baseline gap-1.5"
                >
                  <span className="text-5xl font-medium tracking-[-0.03em] text-neutral-950 lg:text-6xl">
                    {PRICING_CONTENT.currency}
                    {price}
                  </span>
                  {price !== "0" && (
                    <span className="text-sm text-neutral-400">/month</span>
                  )}
                </p>
                <p className="mt-2 text-sm text-neutral-500">
                  {plan.note[period]}
                </p>

                <hr className="my-6 border-border" />

                <p className="text-sm font-semibold">{plan.includedTitle}</p>
                <ul className="mt-4 space-y-3 text-sm text-neutral-700">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckIcon />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href={plan.href}
                    className="price-btn ios-pill-cta block rounded-full py-3.5 text-center text-sm font-medium text-white hover:brightness-110"
                  >
                    {plan.cta}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div ref={noticeRef} className="notice-wrap price-stage mt-2">
          <div className="notice-card">
            <StoneBackdrop
              backdrop={PRICING_CONTENT.notice.backdrop}
              className="ios-showcase-frame relative overflow-hidden rounded-[36px] px-6 py-12 text-center"
            >
              <div className="relative z-10">
                <h3
                  className="notice-copy text-xl font-medium tracking-tight text-white"
                  style={{ "--d": 80 } as CSSProperties}
                >
                  {PRICING_CONTENT.notice.title}
                </h3>
                <p
                  className="notice-copy mt-2 text-sm text-white/85"
                  style={{ "--d": 150 } as CSSProperties}
                >
                  {PRICING_CONTENT.notice.text}
                </p>
                <div
                  className="notice-copy mt-6 inline-block"
                  style={{ "--d": 220 } as CSSProperties}
                >
                  <Link
                    href={PRICING_CONTENT.notice.cta.href}
                    className="price-btn inline-flex items-center gap-2 rounded-full bg-white/95 px-5 py-3 text-sm font-medium text-neutral-950 shadow-[0_8px_24px_rgba(15,23,42,0.2),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md hover:bg-white"
                  >
                    {PRICING_CONTENT.notice.cta.label}
                    <ArrowIcon />
                  </Link>
                </div>
              </div>
            </StoneBackdrop>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-neutral-500">
          {PRICING_CONTENT.footnote}
        </p>
      </div>
    </section>
  );
}

function PlanIcon({ popular }: { popular?: boolean }) {
  if (popular) {
    return (
      <span
        aria-hidden
        className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#3b8bff] via-[#6366f1] to-[#a855f7] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_20px_-6px_rgba(59,139,255,0.55)]"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
          <path d="M12 2.5C12.5 8.5 15.5 11.5 21.5 12C15.5 12.5 12.5 15.5 12 21.5C11.5 15.5 8.5 12.5 2.5 12C8.5 11.5 11.5 8.5 12 2.5Z" />
        </svg>
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className="grid size-10 place-items-center rounded-xl bg-neutral-800"
    >
      <span className="size-3 rounded-full bg-white" />
    </span>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-4 shrink-0 text-neutral-900"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
