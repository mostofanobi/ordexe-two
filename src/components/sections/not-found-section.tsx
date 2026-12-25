import type { CSSProperties } from "react";
import Link from "next/link";
import BrandMark from "@/components/ui/brand-mark";
import { NOT_FOUND_CONTENT, SITE_BRAND } from "@/data/landing";
import { makeSpring } from "@/lib/spring";

/* -------------------------------------------------------------------------- */
/*  404 as an iOS lock screen:                                                */
/*   1. the error code shakes once, like a wrong passcode                     */
/*   2. the message drops in as a notification banner (app icon, "now")       */
/*   3. the actions stand up below it in a glass tray                         */
/*   4. a home indicator sits at the bottom                                   */
/*  Pure CSS, so this stays a server component.                               */
/* -------------------------------------------------------------------------- */
const NOT_FOUND_MOTION_CSS = `
.nf-root{--smooth:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.45,.64,1)}
@supports (transition-timing-function: linear(0, 1)){.nf-root{--spring:${makeSpring(0.6, 11, 44)}}}

.nf-stage{perspective:1400px}

.nf-card,.nf-item,.nf-banner,.nf-home{opacity:0}
html[data-overlayscrollbars] .nf-card{
  animation:nf-fade .55s var(--smooth) .5s both,nf-stand 1.05s var(--spring) .5s both}
html[data-overlayscrollbars] .nf-item{
  animation:nf-focus .65s var(--smooth) calc(var(--d) * 1ms) both,nf-up .95s var(--spring) calc(var(--d) * 1ms) both}
html[data-overlayscrollbars] .nf-banner{
  animation:nf-fade .45s var(--smooth) .28s both,nf-drop 1.1s var(--spring) .28s both}
html[data-overlayscrollbars] .nf-home{animation:nf-fade 1s var(--smooth) .9s both}
/* wrong-passcode shake, once the chip has appeared */
html[data-overlayscrollbars] .nf-shake{animation:nf-shake .55s ease-in-out 1.05s both}

@keyframes nf-fade{from{opacity:0}to{opacity:1}}
@keyframes nf-focus{from{opacity:0;filter:blur(8px)}to{opacity:1;filter:none}}
@keyframes nf-up{from{transform:translate3d(0,20px,0)}to{transform:none}}
@keyframes nf-stand{from{transform:translate3d(0,40px,0) rotateX(7deg) scale(.95)}to{transform:none}}
@keyframes nf-drop{from{transform:translate3d(0,-76px,0) scale(.93)}to{transform:none}}
@keyframes nf-shake{
  0%,100%{transform:none}
  15%{transform:translate3d(-9px,0,0)}
  30%{transform:translate3d(8px,0,0)}
  45%{transform:translate3d(-6px,0,0)}
  60%{transform:translate3d(5px,0,0)}
  78%{transform:translate3d(-2px,0,0)}}

.nf-btn{transition:transform .5s var(--spring),filter .2s var(--smooth),background-color .2s var(--smooth),box-shadow .3s var(--smooth)}
.nf-btn:active{transform:scale(.96);transition-duration:.12s,.2s,.2s,.2s}
@media (hover:hover){
  .nf-btn:hover{transform:translate3d(0,-1.5px,0) scale(1.015)}
}

@media (prefers-reduced-motion: reduce){
  .nf-root *{opacity:1 !important;transform:none !important;filter:none !important;animation:none !important}
  .nf-btn{transition:none !important}
}
`;

export default function NotFoundSection() {
  return (
    <main className="nf-root relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-neutral-50 px-4 py-16 sm:px-6">
      <style href="notfound-motion" precedence="medium">
        {NOT_FOUND_MOTION_CSS}
      </style>

      {/* wallpaper */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_18%_18%,rgba(235,106,59,0.16),transparent_68%),radial-gradient(50%_45%_at_82%_20%,rgba(59,139,255,0.17),transparent_68%),radial-gradient(45%_40%_at_50%_88%,rgba(99,102,241,0.12),transparent_70%)]"
      />

      <div className="nf-stage relative z-10 w-full max-w-[440px]">
        {/* error code: shakes once like a wrong passcode */}
        <div
          className="nf-item flex justify-center"
          style={{ "--d": 60 } as CSSProperties}
        >
          <div className="nf-shake inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/70 px-3.5 py-1.5 text-xs font-medium text-neutral-600 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.1),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl">
            <span aria-hidden className="size-1.5 rounded-full bg-orange-500" />
            <span className="font-mono tracking-tight text-neutral-800">
              {NOT_FOUND_CONTENT.code}
            </span>
          </div>
        </div>

        {/* notification banner */}
        <div className="nf-banner mt-5 flex items-start gap-3 rounded-[26px] border border-white/70 bg-white/72 p-3.5 shadow-[0_22px_44px_-16px_rgba(15,23,42,0.28),0_2px_6px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-200">
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-linear-to-b from-neutral-700 to-neutral-950 text-white shadow-[0_6px_14px_-4px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.28)]"
          >
            <BrandMark className="size-[18px]" />
          </span>

          <div className="min-w-0 flex-1 text-left">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[13px] text-neutral-500">{SITE_BRAND.name}</p>
              <p className="text-xs text-neutral-400">now</p>
            </div>
            <h1 className="mt-0.5 text-balance text-[15px] font-semibold leading-snug tracking-tight text-neutral-950">
              {NOT_FOUND_CONTENT.title}
            </h1>
            <p className="mt-0.5 text-pretty text-[13px] leading-snug text-neutral-600">
              {NOT_FOUND_CONTENT.subtitle}
            </p>
          </div>
        </div>

        {/* actions */}
        <div className="nf-card ios-tray mt-4 rounded-[36px] p-2">
          <div className="ios-surface space-y-2 rounded-[28px] p-2">
            <Link
              href={NOT_FOUND_CONTENT.primaryCta.href}
              className="nf-btn ios-pill-cta flex h-12 w-full items-center justify-center rounded-full text-sm font-medium text-white hover:brightness-110"
            >
              {NOT_FOUND_CONTENT.primaryCta.label}
            </Link>

            <Link
              href={NOT_FOUND_CONTENT.secondaryCta.href}
              className="nf-btn flex h-12 w-full items-center justify-center rounded-full bg-white text-sm font-medium text-neutral-900 ring-1 ring-black/[0.06] shadow-[0_4px_12px_-4px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,1)] hover:bg-neutral-50"
            >
              {NOT_FOUND_CONTENT.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      {/* home indicator */}
      <div
        aria-hidden
        className="nf-home pointer-events-none absolute bottom-2 left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-neutral-900/80"
      />
    </main>
  );
}
