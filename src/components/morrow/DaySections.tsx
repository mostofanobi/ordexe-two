import {
  ORDEXE_FAQ_ITEMS,
  ORDEXE_FEATURED_TESTIMONIAL,
  ORDEXE_PAIR_TESTIMONIALS,
} from "@/data/morrow";
import PricingSection from "./PricingSection";

export default function DaySections() {
  return (
    <div className="day relative bg-day">
      {/* Testimonials */}
      <section className="voices relative -top-[30svh] -mb-[30svh] block min-[820px]:grid min-[820px]:grid-cols-12 min-[820px]:gap-x-[24px] min-[820px]:items-baseline px-[var(--edge)] pt-[7svh]">
        <p className="label hidden min-[820px]:block min-[820px]:col-[1/3] text-[14px] leading-[1.5] text-soft">
          Testimonials
        </p>
        <h2 className="min-[820px]:col-[3/13] text-[17px] leading-[1.4] font-medium tracking-[-0.008em]">
          Loved by F-commerce sellers
        </h2>
        <blockquote className="loud min-[820px]:col-[3/12] mt-[32px] mb-[22px] min-[820px]:mt-[72px] min-[820px]:mb-[36px] font-serif text-[length:var(--statement)] font-normal leading-[1.12] min-[820px]:leading-[1.1] tracking-[-0.036em] [text-wrap:balance]">
          {ORDEXE_FEATURED_TESTIMONIAL.quote}
        </blockquote>
        <p className="who min-[820px]:col-[3/13] text-[15px] leading-[1.5]">
          <b className="block font-medium">{ORDEXE_FEATURED_TESTIMONIAL.name}</b>
          <span className="text-soft">{ORDEXE_FEATURED_TESTIMONIAL.role}</span>
        </p>
        <div className="pair min-[820px]:col-[3/13] mt-[60px] min-[820px]:mt-[104px] grid grid-cols-1 min-[820px]:grid-cols-2 gap-y-[36px] min-[820px]:gap-x-[24px]">
          {ORDEXE_PAIR_TESTIMONIALS.map((item) => (
            <div key={item.name}>
              <blockquote className="mb-[14px] min-[820px]:mb-[18px] max-w-[22em] text-[16px] min-[820px]:text-[17px]">
                {item.quote}
              </blockquote>
              <p className="who text-[15px] leading-[1.5]">
                <b className="block font-medium">{item.name}</b>
                <span className="text-soft">{item.role}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <PricingSection />

      {/* FAQ */}
      <section
        className="faq block min-[820px]:grid min-[820px]:grid-cols-12 min-[820px]:gap-x-[24px] min-[820px]:items-baseline px-[var(--edge)] py-[104px] min-[820px]:pt-[180px] min-[820px]:pb-[160px]"
        id="faq"
      >
        <p className="label hidden min-[820px]:block min-[820px]:col-[1/3] text-[14px] leading-[1.5] text-soft">
          FAQ
        </p>
        <h2 className="min-[820px]:col-[3/13] font-serif text-[length:var(--heading)] font-normal leading-[1.06] tracking-[-0.032em] [text-wrap:balance]">
          Frequently asked questions
        </h2>
        <div className="list min-[820px]:col-[3/13] mt-[26px] min-[820px]:mt-[48px] border-b border-line">
          {ORDEXE_FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              name="faq"
              open={idx === 0}
              className="border-t border-line"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-[20px] py-[18px] min-[820px]:py-[22px] text-[15px] min-[820px]:text-[17px] leading-[1.4] font-medium tracking-[-0.008em]">
                {item.question}
              </summary>
              <p className="max-w-[40em] pb-[22px] min-[820px]:pb-[26px] text-soft">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
