"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import AskChatWindow from "@/components/layout/ask-chat-window";
import { DOCK_CONTENT } from "@/data/landing";
import { getAssistantReply } from "@/lib/chat-reply";
import type { ChatMessage } from "@/types/landing";

/* -------------------------------------------------------------------------- */
/*  iOS-style motion for the dock AND the chat window (AskChatWindow reuses   */
/*  the classes below, so keep it rendered inside .dock-root).                */
/*  - real damped-spring easing via CSS linear() (falls back to a bouncy      */
/*    cubic-bezier), iOS "sheet" curve for opacity and blur                   */
/*  - popovers scale + rise from the dock, menu items cascade                 */
/*  - chat bubbles pop out of the side they belong to                         */
/* -------------------------------------------------------------------------- */
const makeSpring = (damping = 0.55, w0 = 12, steps = 40) => {
  const wd = w0 * Math.sqrt(1 - damping * damping);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const v =
      1 -
      Math.exp(-damping * w0 * t) *
        (Math.cos(wd * t) + ((damping * w0) / wd) * Math.sin(wd * t));
    pts.push(i === 0 ? "0" : i === steps ? "1" : v.toFixed(4));
  }
  return `linear(${pts.join(", ")})`;
};

const MOTION_CSS = `
.dock-root{--smooth:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.45,.64,1)}
@supports (transition-timing-function: linear(0, 1)){.dock-root{--spring:${makeSpring()}}}

/* dock arrives with a spring once OverlayScrollbars settles */
@keyframes dock-in{from{opacity:0;transform:translate3d(0,44px,0) scale(.92)}to{opacity:1;transform:none}}
.dock-enter{opacity:0}
html[data-overlayscrollbars] .dock-enter{animation:dock-in .95s var(--spring) .15s both}

/* every button: springy press and release */
.dock-btn{transition:transform .5s var(--spring),filter .2s,background-color .2s}
.dock-btn:active{transform:scale(var(--press,.9));transition-duration:.12s,.2s,.2s}

/* popovers (menu + chat). Centering uses the independent 'translate' property
   so it never fights with the scale / rise in 'transform'. */
.dock-pop{translate:-50% 0;transform-origin:50% 100%}
.dock-pop[data-open="true"]{
  opacity:1;transform:translate3d(0,0,0) scale(1);filter:none;
  transition:opacity .35s var(--smooth),filter .4s var(--smooth),transform .75s var(--spring)}
.dock-pop[data-open="false"]{
  opacity:0;transform:translate3d(0,16px,0) scale(.86);filter:blur(6px);pointer-events:none;
  transition:opacity .2s var(--smooth),filter .25s var(--smooth),transform .3s var(--smooth)}

/* menu rows cascade in */
.dock-pop[data-open="true"] .dock-item{
  opacity:1;transform:none;
  transition:opacity .4s var(--smooth) calc(var(--i) * 40ms + 90ms),transform .75s var(--spring) calc(var(--i) * 40ms + 90ms),background-color .2s,color .2s}
.dock-pop[data-open="false"] .dock-item{opacity:0;transform:translate3d(0,8px,0);transition:none}

/* burger lines + ?/x swap */
.dock-line{transition:transform .65s var(--spring)}
.dock-swap{position:absolute;transition:transform .6s var(--spring),opacity .25s var(--smooth)}
.dock-swap[data-on="true"]{opacity:1;transform:rotate(0) scale(1)}
.dock-swap[data-on="false"]{opacity:0;transform:rotate(-90deg) scale(.4)}

/* ---------------- chat ---------------- */
@keyframes chat-in{
  from{opacity:0;transform:translate3d(var(--fx,0),16px,0) scale(.6)}
  to{opacity:1;transform:none}}
.chat-msg{animation:chat-in .65s var(--spring) both}
.chat-msg[data-role="user"]{transform-origin:100% 100%;--fx:18px}
.chat-msg[data-role="assistant"]{transform-origin:0 100%;--fx:-18px;animation-delay:.05s}

/* typing bubble grows into place and folds away, no hard cut */
.chat-typing{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .45s var(--smooth),opacity .25s var(--smooth)}
.chat-typing[data-on="true"]{grid-template-rows:1fr;opacity:1}
.chat-typing>div{min-height:0;overflow:hidden}
.chat-typing-bubble{transform:scale(.6);transform-origin:0 100%;transition:transform .6s var(--spring)}
.chat-typing[data-on="true"] .chat-typing-bubble{transform:none}
@keyframes chat-dot{0%,60%,100%{opacity:.35;transform:translate3d(0,0,0) scale(.85)}30%{opacity:1;transform:translate3d(0,-3px,0) scale(1)}}
.chat-dot{animation:chat-dot 1.2s ease-in-out infinite;animation-delay:calc(var(--d) * 150ms)}

/* suggestion chips stagger in when the window opens */
.chat-chip{opacity:0;transform:translate3d(0,10px,0) scale(.9);transition:none}
.dock-pop[data-open="true"] .chat-chip{
  opacity:1;transform:none;
  transition:opacity .4s var(--smooth) calc(var(--i) * 45ms + 160ms),transform .7s var(--spring) calc(var(--i) * 45ms + 160ms),border-color .2s,background-color .2s,color .2s}
.dock-pop[data-open="true"] .chat-chip:active{
  transform:scale(.94);transition-duration:.1s,.1s,.2s,.2s,.2s;transition-delay:0s,0s,0s,0s,0s}

/* send button: springs to life when there is text, arrow flies out and back */
.chat-send{transition:transform .5s var(--spring),opacity .25s var(--smooth)}
.chat-send:disabled{transform:scale(.88)}
.chat-send:not(:disabled):active{transform:scale(.86);transition-duration:.1s,.25s}
@keyframes chat-fly{
  0%{transform:none;opacity:1}
  45%{transform:translate3d(13px,-11px,0);opacity:0}
  46%{transform:translate3d(-13px,11px,0);opacity:0}
  100%{transform:none;opacity:1}}
.chat-fly{animation:chat-fly .5s var(--smooth)}

@media (prefers-reduced-motion: reduce){
  .dock-enter{opacity:1 !important}
  .dock-enter,.chat-msg,.chat-dot,.chat-fly{animation:none}
  .dock-btn,.dock-line,.dock-swap,.chat-send,.chat-typing,.chat-typing-bubble{transition:none !important}
  .dock-pop,.dock-pop .dock-item,.dock-pop .chat-chip{transition:opacity .2s linear !important;transform:none !important;filter:none !important}
}
`;

