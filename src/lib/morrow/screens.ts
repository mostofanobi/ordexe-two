export const find = <T extends Element = HTMLElement>(
  selector: string,
  from: ParentNode = document,
): T | null => from.querySelector<T>(selector);

export const findAll = <T extends Element = HTMLElement>(
  selector: string,
  from: ParentNode = document,
): T[] => Array.from(from.querySelectorAll<T>(selector));

export const clamp = (value: number, low = 0, high = 1) =>
  Math.min(high, Math.max(low, value));

export const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

export const ease = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

const dayStart = 9 * 60;
const orderFlow: Array<[keyof typeof lanes, number]> = [
  ["confirmed", 18],
  ["delivered", 32],
  ["confirmed", 24],
  ["packing", 14],
  ["confirmed", 26],
  ["delivered", 36],
  ["confirmed", 20],
  ["packing", 16],
  ["new", 8],
  ["confirmed", 30],
  ["delivered", 22],
  ["confirmed", 28],
  ["packing", 20],
  ["confirmed", 34],
  ["delivered", 14],
  ["confirmed", 26],
  ["packing", 24],
  ["new", 10],
  ["confirmed", 28],
  ["packing", 22],
  ["confirmed", 16],
];
const total = orderFlow.reduce((sum, [, minutes]) => sum + minutes, 0);
const lanes = { new: 14, packing: 92, confirmed: 170, delivered: 248 } as const;

function clock(minutes: number): [string, string] {
  const now = (Math.round(minutes) + 1440) % 1440;
  const hour = Math.floor(now / 60);
  return [
    `${hour % 12 || 12}:${String(now % 60).padStart(2, "0")}`,
    hour < 12 ? "AM" : "PM",
  ];
}

function stagePath(width: number): string {
  let time = 0;
  let path = "";
  let last: number | null = null;
  orderFlow.forEach(([stage, minutes], index) => {
    const left = (time / total) * width;
    const right = ((time + minutes) / total) * width;
    const y = lanes[stage];
    if (last === null) {
      path += `M${left.toFixed(1)} ${y}`;
    } else {
      const way = Math.sign(y - last);
      const bend = 5;
      path += `L${(left - bend).toFixed(1)} ${last}Q${left.toFixed(1)} ${last} ${left.toFixed(1)} ${last + way * bend}L${left.toFixed(1)} ${y - way * bend}Q${left.toFixed(1)} ${y} ${(left + bend).toFixed(1)} ${y}`;
    }
    if (index === orderFlow.length - 1) path += `L${right.toFixed(1)} ${y}`;
    last = y;
    time += minutes;
  });
  return path;
}

const stageChart = (id: string, width = 284) => `
  <svg class="stages" viewBox="0 0 354 272">
    <defs><linearGradient id="${id}" x1="0" y1="${lanes.new}" x2="0" y2="${lanes.delivered}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#93c5fd"/><stop offset=".34" stop-color="#dbeafe"/><stop offset=".67" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs>
    ${Object.entries({ New: 14, Pack: 92, Confirm: 170, Done: 248 })
      .map(
        ([name, y]) =>
          `<text x="0" y="${y + 5}">${name}</text><path class="lane" d="M62 ${y + 0.5}H354"/>`,
      )
      .join("")}
    <g transform="translate(68 0)"><path class="trace" pathLength="1" stroke="url(#${id})" d="${stagePath(width)}"/><circle r="6" cx="-400" fill="#fff"/></g>
  </svg>`;

