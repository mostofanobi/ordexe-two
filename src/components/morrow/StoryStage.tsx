import {
  ORDEXE_BRAND,
  ORDEXE_FEATURES,
  ORDEXE_PROOF_STATS,
  ORDEXE_STEPS,
} from "@/data/morrow";
import { BTN_BASE } from "./constants";

export default function StoryStage() {
  return (
    <section className="story relative">
      <div className="stage sticky top-0 h-[100svh] overflow-hidden [&>*]:absolute [&>*]:pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        {/* Hero */}
        <div className="hero inset-0 text-center [--top:max(76px,11svh)] min-[820px]:[--top:clamp(76px,10svh,116px)]">
          <h1 className="absolute inset-x-0 top-[var(--top)] px-[var(--edge)] font-serif text-[clamp(32px,8.5vw,44px)] min-[820px]:text-[length:var(--title)] font-normal leading-[1.04] tracking-[-0.04em] text-white [text-wrap:balance]">
            <span className="block">{ORDEXE_BRAND.heroLine1}</span>
            <span className="block">
              {ORDEXE_BRAND.heroLine2}{" "}
              <em className="italic">{ORDEXE_BRAND.heroItalic}</em>
            </span>
          </h1>
          <div className="offer absolute inset-x-[var(--edge)] min-[820px]:inset-x-auto min-[820px]:left-1/2 top-[calc(var(--top)+3.3*clamp(32px,8.5vw,44px)+12px)] min-[820px]:top-[calc(var(--top)+2.08*var(--title)+min(18px,2svh))] min-[820px]:w-[540px] min-[820px]:-translate-x-1/2 text-white">
            <p className="text-[15px] min-[820px]:text-[17px] text-[rgba(255,255,255,0.88)] [text-wrap:balance]">
              {ORDEXE_BRAND.heroSubheading}
            </p>
            <div className="mt-[18px] min-[820px]:mt-[min(24px,2.6svh)] min-[820px]:mb-[min(14px,1.6svh)] flex items-center justify-center gap-[24px]">
              <a
                className={`${BTN_BASE} bg-white text-[#0844a8] hover:bg-[#e7f3ff]`}
                href="#pricing"
              >
                {ORDEXE_BRAND.heroPrimaryCta}
              </a>
              <a
                className="link hidden min-[820px]:inline py-[4px] text-[15px] font-medium text-white"
                href="#how"
              >
                {ORDEXE_BRAND.heroSecondaryCta}
              </a>
            </div>
            <small className="hidden min-[820px]:inline text-[14px] leading-[1.5] text-[rgba(255,255,255,0.78)]">
              {ORDEXE_BRAND.heroNote}
            </small>
          </div>
          <dl className="proof absolute inset-x-[var(--edge)] bottom-[max(18px,2.6svh)] min-[820px]:bottom-[clamp(24px,4.4svh,42px)] flex justify-between text-left">
            {ORDEXE_PROOF_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={[
                  "flex min-[820px]:block items-baseline gap-[7px]",
                  idx >= 2 ? "hidden min-[820px]:block" : "",
                  idx === 1 ? "min-[820px]:mr-auto min-[820px]:w-[150px]" : "",
                  idx === 2 ? "min-[820px]:ml-auto min-[820px]:w-[150px]" : "",
                  idx === 0 ? "min-[820px]:w-[150px]" : "",
                ].join(" ")}
              >
                <dt className="mb-0 min-[820px]:mb-[7px] font-serif text-[21px] min-[820px]:text-[32px] font-normal leading-none tracking-[-0.03em] whitespace-nowrap">
                  {stat.value}
                </dt>
                <dd className="m-0 text-[13px] min-[820px]:text-[14px] whitespace-nowrap">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Split statement */}
        <p className="tonight inset-x-[var(--edge)] top-[var(--slot)] min-[820px]:inset-0 text-center min-[820px]:text-left font-serif text-[length:var(--statement)] font-normal leading-[1.1] min-[820px]:leading-[1.2] tracking-[-0.036em] text-snow whitespace-nowrap">
          <span className="block min-[820px]:absolute min-[820px]:top-[calc(50%-0.6em)] min-[820px]:right-[calc(50%+var(--beside))] min-[820px]:overflow-clip min-[820px]:px-[clamp(26px,3vw,48px)]">
            {ORDEXE_BRAND.splitLeft}
          </span>{" "}
          <span className="block min-[820px]:absolute min-[820px]:top-[calc(50%-0.6em)] min-[820px]:left-[calc(50%+var(--beside))] min-[820px]:overflow-clip min-[820px]:px-[clamp(26px,3vw,48px)]">
            {ORDEXE_BRAND.splitRight}
          </span>
        </p>

        {/* Features opening */}
        <div className="opening inset-x-[var(--edge)] top-[var(--slot)] min-[820px]:inset-x-auto min-[820px]:left-[var(--edge)] min-[820px]:top-1/2 min-[820px]:w-[calc(6*var(--col)+120px)] text-center min-[820px]:text-left text-snow min-[820px]:-translate-y-1/2">
          <p className="label hidden min-[820px]:block mb-[18px] text-[14px] leading-[1.5]">
            Features
          </p>
          <h2 className="min-[820px]:max-w-[11em] font-serif text-[length:var(--heading)] font-normal leading-[1.06] tracking-[-0.032em] [text-wrap:balance]">
            {ORDEXE_BRAND.featuresHeading}
          </h2>
          <p className="lead mx-auto mt-[10px] min-[820px]:mx-0 min-[820px]:mt-[20px] max-w-[21em] text-[15px] min-[820px]:text-[17px] text-[rgba(243,247,251,0.84)]">
            {ORDEXE_BRAND.featuresLead}
          </p>
        </div>

        {/* 6 interactive features accordion */}
        <div className="features inset-x-[var(--edge)] top-[var(--slot)] min-[820px]:inset-x-auto min-[820px]:left-[var(--edge)] min-[820px]:top-[calc(50%-(6*var(--row)+var(--open))/2)] min-[820px]:h-[calc(6*var(--row)+var(--open))] min-[820px]:w-[calc(5*var(--col)+96px)] min-[820px]:max-w-[460px] text-center min-[820px]:text-left text-snow border-0 min-[820px]:border-b min-[820px]:border-[rgba(243,247,251,0.18)] [--row:clamp(50px,7.2svh,66px)]">
          {ORDEXE_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="absolute inset-x-0 top-0 min-[820px]:relative min-[820px]:inset-auto min-[820px]:h-[var(--row)] border-0 min-[820px]:border-t min-[820px]:border-[rgba(243,247,251,0.18)]"
            >
              <h3 className="font-serif text-[24px] min-[820px]:text-[25px] font-normal leading-[30px] min-[820px]:leading-[var(--row)] tracking-[-0.018em] whitespace-nowrap">
                <button
                  type="button"
                  className="block w-full border-0 bg-transparent p-0 text-center min-[820px]:text-left tracking-inherit cursor-pointer"
                >
                  {feature.title}
                </button>
              </h3>
              <p className="static mx-auto mt-[6px] max-w-[23em] p-0 [text-wrap:balance] min-[820px]:absolute min-[820px]:top-[calc(var(--row)-6px)] min-[820px]:left-0 min-[820px]:m-0 min-[820px]:max-w-[25em] min-[820px]:pb-[26px] text-[rgba(243,247,251,0.84)]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Steps opening act (mirrors Features opening, positioned on right of left-docked phone) */}
        <div className="how-opening inset-0 flex items-center justify-center px-[var(--edge)] text-center min-[820px]:text-left text-ink">
          <div className="mx-auto w-full max-w-[960px] flex flex-col min-[820px]:items-end">
            <div className="w-full min-[820px]:w-[min(430px,46%)]">
              <p className="label hidden min-[820px]:block mb-[16px] text-[14px] leading-[1.5] text-soft">
                How it works
              </p>
              <h2 className="font-serif text-[length:var(--heading)] font-normal leading-[1.06] tracking-[-0.032em] text-ink [text-wrap:balance]">
                {ORDEXE_BRAND.stepsHeading}
              </h2>
              <p className="lead mx-auto mt-[12px] min-[820px]:mx-0 min-[820px]:mt-[18px] max-w-[22em] text-[15px] min-[820px]:text-[17px] leading-[1.5] text-soft [text-wrap:balance]">
                Launch your storefront, add products, and receive orders right in WhatsApp.
              </p>
            </div>
          </div>
        </div>

        {/* Mirrored Features list: only the 3 clean steps appear after the title fades out */}
        <div className="how inset-0 flex items-center justify-center px-[var(--edge)] text-center min-[820px]:text-left text-ink">
          <div className="mx-auto w-full max-w-[960px] flex flex-col min-[820px]:items-end">
            <div className="w-full min-[820px]:w-[min(430px,46%)]">
              <ol className="border-b border-[rgba(10,22,40,0.12)] text-left">
                {ORDEXE_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="step-row group/step border-t border-[rgba(10,22,40,0.12)] py-[18px] min-[820px]:py-[22px] transition-opacity duration-500 min-[820px]:opacity-[0.42]"
                  >
                    <div className="flex items-baseline justify-between gap-[14px]">
                      <h3 className="flex items-baseline gap-[12px] font-serif text-[25px] min-[820px]:text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                        <span className="font-sans text-[12px] font-medium tracking-[0.04em] text-[#1877f2]">
                          0{step.number}
                        </span>
                        {step.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#1877f2]/20 transition-colors duration-400 group-[.now]/step:bg-[#1877f2]"
                      />
                    </div>
                    <p className="max-h-0 overflow-hidden pl-[28px] text-[15px] leading-[1.55] text-soft opacity-0 transition-[max-height,margin,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-[.now]/step:mt-[10px] group-[.now]/step:max-h-[120px] group-[.now]/step:opacity-100 [text-wrap:balance]">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
      <i className="mark absolute left-0" id="features" />
      <i className="mark absolute left-0" id="how" />
    </section>
  );
}
