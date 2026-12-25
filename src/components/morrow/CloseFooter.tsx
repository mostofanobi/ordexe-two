import { ORDEXE_BRAND } from "@/data/morrow";
import { BTN_BASE } from "./constants";

export default function CloseFooter() {
  return (
    <section className="close relative overflow-x-clip bg-white">
      {/* Organic aveen.co-inspired electric royal-blue aura fading softly into white (no straight edge) */}
      <div className="relative flex min-h-[86svh] min-[820px]:min-h-[100svh] flex-col items-center justify-center overflow-hidden px-[var(--edge)] py-[220px] text-center">
        {/* Pure overlapping radial blooms (zero linear mask = zero straight line!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: [
              // Classic Facebook Blue #1877F2 / #0866FF center core spanning generously tall & wide
              "radial-gradient(76% 48% at 50% 50%, rgba(8, 102, 255, 0.96) 0%, rgba(24, 119, 242, 0.72) 48%, rgba(54, 141, 255, 0.24) 76%, rgba(255, 255, 255, 0) 99%)",
              // Left lobe gently balanced near center line
              "radial-gradient(62% 45% at 14% 48%, rgba(24, 119, 242, 0.88) 0%, rgba(36, 128, 250, 0.44) 52%, rgba(255, 255, 255, 0) 96%)",
              // Right lobe gently balanced near center line
              "radial-gradient(64% 46% at 86% 52%, rgba(54, 141, 255, 0.86) 0%, rgba(24, 119, 242, 0.42) 52%, rgba(255, 255, 255, 0) 96%)",
              // Subtle upper-right sky blue lift for gentle non-straight contour
              "radial-gradient(56% 36% at 66% 44%, rgba(79, 159, 255, 0.40) 0%, rgba(255, 255, 255, 0) 94%)",
              // Subtle lower-left Facebook azure dip for gentle non-straight contour
              "radial-gradient(56% 36% at 32% 56%, rgba(45, 136, 255, 0.38) 0%, rgba(255, 255, 255, 0) 94%)",
            ].join(", "),
          }}
        />
        {/* Full-width / full-height crisp white drafting hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-85"
        >
          <div className="absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-[rgba(255,255,255,0.22)]" />
          <div className="absolute inset-y-0 left-[calc(50%-175px)] w-[1px] bg-[rgba(255,255,255,0.22)]" />
          <div className="absolute inset-y-0 left-[calc(50%+175px)] w-[1px] bg-[rgba(255,255,255,0.22)]" />
        </div>

        {/* Centered hero-matched overlapping circles + hatching in crisp white */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-85"
          viewBox="0 0 620 620"
          fill="none"
        >
          <defs>
            <pattern
              id="cta-hatch"
              width="7"
              height="7"
              patternTransform="rotate(35)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="7"
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="cta-hatch-mask" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="0.95" />
              <stop offset="68%" stopColor="white" stopOpacity="0.38" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="cta-soft-mask">
              <circle cx="310" cy="310" r="240" fill="url(#cta-hatch-mask)" />
            </mask>
          </defs>
          <circle
            cx="310"
            cy="310"
            r="220"
            fill="url(#cta-hatch)"
            mask="url(#cta-soft-mask)"
          />
          <circle
            cx="310"
            cy="245"
            r="175"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />
          <circle
            cx="310"
            cy="375"
            r="175"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />
        </svg>

        {/* Clean centered CTA copy */}
        <div className="relative z-10 flex w-full max-w-[560px] flex-col items-center">
          <h2 className="font-serif text-[length:var(--heading)] font-normal leading-[1.06] tracking-[-0.032em] text-white text-balance italic">
            {ORDEXE_BRAND.closeHeading}
          </h2>
          <p className="mx-auto mt-[14px] max-w-[38ch] text-[15px] min-[820px]:text-[17px] leading-[1.55] text-[rgba(255,255,255,0.92)] [text-wrap:balance]">
            {ORDEXE_BRAND.closeLead}
          </p>
          <a
            className={`${BTN_BASE} mt-[26px] bg-white text-[#0844a8] shadow-[0_10px_30px_-8px_rgba(8,68,168,0.38)] hover:bg-[#e7f3ff]`}
            href="#pricing"
          >
            {ORDEXE_BRAND.closeCta}
          </a>
        </div>
      </div>

      {/* Clean minimal footer sitting on pure white */}
      <footer className="relative grid grid-cols-1 min-[820px]:grid-cols-[1fr_auto_1fr] items-baseline justify-items-center min-[820px]:justify-items-start gap-y-[6px] bg-white px-[var(--edge)] py-[28px] min-[820px]:py-[32px] text-[13px] min-[820px]:text-[14px] text-soft">
        <a
          className="name mb-[4px] min-[820px]:mb-0 font-serif text-[22px] min-[820px]:text-[24px] leading-none tracking-[-0.035em] text-ink"
          href="#top"
        >
          {ORDEXE_BRAND.name}
        </a>
        <span className="min-[820px]:justify-self-center">
          {ORDEXE_BRAND.copyright}
        </span>
        <span className="justify-self-center min-[820px]:justify-self-end">
          Made with{" "}
          <svg
            viewBox="0 0 14 13"
            role="img"
            aria-label="love"
            className="mx-[1px] inline w-[12px] fill-current align-[-1px]"
          >
            <path d="M7 12.600 1.200 6.900A3.600 3.600 0 0 1 6.300 1.800L7 2.500l.7-.7a3.600 3.600 0 0 1 5.100 5.100z" />
          </svg>{" "}
          for F-commerce
        </span>
      </footer>
    </section>
  );
}