const lockSvg = `<svg viewBox="0 0 40 48"><path d="M10 32V14a10 10 0 0 1 20 0v8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><rect x="3" y="20" width="34" height="26" rx="8" fill="currentColor"/></svg>`;
const pauseSvg = `<svg viewBox="0 0 30 34"><rect x="3" y="2" width="8" height="30" rx="2.5" fill="currentColor"/><rect x="19" y="2" width="8" height="30" rx="2.5" fill="currentColor"/></svg>`;
const skipSvg = (way: number) =>
  `<svg viewBox="0 0 40 26" style="transform:scaleX(${way})"><path d="M2 3.5v19c0 1.6 1.7 2.5 3 1.6l14-9.5c1.2-.8 1.2-2.4 0-3.2L5 1.9C3.7 1 2 1.9 2 3.5zM21 3.5v19c0 1.6 1.7 2.5 3 1.6l14-9.5c1.2-.8 1.2-2.4 0-3.2L24 1.9c-1.3-.9-3 0-3 1.6z" fill="currentColor"/></svg>`;

const week: Array<[string, number, number]> = [
  ["Wed", 7.2, 3],
  ["Thu", 6.7, 8],
  ["Fri", 7.9, 13],
  ["Sat", 7.1, 21],
  ["Sun", 8.2, 34],
  ["Mon", 7.6, 5],
  ["Tue", 7.8, 1],
];

function ridge(hours: number, seed: number, width = 290, height = 78): string {
  const points: Array<[number, number]> = [];
  for (let i = 0; i <= 90; i++) {
    const t = i / 90;
    const span = hours / 8.2;
    const inside = ease(0, 0.1, t) * (1 - ease(span - 0.12, span, t));
    const wave =
      0.5 - 0.5 * Math.cos(t * Math.PI * 2 * (4.2 + (seed % 3) * 0.3) + seed * 0.4);
    const deep =
      wave * mix(1, 0.42, t) + 0.16 * (0.5 - 0.5 * Math.cos(t * 37 + seed));
    points.push([t * width, height - inside * deep * height * 0.86]);
  }
  return points
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join("");
}

const wheelRow = (values: Array<string | number>) =>
  `<div>${values.map((value) => `<span>${value}</span>`).join("")}</div>`;

const views: Record<string, string> = {
  tracking: `<h4>WhatsApp orders</h4><p class="dim">9:00 AM to 11:00 PM</p>${stageChart("calm")}
    <p class="big">24</p><p class="dim">orders today</p>
    <div class="trio"><p><b>18</b>Confirmed</p><p><b>4</b>Packing</p><p><b>2</b>Delivered</p></div>`,
  waking: `<h4>Delivery zones</h4><p class="dim">Choose area &amp; charge</p>
    <div class="picker"><i></i>${wheelRow(["Dhaka", "Sylhet", "Khulna", "Raj", "Ctg"])}${wheelRow(["৳60", "৳80", "৳90", "৳100", "৳110", "৳120", "৳130", "৳150"])}${wheelRow(["COD", "Pick"])}</div>
    <div class="group"><p><span>Inside Dhaka</span><b>৳60</b></p><p><span>Outside Dhaka</span><b>৳120</b></p><p><span>Free delivery</span><b>৳2,000+</b></p></div>
    <p class="foot">Calculated automatically inside the WhatsApp checkout message.</p>`,
  weekly: `<h4>This week</h4><p class="dim">Average ৳18,400 daily</p>
    <svg class="ridges" viewBox="0 0 354 540">${week
      .map(
        ([day, hours, seed], i) =>
          `<g transform="translate(0 ${i * 74})"><text x="0" y="92">${day}</text><path class="${i === 6 ? "now" : ""}" transform="translate(64 14)" d="${ridge(hours, seed)}"/></g>`,
      )
      .join("")}</svg>
    <p class="tip">Most orders arrived between 7 PM and 11 PM on WhatsApp.</p>`,
  sound: `<img src="/images/ordexe/night.jpg" alt=""><div class="cover"><img src="/images/ordexe/night.jpg" alt=""></div>
    <h4>Eid Flash Sale</h4><p class="dim">Free delivery above ৳2,000</p>
    <svg class="wave" viewBox="0 0 338 90"><path/></svg>
    <div class="keys">${skipSvg(-1)}${pauseSvg}${skipSvg(1)}</div>`,
  beats: `<h4>Live orders</h4><p class="dim">Synced to your phone &amp; watch</p>
    <p class="big"><b>48</b><small>orders this week</small></p>
    <svg class="pulse" viewBox="0 0 402 180"><path/></svg>
    <div class="group"><p><span>Today</span><b>12</b></p><p><span>Repeat buyers</span><b>19</b></p><p><span>Avg. value</span><b>৳1,450</b></p></div>`,
  sealed: `<div class="behind"><h4>WhatsApp orders</h4><p class="dim">9:00 AM to 11:00 PM</p>${stageChart("sealed")}<p class="big">24</p></div>
    <div class="frost"></div><div class="locked">${lockSvg}<h4>Your store, your data</h4><p class="dim">Zero commissions. Your buyers stay yours.</p></div>`,
  bedside: `<div class="flat"><img src="/images/ordexe/morning.jpg" alt=""><p class="time"><b>10:48</b></p><p class="state"><span>Store live 24/7</span><span>14 new orders overnight</span></p></div>`,
};

