"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import {
  OverlayScrollbarsComponent,
  type OverlayScrollbarsComponentRef,
} from "overlayscrollbars-react";
import BrandMark from "@/components/ui/brand-mark";
import { DOCK_CONTENT, FAQ_CONTENT } from "@/data/landing";
import type { ChatMessage } from "@/types/landing";

/* The animation classes (dock-pop, chat-msg, chat-typing, chat-chip, chat-send…)
   live in the <style> inside BottomDock, so render this inside it. */

type AskChatWindowProps = {
  open: boolean;
  messages: ChatMessage[];
  isTyping: boolean;
  onClose: () => void;
  onSendQuestion: (question: string, explicitAnswer?: string) => void;
};

export default function AskChatWindow({
  open,
  messages,
  isTyping,
  onClose,
  onSendQuestion,
}: AskChatWindowProps) {
  const [input, setInput] = useState("");
  const [sendPulse, setSendPulse] = useState(0); // bumps on every send → arrow flies out and back
  const inputRef = useRef<HTMLInputElement>(null);
  const osRef = useRef<OverlayScrollbarsComponentRef>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  useEffect(() => {
    if (!open || (messages.length === 0 && !isTyping)) return;

    const toEnd = () => {
      const viewport = osRef.current?.osInstance()?.elements().viewport;
      if (viewport) {
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
      } else {
        scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    };

    toEnd();
    // the typing bubble and new messages grow for ~0.5s, so scroll once more at the end
    const id = window.setTimeout(toEnd, 480);
    return () => window.clearTimeout(id);
  }, [messages, isTyping, open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    onSendQuestion(input);
    setInput("");
    setSendPulse((n) => n + 1);
  };

  return (
    <section
      data-lenis-prevent
      data-open={open}
      aria-label={DOCK_CONTENT.chatTitle}
      aria-hidden={!open}
      className="dock-pop absolute bottom-full left-1/2 mb-3 flex w-[min(calc(100vw-2rem),400px)] flex-col overflow-hidden rounded-[32px] border border-black/[0.06] bg-white/88 shadow-[0_28px_68px_-16px_rgba(15,23,42,0.26),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-200"
    >
      <div className="flex items-center justify-between px-5 pb-3 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-neutral-950 text-white">
            <BrandMark className="size-3.5" />
          </span>
          <span className="text-sm font-medium tracking-tight text-neutral-900">
            {DOCK_CONTENT.chatTitle}
          </span>
        </div>
        <button
          type="button"
          aria-label="Close chat"
          tabIndex={open ? 0 : -1}
          onClick={onClose}
          className="dock-btn grid size-8 cursor-pointer place-items-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
        >
          <CloseIcon />
        </button>
      </div>

      <OverlayScrollbarsComponent
        ref={osRef}
        defer
        options={{
          scrollbars: {
            theme: "os-theme-dark",
            autoHide: "scroll",
            autoHideDelay: 700,
            clickScroll: true,
          },
          overflow: {
            x: "hidden",
            y: "scroll",
          },
        }}
        className="h-[260px] overscroll-contain sm:h-[290px]"
      >
        <div className="px-5 py-2">
          {messages.map((msg) => (
            <div
              key={msg.id}
              data-role={msg.role}
              className={`chat-msg flex pb-3 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  msg.role === "user"
                    ? "rounded-br-md bg-neutral-950 text-white"
                    : "rounded-bl-md bg-neutral-100 text-neutral-800"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* always mounted, so it can grow in and fold away smoothly */}
          <div
            className="chat-typing"
            data-on={isTyping}
            aria-hidden={!isTyping}
          >
            <div>
              <div className="flex justify-start pb-3">
                <div
                  aria-label="Ordexe is typing"
                  className="chat-typing-bubble inline-flex items-center gap-1 rounded-2xl rounded-bl-md bg-neutral-100 px-3.5 py-3"
                >
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      style={{ "--d": d } as CSSProperties}
                      className="chat-dot size-1.5 rounded-full bg-neutral-400"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div ref={scrollEndRef} />
        </div>
      </OverlayScrollbarsComponent>

      <div className="px-4 pb-4 pt-2">
        <div className="flex gap-2 overflow-x-auto pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FAQ_CONTENT.items.map((item, i) => (
            <button
              key={item.shortQuestion}
              type="button"
              tabIndex={open ? 0 : -1}
              disabled={isTyping}
              onClick={() => onSendQuestion(item.shortQuestion, item.answer)}
              style={{ "--i": i } as CSSProperties}
              className="chat-chip shrink-0 cursor-pointer rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-950 disabled:cursor-default disabled:opacity-60"
            >
              {item.shortQuestion}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            tabIndex={open ? 0 : -1}
            onChange={(e) => setInput(e.target.value)}
            placeholder={DOCK_CONTENT.chatPlaceholder}
            className="h-11 min-w-0 flex-1 rounded-full border-2 border-neutral-200 bg-white px-4 text-sm text-neutral-900 placeholder:text-neutral-400 transition-[border-color,box-shadow] duration-200 focus:border-neutral-800/85 focus:shadow-[0_0_0_4px_rgba(23,23,23,0.06)] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            tabIndex={open ? 0 : -1}
            disabled={!input.trim() || isTyping}
            className="chat-send grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-neutral-950 text-white hover:opacity-85 disabled:cursor-default disabled:opacity-40"
          >
            <span key={sendPulse} className={sendPulse ? "chat-fly" : ""}>
              <SendArrowIcon />
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className="size-3.5"
    >
      <path d="M4 4l8 8M12 4 4 12" />
    </svg>
  );
}

function SendArrowIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" />
    </svg>
  );
}
