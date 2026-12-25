"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BrandMark from "@/components/ui/brand-mark";
import { FOOTER_CONTENT, SITE_BRAND } from "@/data/landing";
import { makeSpring } from "@/lib/motion";
import type { NavLink } from "@/types/landing";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* -------------------------------------------------------------------------- */
/*  iOS-style footer with a sticky curtain reveal                             */
/*  Desktop (lg+): the footer waits behind <main>. As <main> lifts away, one  */
/*  smoothed timeline plays: light → tray → cards (staggered) → bottom bar    */
/*  → the wordmark scales up into place, and the app icon bounces when     */
/*  everything has landed.                                                    */
/*  Mobile: normal flow, spring stagger when it scrolls into view.            */
/*  Only transform + opacity are animated (no blur on big glass surfaces).   */
/* -------------------------------------------------------------------------- */
const FOOTER_CSS = `
.ft-root{--smooth:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.45,.64,1)}
@supports (transition-timing-function: linear(0, 1)){.ft-root{--spring:${makeSpring(0.6, 11, 40)}}}

/* mobile reveal: floats up with a spring, one after another (--i) */
@media (max-width: 1023px){
  .ft-rv{opacity:0;transform:translate3d(0,28px,0) scale(.97)}
  .ft-root[data-in="true"] .ft-rv{
    opacity:1;transform:none;
    transition:opacity .6s var(--smooth) calc(var(--i) * 70ms),transform 1s var(--spring) calc(var(--i) * 70ms)}
}

/* desktop: keep the animated layers on the GPU */
@media (min-width: 1024px){
  .ft-parallax-glow,.ft-tray,.ft-card,.ft-bar,.ft-parallax-brand{will-change:transform}
}

/* rows + pills: springy press */
.ft-press{transition:transform .5s var(--spring),background-color .2s,color .2s,box-shadow .2s}
.ft-press:active{transform:scale(.97);transition-duration:.1s,.2s,.2s,.2s}

/* chevrons slide a little on hover, like a list row about to push */
.ft-chev{opacity:.35;transition:transform .5s var(--spring),opacity .2s}
.ft-row:hover .ft-chev,.ft-row:focus-visible .ft-chev{transform:translateX(3px);opacity:.75}

@media (prefers-reduced-motion: reduce){
  .ft-rv,.ft-parallax-glow,.ft-tray,.ft-card,.ft-bar,.ft-parallax-brand{
    opacity:1 !important;transform:none !important;filter:none !important;transition:none !important}
  .ft-press,.ft-chev{transition:none !important}
}
`;