const showTime = (element: Element, text: string) => {
  if (element.textContent !== text) element.textContent = text;
};

const beat = (t: number) => {
  const x = ((t % 1) + 1) % 1;
  const bump = (at: number, wide: number, high: number) =>
    high * Math.exp(-(((x - at) / wide) ** 2));
  return (
    bump(0.2, 0.035, 0.12) -
    bump(0.285, 0.012, 0.14) +
    bump(0.31, 0.014, 1) -
    bump(0.338, 0.013, 0.26) +
    bump(0.52, 0.05, 0.2)
  );
};

const heartLine = (
  width: number,
  high: number,
  middle: number,
  from: number,
  time: number,
) => {
  let path = "";
  for (let i = 0; i <= 180; i++) {
    const x = (i / 180) * width;
    path += `${i ? "L" : "M"}${x.toFixed(1)} ${(middle - beat((x + from) / 190 + time) * high).toFixed(1)}`;
  }
  return path;
};

export interface ScreenPlayState {
  dock: number;
  feature: number;
  minutes: number;
  moon: number;
  sun: number;
}

const viewOrder = [
  "morning",
  "tracking",
  "waking",
  "weekly",
  "sound",
  "beats",
  "sealed",
] as const;

export interface MorrowScreensController {
  phoneScreen: HTMLElement;
  watchScreen: HTMLElement;
  play: (
    state: ScreenPlayState,
    time: number,
    progress: (index: number) => number,
  ) => void;
}

