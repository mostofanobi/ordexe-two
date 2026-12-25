"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import BrandMark from "@/components/ui/brand-mark";
import { SIGN_IN_CONTENT } from "@/data/landing";
import { makeSpring } from "@/lib/motion";

const SIGNIN_MOTION_CSS = `
.signin-root{--smooth:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.45,.64,1)}
@supports (transition-timing-function: linear(0, 1)){.signin-root{--spring:${makeSpring(0.6, 11, 44)}}}

.signin-stage{perspective:1400px}

.signin-back,.signin-card,.signin-item{opacity:0}
html[data-overlayscrollbars] .signin-back{
  animation:signin-focus .6s var(--smooth) .02s both,signin-up .9s var(--spring) .02s both}
html[data-overlayscrollbars] .signin-card{
  animation:signin-fade .55s var(--smooth) .06s both,signin-stand 1.05s var(--spring) .06s both}
html[data-overlayscrollbars] .signin-item{
  animation:signin-focus .65s var(--smooth) calc(var(--d) * 1ms) both,signin-up .95s var(--spring) calc(var(--d) * 1ms) both}

@keyframes signin-fade{from{opacity:0}to{opacity:1}}
@keyframes signin-focus{from{opacity:0;filter:blur(8px)}to{opacity:1;filter:none}}
@keyframes signin-up{from{transform:translate3d(0,20px,0)}to{transform:none}}
@keyframes signin-stand{from{transform:translate3d(0,40px,0) rotateX(7deg) scale(.95)}to{transform:none}}

.signin-pill{
  position:relative;overflow:hidden;
  transition:transform .5s var(--spring),background-color .2s var(--smooth),box-shadow .3s var(--smooth),opacity .2s}
.signin-pill::after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(110deg,transparent 25%,rgba(255,255,255,.75) 50%,transparent 75%);
  transform:translate3d(-120%,0,0);opacity:0;
  transition:transform .7s var(--smooth),opacity .25s var(--smooth)}
@media (hover:hover){
  .signin-pill:hover{transform:translate3d(0,-1.5px,0) scale(1.015);box-shadow:0 14px 30px -8px rgba(15,23,42,.16),0 2px 6px rgba(15,23,42,.06),inset 0 1px 0 #fff}
  .signin-pill:hover::after{transform:translate3d(120%,0,0);opacity:1}
}
.signin-pill:active{transform:scale(.97);transition-duration:.12s,.2s,.2s,.2s}

.signin-back-pill{transition:transform .5s var(--spring),background-color .2s var(--smooth),color .2s var(--smooth)}
.signin-back-pill:active{transform:scale(.94);transition-duration:.12s,.2s,.2s}

@media (prefers-reduced-motion: reduce){
  .signin-root *{opacity:1 !important;transform:none !important;filter:none !important;animation:none !important}
  .signin-pill,.signin-pill::after,.signin-back-pill{transition:none !important}
}
`;

export default function SignInSection() {
  const [statusShown, setStatusShown] = useState(false);

  return (
    <main className="signin-root relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-neutral-50 px-4 py-16 sm:px-6">
      <style href="signin-motion" precedence="medium">
        {SIGNIN_MOTION_CSS}
      </style>

      {/* ambient iOS studio wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_18%_18%,rgba(235,106,59,0.14),transparent_68%),radial-gradient(50%_45%_at_82%_20%,rgba(59,139,255,0.15),transparent_68%),radial-gradient(45%_40%_at_50%_88%,rgba(99,102,241,0.10),transparent_70%)]"
      />

      {/* <div className="signin-back fixed left-5 top-6 z-20 sm:left-8 sm:top-8">
        <Link
          href="/"
          className="signin-back-pill inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/80 px-4 py-2 text-xs font-medium text-neutral-700 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-200 hover:bg-white hover:text-neutral-950"
        >
          <BackChevronIcon />
          <span>{SIGN_IN_CONTENT.backLabel}</span>
        </Link>
      </div> */}

      <div className="signin-stage relative z-10 w-full max-w-[440px]">
        <div className="signin-card ios-tray rounded-[44px] p-2">
          <div className="ios-surface rounded-[36px] px-7 py-9 text-center sm:px-10 sm:py-11">
            <div
              className="signin-item mx-auto grid size-16 place-items-center rounded-[20px] bg-linear-to-b from-neutral-700 to-neutral-950 text-white shadow-[0_14px_30px_-8px_rgba(15,23,42,0.45),inset_0_1px_0_rgba(255,255,255,0.3)]"
              style={{ "--d": 120 } as CSSProperties}
            >
              <BrandMark className="size-7" />
            </div>

            <h1
              className="signin-item mt-6 text-balance text-3xl font-light tracking-[-0.03em] text-neutral-950 sm:text-[34px]"
              style={{ "--d": 180 } as CSSProperties}
            >
              {SIGN_IN_CONTENT.title}
            </h1>

            <p
              className="signin-item mx-auto mt-3 max-w-xs text-pretty text-sm leading-relaxed text-neutral-500"
              style={{ "--d": 240 } as CSSProperties}
            >
              {SIGN_IN_CONTENT.subtitle}
            </p>

            <div
              className="signin-item mt-8 rounded-[26px] border border-black/[0.05] bg-neutral-100/70 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
              style={{ "--d": 300 } as CSSProperties}
            >
              <button
                type="button"
                onClick={() => setStatusShown(true)}
                className="signin-pill flex h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-white px-6 text-[15px] font-medium text-neutral-950 ring-1 ring-black/[0.07] shadow-[0_6px_18px_-4px_rgba(15,23,42,0.12),0_1px_3px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,1)]"
              >
                <GoogleGlyph />
                <span>{SIGN_IN_CONTENT.googleButtonLabel}</span>
              </button>
            </div>

            {statusShown ? (
              <p
                role="status"
                className="mt-4 rounded-2xl border border-black/[0.05] bg-neutral-100/80 px-4 py-2.5 text-xs text-neutral-600"
              >
                {SIGN_IN_CONTENT.noticeText}
              </p>
            ) : null}

            <p
              className="signin-item mt-7 text-[11.5px] leading-relaxed text-neutral-400"
              style={{ "--d": 360 } as CSSProperties}
            >
              {SIGN_IN_CONTENT.termsText}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

function BackChevronIcon() {
  return (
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
      <path d="M10 3.5 5.5 8 10 12.5" />
    </svg>
  );
}

function GoogleGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