export default function BottomDock() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const dockRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen && !chatOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setChatOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setChatOpen(false);
      }
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, chatOpen]);

  const sendQuestion = (questionText: string, explicitAnswer?: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isTyping) return;

    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }

    const userId = nextIdRef.current++;
    const replyId = nextIdRef.current++;
    const answer = explicitAnswer ?? getAssistantReply(trimmed);

    setMessages((prev) => [
      ...prev,
      { id: userId, role: "user", text: trimmed },
    ]);
    setIsTyping(true);

    replyTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: replyId, role: "assistant", text: answer },
      ]);
      replyTimerRef.current = null;
    }, DOCK_CONTENT.typingDelayMs);
  };

  return (
    <div className="dock-root pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <style href="dock-motion" precedence="medium">
        {MOTION_CSS}
      </style>

      <div ref={dockRef} className="pointer-events-auto relative">
        <nav
          aria-label="Quick navigation"
          aria-hidden={!menuOpen}
          data-open={menuOpen}
          className="dock-pop absolute bottom-full left-1/2 mb-3 w-52 rounded-[28px] border border-black/[0.06] bg-white/82 p-2 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-200"
        >
          {DOCK_CONTENT.nav.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              style={{ "--i": i } as CSSProperties}
              className="dock-item block rounded-2xl px-3.5 py-2 text-sm text-neutral-700 hover:bg-black/[0.04] hover:text-neutral-950"
            >
              {item.label}
            </Link>
          ))}
          <div className="my-1 border-t border-black/[0.06]" />
          <Link
            href={DOCK_CONTENT.signIn.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            style={{ "--i": DOCK_CONTENT.nav.length } as CSSProperties}
            className="dock-item block rounded-2xl px-3.5 py-2 text-sm font-medium text-neutral-900 hover:bg-black/[0.04]"
          >
            {DOCK_CONTENT.signIn.label}
          </Link>
        </nav>

        <AskChatWindow
          open={chatOpen}
          messages={messages}
          isTyping={isTyping}
          onClose={() => setChatOpen(false)}
          onSendQuestion={sendQuestion}
        />

        <div className="dock-enter inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/80 p-2 shadow-[0_18px_46px_-10px_rgba(15,23,42,0.2),0_4px_12px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-200">
          <Link
            href={DOCK_CONTENT.cta.href}
            style={{ "--press": 0.96 } as CSSProperties}
            className="dock-btn ios-pill-cta inline-flex h-12 items-center rounded-full px-12 text-[15px] font-medium text-white hover:brightness-110"
          >
            {DOCK_CONTENT.cta.label}
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((v) => !v);
              setChatOpen(false);
            }}
            className="dock-btn grid size-12 cursor-pointer place-items-center rounded-full bg-white/95 text-neutral-800 shadow-[0_2px_8px_rgba(15,23,42,0.07),inset_0_0_0_1px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,1)] hover:bg-white"
          >
            <BurgerIcon open={menuOpen} />
          </button>

          <button
            type="button"
            aria-label={chatOpen ? "Close Ask Ordexe chat" : "Ask Ordexe"}
            aria-expanded={chatOpen}
            onClick={() => {
              setChatOpen((v) => !v);
              setMenuOpen(false);
            }}
            className="dock-btn grid size-12 cursor-pointer place-items-center rounded-full bg-white/95 text-[15px] font-medium text-neutral-800 shadow-[0_2px_8px_rgba(15,23,42,0.07),inset_0_0_0_1px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,1)] hover:bg-white"
          >
            {/* "?" turns into "x" while the chat is open */}
            <span
              aria-hidden
              className="relative grid size-full place-items-center"
            >
              <span className="dock-swap" data-on={!chatOpen}>
                ?
              </span>
              <span className="dock-swap" data-on={chatOpen}>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  className="size-3.5"
                >
                  <path d="M4 4l8 8M12 4 4 12" />
                </svg>
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative block size-4">
      <span
        className="dock-line absolute left-0 top-1/2 -mt-[0.75px] h-[1.5px] w-4 rounded-full bg-current"
        style={{ transform: open ? "rotate(45deg)" : "translateY(-3.5px)" }}
      />
      <span
        className="dock-line absolute left-0 top-1/2 -mt-[0.75px] h-[1.5px] w-4 rounded-full bg-current"
        style={{ transform: open ? "rotate(-45deg)" : "translateY(3.5px)" }}
      />
    </span>
  );
}