export function createScreens(root: HTMLElement): MorrowScreensController {
  const phoneScreen = find<HTMLElement>(".phone-screen", root)!;
  const watchScreen = find<HTMLElement>(".watch-screen", root)!;

  for (const name of Object.keys(views)) {
    const target = find(`.${name}`, phoneScreen);
    if (target) target.innerHTML = views[name];
  }
  watchScreen.innerHTML = `<p>Live</p><b>48</b><small>orders this week</small><svg viewBox="0 0 202 70"><path/></svg>`;

  const layers = Object.fromEntries(
    findAll<HTMLElement>(".view", phoneScreen).map((view) => [
      view.classList[1],
      view,
    ]),
  );

  const trace = find<SVGPathElement>(".tracking .trace", phoneScreen)!;
  const parts = {
    time: find<HTMLElement>(".bar b", phoneScreen)!,
    icons: find<SVGSVGElement>(".bar svg", phoneScreen)!,
    home: find<HTMLElement>(".homebar", phoneScreen)!,
    trace,
    dot: find<SVGCircleElement>(".tracking circle", phoneScreen)!,
    big: find<HTMLElement>(".tracking .big", phoneScreen)!,
    trio: findAll<HTMLElement>(".tracking .trio b", phoneScreen),
    wheels: findAll<HTMLElement>(".picker > div", phoneScreen).map((column) =>
      findAll<HTMLElement>("span", column),
    ),
    ridges: findAll<SVGPathElement>(".ridges path", phoneScreen),
    tip: find<HTMLElement>(".weekly .tip", phoneScreen)!,
    wave: find<SVGPathElement>(".wave path", phoneScreen)!,
    cover: find<HTMLElement>(".cover", phoneScreen)!,
    sound: layers.sound,
    pulse: find<SVGPathElement>(".pulse path", phoneScreen)!,
    heart: find<HTMLElement>(".beats .big b", phoneScreen)!,
    wristPulse: find<SVGPathElement>("path", watchScreen)!,
    wrist: find<HTMLElement>("b", watchScreen)!,
    locked: find<HTMLElement>(".locked", phoneScreen)!,
    shackle: find<SVGPathElement>(".locked path", phoneScreen)!,
    flat: find<HTMLElement>(".flat", phoneScreen)!,
    flatTime: find<HTMLElement>(".flat .time b", phoneScreen)!,
    flatSky: find<HTMLImageElement>(".flat img", phoneScreen)!,
    flatState: findAll<HTMLElement>(".flat .state span", phoneScreen),
  };

  const traceLength = trace.getTotalLength();

  const acts: Record<string, (p: number, time: number) => void> = {
    morning() {
      showTime(parts.time, "9:41");
    },
    tracking(p) {
      const drawn = ease(0.02, 0.78, p);
      parts.trace.style.strokeDasharray = `${drawn} 1`;
      const head = parts.trace.getPointAtLength(traceLength * drawn);
      parts.dot.setAttribute("cx", String(head.x));
      parts.dot.setAttribute("cy", String(head.y));
      parts.dot.style.opacity = String(1 - ease(0.8, 0.95, p));
      const minutes = (head.x / 284) * total * 1.65;
      const confirmed = Math.round(18 * drawn);
      const packing = Math.round(4 * drawn);
      const delivered = Math.round(2 * drawn);
      showTime(parts.big, String(confirmed + packing + delivered));
      showTime(parts.trio[0], String(confirmed));
      showTime(parts.trio[1], String(packing));
      showTime(parts.trio[2], String(delivered));
      showTime(parts.time, clock(dayStart + minutes)[0]);
    },
    waking(p) {
      showTime(parts.time, "10:31");
      const turn = ease(0.02, 0.7, p);
      (
        [
          [mix(4, 0, turn), 0],
          [mix(5, 0, ease(0.08, 0.82, p)), 1],
          [mix(1, 0, ease(0, 0.4, p)), 2],
        ] as Array<[number, number]>
      ).forEach(([at, column]) => {
        parts.wheels[column].forEach((row, i) => {
          const angle = (i - at) * 0.36;
          row.style.opacity = String(
            Math.abs(angle) > 1.5 ? 0 : Math.cos(angle) ** 2.6,
          );
          row.style.transform = `translateY(${Math.sin(angle) * 106}px) scaleY(${Math.cos(angle)})`;
        });
      });
    },
    weekly(p) {
      showTime(parts.time, "6:58");
      parts.ridges.forEach((path, i) => {
        const sc = ease(i * 0.07, i * 0.07 + 0.34, p);
        path.style.transform = `translate(64px, 14px) translateY(${(1 - sc) * 78}px) scaleY(${sc})`;
      });
      parts.tip.style.opacity = String(ease(0.3, 0.55, p));
    },
    sound(p, time) {
      showTime(parts.time, "10:40");
      const loud = 1 - ease(0.25, 0.95, p) * 0.92;
      let path = "";
      for (let i = 0; i <= 120; i++) {
        const t = i / 120;
        const hold = Math.sin(t * Math.PI) ** 1.5;
        const y =
          45 +
          hold *
            loud *
            34 *
            Math.sin(t * 46 + time * 3.2) *
            (0.55 + 0.45 * Math.sin(t * 13 - time * 1.1));
        path += `${i ? "L" : "M"}${(t * 338).toFixed(1)} ${y.toFixed(1)}`;
      }
      parts.wave.setAttribute("d", path);
      parts.cover.style.transform = `scale(${mix(0.86, 1, loud)})`;
      parts.sound.style.setProperty("--fade", String((1 - loud) * 0.62));
    },
    beats(p, time) {
      showTime(parts.time, "2:14");
      parts.pulse.setAttribute("d", heartLine(402, 96, 118, 0, time * 0.86));
      parts.wristPulse.setAttribute(
        "d",
        heartLine(202, 42, 48, 490, time * 0.86),
      );
      const now = String(Math.round(36 + 12 * ease(0, 0.7, p)));
      showTime(parts.heart, now);
      showTime(parts.wrist, now);
    },
    sealed(p) {
      showTime(parts.time, "6:58");
      parts.shackle.style.transform = `translateY(${ease(0.5, 0.64, p) * 7 - 7}px)`;
    },
  };

  function playBedside(p: ScreenPlayState) {
    const [time] = clock(p.minutes);
    const line = p.minutes < 23 * 60 ? 0 : p.minutes <= 30 * 60 + 20 ? 1 : 2;
    showTime(parts.flatTime, time);
    parts.flatSky.style.opacity = String(p.sun);
    const warm = p.moon * (1 - ease(0.1, 0.7, p.sun));
    parts.flat.style.color = `rgb(${[mix(247, 255, warm), mix(250, 178, warm), mix(253, 128, warm)].map(Math.round)})`;
    parts.flatState.forEach((text, i) =>
      text.classList.toggle("now", i === line),
    );
  }

  function play(
    state: ScreenPlayState,
    time: number,
    progress: (index: number) => number,
  ) {
    const docked = ease(0.42, 0.64, state.dock);
    const upright = 1 - ease(0.02, 0.26, state.dock);
    const at = state.feature + 1;
    const low = Math.floor(at);
    const turn = at - low;
    const shown: Record<string, { opacity: number; shift: number }> = {};

    if (docked < 1) {
      const currentName = viewOrder[low];
      if (currentName) {
        shown[currentName] = { opacity: 1 - turn * 0.7, shift: -turn * 30 };
      }
      if (turn > 0) {
        const nextName = viewOrder[low + 1];
        if (nextName) {
          shown[nextName] = { opacity: 1, shift: (1 - turn) * 100 };
        }
      }
    }
    if (docked > 0) {
      shown.bedside = { opacity: docked, shift: 0 };
    }

    for (const name of Object.keys(layers)) {
      const el = layers[name];
      const entry = shown[name];
      el.style.display = entry ? "block" : "none";
      if (!entry) continue;
      const { opacity, shift } = entry;
      const lift = shift * -8.74;
      el.style.opacity = String(opacity);
      el.style.transform = shift ? `translateY(${shift}%)` : "";
      el.style.maskImage =
        shift < 0
          ? `linear-gradient(rgb(0 0 0 / ${1 - ease(0, 0.1, turn)}) ${48 + lift}px, #000 ${88 + lift}px)`
          : shift > 0
            ? `linear-gradient(transparent, #000 ${76 * ease(0, 0.2, 1 - turn)}px)`
            : "";
    }

    const playing = Object.keys(shown).filter((name) => name !== "bedside");
    if (turn < 0.5) playing.reverse();
    playing.forEach((name) =>
      acts[name]?.(
        progress(viewOrder.indexOf(name as (typeof viewOrder)[number]) - 1),
        time,
      ),
    );
    if (docked > 0) playBedside(state);
    const uprightStr = String(upright);
    parts.time.style.opacity = uprightStr;
    parts.icons.style.opacity = uprightStr;
    parts.home.style.opacity = uprightStr;
    if (shown.sealed) parts.locked.style.opacity = uprightStr;
  }

  return { phoneScreen, watchScreen, play };
}