const isPlain = (href: string) =>
  href.startsWith("#") || href.startsWith("mailto:");

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  // Mobile (<lg): spring stagger reveal on scroll
  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(min-width: 1024px)").matches
    ) {
      el.dataset.in = "true";
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.in = "true";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Desktop (lg+): one timeline, played once when <main> starts to uncover the footer
  useGSAP(
    () => {
      const footerEl = root.current;
      const mainEl = document.querySelector("main");
      if (!footerEl || !mainEl) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const glow = footerEl.querySelector(".ft-parallax-glow");
          const tray = footerEl.querySelector(".ft-tray");
          const cards = gsap.utils.toArray<HTMLElement>(
            footerEl.querySelectorAll(".ft-card"),
          );
          const bar = footerEl.querySelector(".ft-bar");
          const brand = footerEl.querySelector(".ft-parallax-brand");
          const icon = footerEl.querySelector(".ft-icon");

          // Paused timeline: the "from" states apply right away (footer is still
          // hidden behind <main>), then it plays ONCE when the curtain starts to lift.
          const tl = gsap.timeline({
            paused: true,
            defaults: { ease: "power3.out" },
          });

          if (glow) {
            tl.fromTo(
              glow,
              { y: -80, scale: 0.92, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 1.6 },
              0,
            );
          }
          if (tray) {
            tl.fromTo(
              tray,
              { y: -48, scale: 0.95, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 1 },
              0,
            );
          }
          if (cards.length) {
            tl.fromTo(
              cards,
              { y: 64, scale: 0.96, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.9,
                ease: "back.out(1.3)",
                stagger: 0.09,
              },
              0.18,
            );
          }
          if (bar) {
            tl.fromTo(
              bar,
              { y: 32, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8 },
              0.65,
            );
          }
          if (brand) {
            tl.fromTo(
              brand,
              // starts small and low, hinged on its bottom edge, then grows up into place
              {
                yPercent: 22,
                scale: 0.84,
                opacity: 0.2,
                transformOrigin: "50% 100%",
              },
              { yPercent: 0, scale: 1, opacity: 1, duration: 1.3 },
              0.35,
            );
          }
          if (icon) {
            // the app icon bounces once everything has landed
            tl.fromTo(
              icon,
              { scale: 0.78, rotate: -8 },
              {
                scale: 1,
                rotate: 0,
                duration: 1.1,
                ease: "elastic.out(1, 0.45)",
              },
              1,
            );
          }

          ScrollTrigger.create({
            trigger: mainEl,
            start: "bottom 90%", // as soon as <main>'s bottom edge lifts into view
            once: true,
            onEnter: () => tl.play(),
          });
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <footer
      ref={root}
      className="ft-root relative z-0 overflow-hidden bg-neutral-50 pt-20 lg:sticky lg:bottom-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-end lg:pt-24"
    >
      <style href="footer-motion" precedence="medium">
        {FOOTER_CSS}
      </style>

      {/* rich ambient top & edge gradient revealed beneath main's rounded bottom */}
      <div
        aria-hidden
        className="ft-parallax-glow pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(65%_58%_at_12%_0%,rgba(235,106,59,0.16),transparent_68%),radial-gradient(60%_56%_at_50%_0%,rgba(99,102,241,0.14),transparent_70%),radial-gradient(65%_58%_at_88%_0%,rgba(59,139,255,0.18),transparent_68%),linear-gradient(180deg,rgba(235,238,245,0.75)_0%,rgba(250,250,250,0)_100%)]"
      />

      <div className="relative mx-auto w-full max-w-5xl px-6">
        <div
          className="ft-rv ft-tray ios-tray rounded-[42px] p-2.5"
          style={stagger(0)}
        >
          <div className="ios-surface rounded-[34px] p-3.5 sm:p-5">
            <div className="grid gap-3.5 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
              {/* brand: app-icon style */}
              <div
                className="ft-rv ft-card flex flex-col justify-between gap-8 rounded-[24px] p-3"
                style={stagger(1)}
              >
                <a
                  href={SITE_BRAND.homeHref}
                  className="ft-press inline-flex w-fit items-center gap-3 text-neutral-950"
                >
                  <span className="ft-icon grid size-12 place-items-center rounded-[15px] bg-linear-to-b from-neutral-700 to-neutral-950 text-white shadow-[0_8px_18px_-6px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.28)]">
                    <BrandMark className="size-5" />
                  </span>
                  <span className="text-lg font-medium tracking-tight">
                    {FOOTER_CONTENT.brand}
                  </span>
                </a>

                <p className="max-w-[260px] text-[13px] leading-relaxed text-neutral-500">
                  {FOOTER_CONTENT.tagline}
                </p>
              </div>

              {/* link groups: inset grouped lists */}
              {FOOTER_CONTENT.groups.map((group, g) => (
                <section
                  key={group.title}
                  className="ft-rv ft-card"
                  style={stagger(g + 2)}
                >
                  <p className="px-3 pb-2 text-xs font-medium text-neutral-500">
                    {group.title}
                  </p>
                  <ul className="rounded-[22px]">
                    {group.links.map((link) => (
                      <li
                        key={link.label}
                        className="relative before:absolute before:inset-x-0 before:top-0 before:mx-3 before:h-px before:bg-black/[0.06] first:before:hidden"
                      >
                        <RowLink href={link.href} label={link.label} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>

        {/* bottom bar: copyright, legal as pills, back to top */}
        <div
          className="ft-rv ft-bar mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
          style={stagger(5)}
        >
          <p className="px-2 text-xs text-neutral-400">
            {FOOTER_CONTENT.copyright}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {FOOTER_CONTENT.legal.map((item) => (
              <PillLink key={item.label} href={item.href} label={item.label} />
            ))}
            <a
              href={SITE_BRAND.homeHref}
              aria-label="Back to top"
              className="ft-press grid size-8 place-items-center rounded-full border border-black/[0.06] bg-white/80 text-neutral-600 shadow-[0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,1)] hover:text-neutral-950"
            >
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3.5"
              >
                <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="ft-parallax-brand pointer-events-none mt-8 w-full select-none overflow-hidden pt-4 text-center text-[25vw] font-bold leading-[0.76] tracking-tighter text-transparent bg-linear-to-b from-neutral-200/90 via-neutral-200/50 to-transparent bg-clip-text lg:mt-10"
      >
        {FOOTER_CONTENT.brand}
      </p>
    </footer>
  );
}

function RowLink({ href, label }: NavLink) {
  const className =
    "ft-row flex items-center justify-between gap-3 rounded-xl px-3 py-3.5 text-[13px] text-neutral-800 outline-none focus-visible:ring-2 focus-visible:ring-black/15";
  const inner = (
    <>
      <span>{label}</span>
      <svg
        aria-hidden
        viewBox="0 0 8 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ft-chev h-3 w-2 shrink-0 text-neutral-500"
      >
        <path d="M1.5 1.5 6.5 7l-5 5.5" />
      </svg>
    </>
  );
  return isPlain(href) ? (
    <a href={href} className={className}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

function PillLink({ href, label }: NavLink) {
  const className =
    "ft-press rounded-full border border-black/[0.06] bg-white/80 px-3.5 py-1.5 text-xs text-neutral-500 shadow-[0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,1)] hover:text-neutral-950";
  return isPlain(href) ? (
    <a href={href} className={className}>
      {label}
    </a>
  ) : (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
