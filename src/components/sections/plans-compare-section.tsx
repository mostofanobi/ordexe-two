"use client";

import { useRef, type CSSProperties } from "react";
import { PRICING_CONTENT } from "@/data/landing";
import { makeSpring, useDownwardReveal } from "@/lib/motion";

type Cell = boolean | string;
type Row = { label: string; free: Cell; pro: Cell };
type Group = { title: string; rows: Row[] };

const COMPARE_ROWS: Group[] = [
  {
    title: "Catalog",
    rows: [
      { label: "Unlimited products", free: true, pro: true },
      { label: "Images per product", free: "1", pro: "Unlimited" },
      { label: "Variant images", free: false, pro: true },
      { label: "CSV import", free: true, pro: true },
      { label: "CSV export", free: false, pro: true },
    ],
  },
  {
    title: "Orders & delivery",
    rows: [{ label: "Orders per month", free: "30", pro: "Unlimited" }],
  },
  {
    title: "Storefront & brand",
    rows: [
      { label: "Remove Ordexe branding", free: false, pro: false },
      { label: "SEO settings", free: true, pro: true },
      { label: "Remove SEO branding", free: false, pro: true },
    ],
  },
  {
    title: "Team & stores",
    rows: [
      { label: "Staff accounts", free: "1", pro: "1" },
      { label: "Multiple stores", free: false, pro: true },
    ],
  },
  {
    title: "Support",
    rows: [
      { label: "Priority support", free: false, pro: true },
      { label: "Dedicated support", free: false, pro: false },
    ],
  },
];

const COMPARE_CSS = `
.cmp-root{--smooth:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.45,.64,1)}
@supports (transition-timing-function: linear(0, 1)){.cmp-root{--spring:${makeSpring(0.58, 11.5)}}}
.cmp-stage{perspective:1400px}

.cmp-copy{
  opacity:0;transform:translate3d(0,22px,0);filter:blur(8px);
  transition:opacity .3s var(--smooth),transform .4s var(--smooth),filter .3s var(--smooth)}
.cmp-tray{
  opacity:0;transform:translate3d(0,48px,0) rotateX(6deg) scale(.96);transform-origin:50% 100%;
  transition:opacity .35s var(--smooth),transform .45s var(--smooth)}
.cmp-cell{
  opacity:0;transform:translate3d(0,10px,0);
  transition:opacity .25s var(--smooth),transform .3s var(--smooth)}

.cmp-root[data-in="true"] .cmp-copy{
  opacity:1;transform:none;filter:blur(0);
  transition:opacity .6s var(--smooth) calc(var(--d) * 1ms),filter .7s var(--smooth) calc(var(--d) * 1ms),transform .95s var(--spring) calc(var(--d) * 1ms)}
.cmp-root[data-in="true"] .cmp-tray{
  opacity:1;transform:none;
  transition:opacity .6s var(--smooth) .1s,transform 1.05s var(--spring) .1s}
.cmp-root[data-in="true"] .cmp-cell{
  opacity:1;transform:none;
  transition:opacity .5s var(--smooth) calc(var(--c) * 1ms),transform .8s var(--spring) calc(var(--c) * 1ms)}

@media (prefers-reduced-motion: reduce){
  .cmp-copy,.cmp-tray,.cmp-cell{
    opacity:1 !important;transform:none !important;filter:none !important;transition:none !important}
}
`;

export default function PplansCompareSection() {
  const rootRef = useRef<HTMLElement>(null);
  useDownwardReveal(rootRef);

  const [free, pro] = PRICING_CONTENT.plans;

  let n = 0;
  const c = (): CSSProperties =>
    ({ "--c": 180 + Math.min(n++, 24) * 28 }) as CSSProperties;

  return (
    <section
      id="compare-plans"
      ref={rootRef}
      className="cmp-root relative overflow-hidden px-4 py-16"
    >
      <style href="compare-motion" precedence="medium">
        {COMPARE_CSS}
      </style>

      <div className="cmp-stage relative mx-auto max-w-4xl">
        <div className="text-center">
          <h2
            className="cmp-copy text-3xl font-light tracking-tight lg:text-5xl"
            style={{ "--d": 0 } as CSSProperties}
          >
            Compare plans
          </h2>
          <p
            className="cmp-copy mx-auto mt-4 max-w-md text-sm text-neutral-500"
            style={{ "--d": 90 } as CSSProperties}
          >
            Everything in Free and Pro, side by side.
          </p>
        </div>

        <div className="cmp-tray ios-tray mt-10 rounded-[40px] p-2">
          <div className="relative grid grid-cols-[1fr_88px_88px] rounded-[32px] px-2 py-2 sm:grid-cols-[1fr_140px_140px] sm:px-4">
            {/* Pro column highlight: one glass block, absolutely placed so grid flow is untouched */}
            <div
              aria-hidden
              className="ios-surface pointer-events-none absolute bottom-0 right-2 top-0 w-[88px] rounded-[28px] sm:right-4 sm:w-[140px]"
            />

            {/* header */}
            <div className="cmp-cell relative p-4" style={c()} />
            <div
              className="cmp-cell relative p-4 text-center text-base font-medium text-neutral-950"
              style={c()}
            >
              {free.name}
            </div>
            <div
              className="cmp-cell relative p-4 text-center text-base font-medium text-neutral-950"
              style={c()}
            >
              {pro.name}
            </div>

            {COMPARE_ROWS.map((group) => (
              <GroupRows key={group.title} group={group} c={c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GroupRows({ group, c }: { group: Group; c: () => CSSProperties }) {
  const base =
    "cmp-cell relative flex items-center border-t border-neutral-900/5 px-4 py-3.5 text-sm";
  return (
    <>
      <div
        className="cmp-cell relative col-span-3 px-4 pb-2 pt-6 text-xs font-semibold uppercase tracking-wider text-neutral-400"
        style={c()}
      >
        {group.title}
      </div>
      {group.rows.map((row) => (
        <RowCells key={row.label} row={row} base={base} c={c} />
      ))}
    </>
  );
}

function RowCells({
  row,
  base,
  c,
}: {
  row: Row;
  base: string;
  c: () => CSSProperties;
}) {
  return (
    <>
      <div className={`${base} text-neutral-700`} style={c()}>
        {row.label}
      </div>
      <div className={`${base} justify-center text-neutral-600`} style={c()}>
        <Value value={row.free} />
      </div>
      <div
        className={`${base} justify-center font-medium text-neutral-950`}
        style={c()}
      >
        <Value value={row.pro} />
      </div>
    </>
  );
}

function Value({ value }: { value: Cell }) {
  if (value === true) return <CheckIcon />;
  if (value === false) return <MinusIcon />;
  return <span className="text-center">{value}</span>;
}

function CheckIcon() {
  return (
    <svg
      role="img"
      aria-label="Included"
      viewBox="0 0 24 24"
      className="size-4 text-neutral-900"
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

function MinusIcon() {
  return (
    <svg
      role="img"
      aria-label="Not included"
      viewBox="0 0 24 24"
      className="size-4 text-neutral-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M6 12h12" />
    </svg>
  );
}
