"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import StoneBackdrop from "@/components/ui/stone-backdrop";
import { CTA_CONTENT } from "@/data/landing";
import { makeSpring, useDownwardReveal } from "@/lib/motion";

/* -------------------------------------------------------------------------- */
/*  iOS-style reveal & interactive spring for the final CTA card:             */
/*   1. the card stands up from a slight 3D tilt when scrolling down          */
/*   2. headline & subheading de-blur and settle with a damped spring         */
/*   3. the white glass pill pops up last, with tactile spring hover/press    */
/*      and a subtle specular glint sweep on hover                            */
/* -------------------------------------------------------------------------- */
const CTA_MOTION_CSS = `
.cta-root{--smooth:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.45,.64,1)}
@supports (transition-timing-function: linear(0, 1)){.cta-root{--spring:${makeSpring()}}}

.cta-stage{perspective:1400px}

/* hidden / reset state */
.cta-card{
  opacity:0;transform:translate3d(0,56px,0) rotateX(9deg) scale(.94);transform-origin:50% 100%;
  transition:opacity .35s var(--smooth),transform .45s var(--smooth)}
.cta-copy{
  opacity:0;transform:translate3d(0,22px,0);filter:blur(8px);
  transition:opacity .3s var(--smooth),transform .4s var(--smooth),filter .3s var(--smooth)}
.cta-btn-wrap{
  opacity:0;transform:translate3d(0,18px,0) scale(.88);
  transition:opacity .3s var(--smooth),transform .4s var(--smooth)}

/* revealed state */
.cta-root[data-in="true"] .cta-card{
  opacity:1;transform:none;
  transition:opacity .65s var(--smooth),transform 1.1s var(--spring)}
.cta-root[data-in="true"] .cta-copy{
  opacity:1;transform:none;filter:blur(0);
  transition:opacity .65s var(--smooth) calc(var(--d) * 1ms),filter .75s var(--smooth) calc(var(--d) * 1ms),transform .95s var(--spring) calc(var(--d) * 1ms)}
.cta-root[data-in="true"] .cta-btn-wrap{
  opacity:1;transform:none;
  transition:opacity .55s var(--smooth) .28s,transform .95s var(--spring) .28s}

/* tactile iOS pill + hover glint */
.cta-pill{
  position:relative;overflow:hidden;
  transition:transform .55s var(--spring),background-color .2s var(--smooth),box-shadow .35s var(--smooth)}
.cta-pill::after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(110deg,transparent 25%,rgba(255,255,255,.75) 50%,transparent 75%);
  transform:translate3d(-120%,0,0);opacity:0;
  transition:transform .75s var(--smooth),opacity .3s var(--smooth)}
@media (hover:hover){
  .cta-pill:hover{transform:translate3d(0,-2px,0) scale(1.03);box-shadow:0 16px 34px -6px rgba(15,23,42,.26),inset 0 1px 0 #fff}
  .cta-pill:hover::after{transform:translate3d(120%,0,0);opacity:1}
}
.cta-pill:active{transform:scale(.95);transition-duration:.12s,.2s,.2s}

@media (prefers-reduced-motion: reduce){
  .cta-card,.cta-copy,.cta-btn-wrap,.cta-pill,.cta-pill::after{
    opacity:1 !important;transform:none !important;filter:none !important;transition:none !important}
}
`;

export default function CtaSection() {
  const rootRef = useRef<HTMLElement>(null);
  useDownwardReveal(rootRef);

  return (
    <section
      ref={rootRef}
      className="cta-root px-4 pb-20 pt-40 sm:px-6 lg:pb-40"
    >
      <style href="cta-reveal" precedence="medium">
        {CTA_MOTION_CSS}
      </style>

      <div className="cta-stage mx-auto max-w-350">
        <div className="cta-card">
          <StoneBackdrop
            backdrop={CTA_CONTENT.backdrop}
            className="ios-showcase-frame relative overflow-hidden rounded-[36px] px-6 py-16 text-center sm:rounded-[44px] sm:px-12 sm:py-20 lg:rounded-[48px] lg:py-24"
          >
            <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
              <h2
                className="cta-copy text-pretty text-3xl font-light tracking-[-0.03em] text-white sm:text-5xl"
                style={{ "--d": 90 } as CSSProperties}
              >
                {CTA_CONTENT.heading}
              </h2>
              <p
                className="cta-copy mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:text-base"
                style={{ "--d": 180 } as CSSProperties}
              >
                {CTA_CONTENT.subheading}
              </p>
              <div className="cta-btn-wrap mt-8">
                <Link
                  href={CTA_CONTENT.cta.href}
                  className="cta-pill inline-flex items-center justify-center rounded-full bg-white/95 px-7 py-3.5 text-sm font-medium text-neutral-950 shadow-[0_10px_28px_-4px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md hover:bg-white"
                >
                  {CTA_CONTENT.cta.label}
                </Link>
              </div>
            </div>
          </StoneBackdrop>
        </div>
      </div>
    </section>
  );
}
