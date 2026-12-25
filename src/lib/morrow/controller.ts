import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { createScene } from "./scene";
import { clamp, createScreens, ease, find, findAll, mix } from "./screens";

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

interface Spot {
  x?: number;
  y?: number;
  s?: number;
  away?: number;
  turn?: number;
}

interface ActEntry {
  from: number;
  until: number;
  timeline: gsap.core.Timeline;
  place?: number;
  far?: boolean;
}

export function initMorrow(root: HTMLElement): () => void {
  const query = new URLSearchParams(window.location.search);
  const calm =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    query.has("calm");
  const compact = () =>
    window.innerWidth < 600 ||
    (window.innerWidth < 820 && window.innerHeight > 520);

  const sceneApi = createScene(root);
  const screensApi = createScreens(root);
  const { look, phone, watch, frame, view, edges, iphoneSafari, wordmark } =
    sceneApi;
  const { phoneScreen, watchScreen, play } = screensApi;

  const story = {
    night: 0,
    stars: 0,
    trail: 0,
    mist: 1,
    drop: 0,
    zoom: 1,
    room: 0,
    moon: 0,
    sun: 0,
    push: 1,
    wash: 0,
    x: 0,
    y: 0,
    s: 1,
    rx: 0,
    ry: 0,
    pair: 0,
    dock: 0,
    feature: -1,
    minutes: 22 * 60 + 31,
    scroll: 0,
  };
  const first = { ...story };
  const opening = { night: 1, rise: -0.62, stars: 1 };
  const finale = { word: 0, drop: 0, zoom: 1 };
  const pointer = { x: 0, y: 0 };
  const spot: {
    rise: Spot;
    center: Spot;
    alone: Spot;
    phone: Spot;
    watch: Spot;
  } = {
    rise: {},
    center: {},
    alone: {},
    phone: {},
    watch: {},
  };

  const times = {
    tonight: 0.62,
    leave: 1.3,
    opening: 1.5,
    features: 2.5,
    each: 0.56,
    dock: 5.95,
    steps: 6.75,
    step: 0.72,
    wash: 8.95,
    end: 9.45,
  };
  const featureAt = (index: number) => times.features + 0.12 + index * times.each;
  const dawnAt = (x: number) => 0.31 - x * 0.1;
  const sunriseAt = (x: number) => times.steps + times.step * 2 + 0.09 + x * 0.17;

  const storySection = find<HTMLElement>(".story", root)!;
  const stage = find<HTMLElement>(".stage", root)!;
  const closeSection = find<HTMLElement>(".close", root)!;
  const nav = find<HTMLElement>(".nav", root)!;
  const start = find<HTMLElement>(".start", root)!;
  const features = find<HTMLElement>(".features", root)!;
  const sections = findAll<HTMLElement>(".voices, .pricing, .faq, .close", root);
  const rows = findAll<HTMLElement>(".features > div", root);
  const names = findAll<HTMLElement>(".features h3", root);
  const texts = findAll<HTMLElement>(".features p", root);
  const steps = findAll<HTMLElement>(".how li", root);

  storySection.style.height = `${(times.end + 1) * 100}svh`;
  const page = () => storySection.offsetHeight / (times.end + 1);
  find<HTMLElement>("#features", root)!.style.top = `${times.opening * 100 + 62}svh`;
  find<HTMLElement>("#how", root)!.style.top = `${(times.steps + 0.34) * 100}svh`;

  const lines = (target: string | Element, type: "lines" | "words" = "lines") =>
    new SplitText(target, {
      type,
      mask: type,
      linesClass: "line",
      wordsClass: "word",
    });
  const middle = (item: Element) => {
    const box = item.getBoundingClientRect();
    return (box.left + box.width / 2) / view.width;
  };
  const played: Record<number, number> = { 0: 0, 1: 0, 2: 0, 5: 0 };

  let ctx: gsap.Context | null = null;
  let wordsCtx: gsap.Context | null = null;
  let introTl: gsap.core.Timeline | null = null;
  let plan: gsap.core.Timeline | null = null;
  let acts: ActEntry[] = [];
  let headingWords: Array<{ word: Element; x: number }> = [];
  let menu: Array<{ item: Element; x: number }> = [];
  let opened = 70;
  let swapAt = 0;
  let shownPause = -1;
  let shownFeature: number | null = null;
  let destroyed = false;

  const smooth =
    calm || query.has("raw")
      ? null
      : new Lenis({ lerp: 0.068, wheelMultiplier: 0.85 });
  smooth?.on("scroll", ScrollTrigger.update);
  gsap.ticker.lagSmoothing(0);

  const goTo = (target: number | Element) => {
    if (smooth) {
      smooth.scrollTo(target as number | HTMLElement, {
        duration: 2,
        easing: (t: number) => 1 - (1 - t) ** 4,
      });
    } else {
      window.scrollTo(
        0,
        typeof target === "number"
          ? target
          : target.getBoundingClientRect().top + window.scrollY,
      );
    }
  };

  function placeDevices(small: boolean) {
    const { width, height } = view;
    const edge = parseFloat(getComputedStyle(nav).paddingLeft);
    const offer = find<HTMLElement>(".offer", root)!;
    const top = offer.offsetTop + offer.offsetHeight + height * 0.05;
    const setVar = (name: string, value: number) =>
      stage.style.setProperty(name, `${Math.round(value)}px`);

    if (small) {
      const wordsHeight = Math.max(
        ...[find<HTMLElement>(".tonight", root)!, find<HTMLElement>(".opening", root)!, ...rows].map(
          (item) => item.offsetHeight,
        ),
      );
      const gap = clamp(height * 0.036, 20, 32);
      const tall = Math.min(height * 0.58, height - wordsHeight - gap - 72);
      const above = (height - tall - gap - wordsHeight) / 2;
      const scale = tall / 904;
      const y = height / 2 - above - tall / 2;
      const s = Math.min(scale, (width - 58) / 700);
      const left = -(681 * s + 22) / 2;
      frame.roomY = 0.46;
      const room = sceneApi.roomFit(1.1);
      const half = 60 * room.fit;
      setVar("--slot", above + tall + gap);
      setVar("--above", room.y - half - 34);
      setVar("--below", room.y + 124 * room.fit + 28);
      frame.quiet = {
        x: width / 2,
        y: above + tall + gap + wordsHeight / 2,
        width,
        height: wordsHeight + 20,
      };
      spot.alone = spot.center = { x: 0, y, s: scale };
      spot.phone = { x: left + 216 * s, y, s };
      spot.watch = {
        x: left + 555 * s + 22,
        y: y + 47 * s,
        away: width / 2 + 200 * s,
        turn: -0.26,
      };
    } else {
      const from = features.offsetLeft + features.offsetWidth + 48;
      const space = width - edge - from;
      const gap = clamp(width * 0.045, 44, 72);
      const middleX = from + space / 2 - width / 2;
      const scale = Math.min(height * 0.8, space * 1.32, 1000) / 904;
      const s = Math.min(scale, (space - gap) / 728);
      const total = 728 * s + gap;
      frame.roomY = height < 521 ? 0.46 : 0.51;
      frame.quiet = {
        x: features.offsetLeft + features.offsetWidth / 2,
        y: height / 2,
        width: features.offsetWidth,
        height: features.offsetHeight,
      };
      spot.center = {
        x: 0,
        y: 0,
        s: Math.min(height * 0.8, width * 0.72, 1000) / 904,
      };
      spot.alone = { x: middleX, y: 0, s: scale };
      spot.phone = { x: middleX - total / 2 + 218 * s, y: 0, s };
      spot.watch = {
        x: middleX + total / 2 - 166 * s,
        y: 47 * s,
        away: width / 2 + 200 * s,
        turn: -0.34,
      };
      setVar("--beside", spot.center.s! * 214);
    }
    const riseScale = small
      ? Math.min(spot.alone.s! * 1.14, (width * 0.68) / 432)
      : spot.center.s!;
    spot.rise = { x: 0, y: height / 2 - top - riseScale * 452, s: riseScale };
    const crest = top + riseScale * 904 * 0.56;
    const proof = find<HTMLElement>(".proof", root)!;
    frame.horizon = small
      ? Math.min(crest - 62, proof.offsetTop - 84) / height
      : clamp(0.73 + (860 - height) / 3400, 0.73, 0.78);
  }

  function addAct(
    from: number,
    until: number,
    words: Element[] | null,
    soft: string | null,
    wait = 0.26,
  ) {
    const timeline = gsap.timeline({ paused: true });
    if (words) {
      timeline.fromTo(
        words,
        { yPercent: 120 },
        { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" },
        wait,
      );
    }
    if (soft) {
      timeline.fromTo(
        findAll(soft, root),
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
        },
        words ? wait + 0.18 : wait,
      );
    }
    timeline.addLabel("shown");
    if (words) {
      timeline.to(
        words,
        { yPercent: -120, duration: 0.7, stagger: 0.04, ease: "power2.in" },
        "shown",
      );
    }
    if (soft) {
      timeline.to(
        findAll(soft, root),
        { autoAlpha: 0, y: -16, duration: 0.6, ease: "power1.in" },
        "shown",
      );
    }
    timeline.to({}, { duration: wait });
    acts.push({ from, until, timeline });
  }

  function showActs(at: number) {
    for (const entry of acts) {
      const { timeline } = entry;
      const shown = timeline.labels.shown;
      const end = timeline.duration();
      const place = at < entry.from ? 0 : at < entry.until ? shown : end;
      const far = at < entry.from - 0.4 || at > entry.until + 0.4;
      if (place === entry.place && far === entry.far) continue;
      const now = timeline.time();
      const exit = now === shown ? place : now < shown ? 0 : end;
      if (calm || far || entry.place === undefined) {
        gsap.killTweensOf(timeline);
        timeline.seek(place);
      } else if (place === shown) {
        timeline.timeScale(1).tweenTo(shown);
      } else if (place !== entry.place) {
        timeline
          .timeScale(3)
          .tweenTo(exit, { onComplete: () => { timeline.seek(place); } });
      }
      entry.place = place;
      entry.far = far;
    }
  }

  function showFeature(at: number) {
    const index =
      at < swapAt
        ? -1
        : Math.max(
            0,
            rows.findLastIndex((_, i) => at > featureAt(i) - 0.06),
          );
    if (index === shownFeature) return;
    const still = calm || shownFeature === null;
    const forward = !still && index > shownFeature!;
    gsap.to(story, {
      feature: index,
      duration: still ? 0 : 0.75,
      ease: "power2.inOut",
      overwrite: "auto",
    });
    gsap.to(story, {
      pair: index === 4 ? 1 : 0,
      duration: still ? 0 : 0.95,
      ease: "power2.inOut",
      overwrite: "auto",
    });
    if (index in played) {
      gsap.fromTo(
        played,
        { [index]: !forward ? 1 : index ? 0 : 0.15 },
        {
          [index]: 1,
          duration: 2.2,
          delay: 0.2,
          ease: "sine.inOut",
          overwrite: "auto",
        },
      );
    }
    shownFeature = index;
  }

  const pauses = [
    0,
    1.15,
    2.3,
    ...rows.map((_, i) => featureAt(i) + 0.4),
    times.steps + 0.5,
    times.steps + times.step + 0.5,
    times.steps + times.step * 2 + 0.6,
    times.end,
  ];

  function jumpTo(at: number) {
    const next = pauses.findLastIndex(
      (pause, i) => !i || at >= (pause + pauses[i - 1]) / 2,
    );
    if (next === shownPause) return;
    const arrive = () => {
      plan?.time(pauses[next]);
      story.scroll = pauses[next];
    };
    const still = shownPause < 0;
    shownPause = next;
    if (still) return arrive();
    gsap
      .timeline({ overwrite: true })
      .to(
        findAll(".scene, .phone-screen, .watch-screen, .stage", root),
        { opacity: 0, duration: 0.22, overwrite: true },
      )
      .add(arrive)
      .to(findAll(".scene, .phone-screen, .watch-screen, .stage", root), {
        opacity: 1,
        duration: 0.34,
      }, "+=.04");
  }

  function tellStory(small: boolean) {
    look.dusk = small ? 0.76 : 0.84;
    opened = Math.max(...texts.map((text) => text.offsetHeight)) - 6;
    features.style.setProperty("--open", `${opened}px`);
    placeDevices(small);
    Object.assign(story, spot.rise);

    const halves = findAll<HTMLElement>(".tonight span", root);
    const tonight = halves.map((half) =>
      small ? lines(half, "words").words : new SplitText(half, { type: "lines" }).lines,
    );
    const opener = lines(find(".opening h2", root)!);
    const title = new SplitText(find(".how-opening h2", root)!, {
      type: "lines,words",
      mask: "lines",
      linesClass: "line",
    });
    headingWords = [find(".how-opening .label", root)!, ...title.words].map((word) => ({
      word,
      x: middle(word),
    }));
    menu = findAll(".nav a", root).map((item) => ({
      item,
      x: item === start ? 0.94 : item.matches(".name") ? 0.06 : middle(item),
    }));

    const travel = {
      trigger: storySection,
      start: "top top",
      end: () => `+=${page() * times.end}`,
    };
    const featureStops = Array.from({ length: 6 }, (_, i) =>
      (featureAt(i) + 0.16) / times.end,
    );
    const stepStops = [
      (times.steps - 0.05) / times.end,
      (times.steps + 0.5) / times.end,
      (times.steps + times.step + 0.5) / times.end,
      (times.steps + times.step * 2 + 0.5) / times.end,
    ];
    const featRange = [(times.features - 0.05) / times.end, (times.dock - 0.1) / times.end];
    const stepRange = [(times.steps - 0.25) / times.end, (times.wash - 0.2) / times.end];

    plan = gsap.timeline({
      defaults: { ease: "none" },
      paused: calm,
      scrollTrigger: calm
        ? undefined
        : {
            ...travel,
            scrub: 0.35,
            snap: query.has("raw")
              ? undefined
              : {
                  snapTo: (value: number) => {
                    const inFeatures = value >= featRange[0] && value <= featRange[1];
                    const inSteps = value >= stepRange[0] && value <= stepRange[1];
                    if (!inFeatures && !inSteps) return value;
                    const pool = inFeatures ? featureStops : stepStops;
                    let closest = pool[0];
                    let minDist = Math.abs(value - closest);
                    for (const stop of pool) {
                      const d = Math.abs(value - stop);
                      if (d < minDist) {
                        minDist = d;
                        closest = stop;
                      }
                    }
                    return closest;
                  },
                  directional: true,
                  inertia: false,
                  delay: 0.12,
                  duration: { min: 0.35, max: 0.72 },
                  ease: "power2.inOut",
                },
          },
    });
    const go = (
      target: gsap.TweenTarget,
      from: gsap.TweenVars,
      to: gsap.TweenVars,
      duration: number,
      at: number,
      rest?: gsap.TweenVars,
    ) =>
      plan!.fromTo(
        target,
        from,
        { ...to, duration, immediateRender: false, ...rest },
        at,
      );

    go(
      findAll(".hero h1, .offer", root),
      { y: 0 },
      { y: -0.56 * view.height },
      0.5,
      0,
    );
    go(find(".hero h1", root)!, { autoAlpha: 1 }, { autoAlpha: 0 }, 0.12, 0.1);
    go(find(".offer", root)!, { autoAlpha: 1 }, { autoAlpha: 0 }, 0.14, 0.22);
    go(
      find(".proof", root)!,
      { y: 0, autoAlpha: 1 },
      { y: 40, autoAlpha: 0 },
      0.14,
      0,
      { ease: "power1.in" },
    );

    plan
      .to(
        story,
        { y: spot.center.y, s: spot.center.s, duration: 0.86, ease: "sine.out" },
        0,
      )
      .to(
        story,
        { rx: -0.07, duration: 0.43, ease: "sine.inOut", yoyo: true, repeat: 1 },
        0,
      )
      .to(story, { night: 1, duration: 0.72, ease: "sine.inOut" }, 0.2)
      .to(
        story,
        {
          drop: small ? 0.95 - frame.horizon : 0.09,
          zoom: 1.14,
          duration: 1,
          ease: "sine.inOut",
        },
        0.1,
      )
      .to(story, { stars: 1, duration: 0.5 }, 0.62)
      .to(story, { trail: 1, duration: times.dock - 0.62, ease: "sine.in" }, 0.62);

    const { leave, steps: from, step } = times;
    swapAt = small ? leave + 0.12 : leave + 0.2;
    if (small) {
      addAct(times.tonight + 0.12, swapAt, tonight.flat(), null);
    } else {
      tonight.forEach((part, i) => {
        const hidden = { x: (i ? -1 : 1) * halves[i].offsetWidth };
        go(part, hidden, { x: 0 }, 0.4, times.tonight + i * 0.06, {
          ease: "power3.out",
          immediateRender: true,
        });
        go(part, { x: 0 }, hidden, 0.24, leave, { ease: "power2.in" });
      });
    }

    addAct(
      small ? swapAt : times.opening + 0.16,
      times.features - 0.06,
      opener.lines,
      ".opening .label, .opening .lead",
    );
    addAct(times.features - 0.06, times.dock + 0.14, null, ".features");
    addAct(from - 0.35, from + 0.32, title.lines, ".how-opening .label, .how-opening .lead", 0);
    addAct(from + 0.32, Infinity, null, ".how ol", 0);

    plan
      .to(
        story,
        { x: spot.alone.x, s: spot.alone.s, duration: 0.66, ease: "power2.inOut" },
        leave + 0.12,
      )
      .to(
        story,
        { ry: small ? -0.1 : -0.36, duration: 0.8, ease: "power2.inOut" },
        leave + 0.12,
      );

    const turns = small
      ? [-0.1, 0.08, -0.09, 0.07, 0.06, 0]
      : [-0.36, -0.22, -0.38, -0.18, 0.12, -0.16];
    turns.forEach(
      (ry, index) =>
        index &&
        plan!.to(
          story,
          { ry, duration: 0.46, ease: "power2.inOut" },
          featureAt(index) - 0.19,
        ),
    );

    plan
      .to(story, { mist: 0, stars: 0, duration: 0.22 }, times.dock)
      .to(
        story,
        { room: 1, duration: 0.72, ease: "sine.inOut" },
        times.dock + 0.04,
      )
      .to(
        story,
        { dock: 1, duration: 0.84, ease: "power2.inOut" },
        times.dock - 0.02,
      )
      .to(
        story,
        { push: 1.17, duration: times.wash - times.dock, ease: "sine.inOut" },
        times.dock,
      );

    plan
      .to(story, { minutes: 22 * 60 + 48, duration: step * 0.8 }, from)
      .to(story, { moon: 1, duration: 0.42, ease: "sine.inOut" }, from + step - 0.1)
      .to(
        story,
        { minutes: 30 * 60 + 20, duration: step * 1.1, ease: "sine.inOut" },
        from + step,
      )
      .to(
        story,
        { sun: 1, duration: 0.66, ease: "sine.inOut" },
        from + step * 2 - 0.14,
      )
      .to(
        story,
        { minutes: 30 * 60 + 42, duration: step * 0.5, ease: "sine.out" },
        from + step * 2.1,
      )
      .to(story, { wash: 1, duration: 0.62, ease: "sine.inOut" }, times.wash - 0.22)
      .to({}, { duration: 0.01 }, times.end - 0.01);

    go(
      find(".how", root)!,
      { opacity: 1, y: 0 },
      { opacity: 0, y: -28 },
      0.44,
      times.wash - 0.28,
      { ease: "power2.inOut" },
    );
    go(
      find(".how-opening", root)!,
      { opacity: 1 },
      { opacity: 0 },
      0.24,
      times.wash - 0.28,
      { ease: "power2.inOut" },
    );

    if (calm) {
      ScrollTrigger.create({
        ...travel,
        onUpdate: (self) => jumpTo(self.progress * times.end),
        onRefresh: (self) => jumpTo(self.progress * times.end),
      });
    }
  }

  function build() {
    ctx?.revert();
    gsap.killTweensOf([story, played, ...acts.map((a) => a.timeline)]);
    [...rows, ...names, ...texts].forEach((item) => {
      item.style.cssText = "";
    });
    Object.assign(story, first);
    acts = [];
    shownPause = -1;
    shownFeature = null;
    ctx = gsap.context(() => tellStory(compact()), root);
  }

  function openFeature() {
    const small = compact();
    const now = Math.max(0, story.feature);
    let below = 0;
    rows.forEach((row, i) => {
      const open = ease(0, 1, 1 - Math.abs(i - now));
      const clear = ease(0.68, 1, open);
      if (small) {
        row.style.transform = `translateY(${(i - now) * 20}px)`;
        row.style.opacity = String(clear);
        row.style.visibility = clear ? "" : "hidden";
        return;
      }
      row.style.transform = `translateY(${below * opened}px)`;
      names[i].style.opacity = String(mix(0.6, 1, open));
      texts[i].style.opacity = String(clear);
      texts[i].style.visibility = clear ? "" : "hidden";
      below += open;
    });
  }

  function tone() {
    const at = calm ? story.scroll : window.scrollY / page();
    showActs(at);
    showFeature(at);
    steps.forEach((item, i) =>
      item.classList.toggle(
        "now",
        i === clamp(Math.floor((at - times.steps) / times.step), 0, 2),
      ),
    );
    menu.forEach(({ item, x }) =>
      item.classList.toggle(
        "pale",
        opening.night > dawnAt(x) || (at > 0.47 - x * 0.07 && at < sunriseAt(x)),
      ),
    );
    start.classList.toggle("solid", at > 0.36);
    headingWords.forEach(({ word, x }) =>
      word.classList.toggle("lit", at > sunriseAt(x)),
    );
  }

  const tint = (color: { r: number; g: number; b: number }, darker = 0) =>
    `rgb(${(["r", "g", "b"] as const).map((part) => Math.round(color[part] * 255) - darker)})`;
  const rims: Record<string, { item: HTMLElement; color: string; time: number; settled: boolean }> = {};
  let turned = -9;

  function colorBars(time: number, resting = false) {
    const turning = time < turned + 1.5 ? 1 : 0;
    for (const side of ["above", "below"] as const) {
      const old = rims[side];
      const color = !resting
        ? tint(edges[side], turning)
        : side === "above"
          ? `rgb(233, 240, ${246 - turning})`
          : "";
      const settled = old?.color === color;
      if (old && (time - old.time < 0.12 || (settled && old.settled))) continue;
      if (!color) {
        old?.item.remove();
        delete rims[side];
        continue;
      }
      const item = document.createElement("i");
      item.className = `rim ${side}`;
      item.style.backgroundColor = color;
      if (old) old.item.replaceWith(item);
      else document.body.append(item);
      rims[side] = { item, color, time, settled };
    }
  }

  function moveDevices() {
    const { height } = view;
    const amount = story.dock;
    const pair = story.pair * (1 - amount);
    const tilt = { x: -pointer.y * 0.06, y: pointer.x * 0.1 };
    const free = {
      x: mix(story.x, spot.phone.x ?? 0, pair),
      y: mix(story.y, spot.phone.y ?? 0, pair) + opening.rise * height,
      s: mix(story.s, spot.phone.s ?? 1, pair),
      rx: story.rx + tilt.x,
      ry: story.ry + tilt.y,
    };
    const targetX = -(spot.alone.x ?? 0) * 0.94;
    const targetS = spot.alone.s ?? free.s;
    const isSmall = compact();
    phone.x = mix(free.x, isSmall ? (frame.dock?.x ?? 0) : targetX, amount);
    phone.y =
      mix(free.y, isSmall ? (frame.dock?.y ?? 0) : 0, amount) +
      Math.sin(amount * Math.PI) * height * 0.03 +
      ease(0, 1, story.wash) * height * 0.14;
    phone.s = mix(free.s, isSmall ? (frame.dock?.s ?? free.s) : targetS, amount);
    phone.rx = mix(free.rx, tilt.x, amount);
    phone.ry = mix(free.ry, (isSmall ? 0 : 0.34) + tilt.y, amount);
    phone.rz = 0;

    watch.x = mix(spot.watch.away ?? 0, spot.watch.x ?? 0, pair);
    watch.y = pair ? (spot.watch.y ?? 0) : -height * 3;
    watch.s = spot.phone.s ?? 1;
    watch.ry = mix(-0.9, spot.watch.turn ?? 0, pair) + tilt.y;
    watch.rx = tilt.x;
  }

  let flow = 0;
  let lastTime = 0;
  const daySection = find<HTMLElement>(".day", root)!;
  const footerEl = find<HTMLElement>("footer", root)!;
  const screensContainer = find<HTMLElement>(".screens", root)!;

  function tick(time: number) {
    if (destroyed) return;
    const { height } = view;
    const shore = closeSection.getBoundingClientRect().top;
    const ending = shore < height * 1.4;
    tone();
    const resting =
      !ending && story.wash >= 1 && daySection.getBoundingClientRect().top < 0;
    if (iphoneSafari && resting) colorBars(time, true);
    if (resting) return;

    if (ending) {
      const low = !compact() && height < 521;
      wordmark.width = Math.min(footerEl.offsetWidth, low ? height * 1.2 : Infinity);
      const lift = Math.max(
        0,
        wordmark.width * 0.108 + (low ? 56 : 100) - height * 0.265,
      );
      Object.assign(look, {
        night: 0,
        morning: 1,
        stars: 0,
        mist: 1,
        room: 0,
        moon: 0,
        sun: 0,
        push: 1,
        drop: finale.drop + (compact() ? 0.67 - frame.horizon : -lift / height),
        zoom: finale.zoom,
        wash: shore > height * -0.3 ? 1 : 0,
        shore: (shore * (shore < 0 ? 2.4 : 1)) / view.tall,
        word: 1,
      });
      wordmark.y = compact()
        ? (finale.word + 0.035) * height
        : finale.word * height + lift;
      phone.y = watch.y = -height * 3;
    } else {
      look.night = Math.max(story.night, opening.night);
      look.stars = Math.max(story.stars, opening.stars);
      look.trail = Math.max(story.trail, opening.stars * 0.12) * 1.15;
      look.morning = look.word = 0;
      for (const key of [
        "mist",
        "drop",
        "zoom",
        "room",
        "moon",
        "sun",
        "push",
        "wash",
      ] as const) {
        look[key] = story[key];
      }
      if (!calm) story.scroll = window.scrollY / page();
      moveDevices();
      play({ ...story, dock: 0 }, calm ? 0 : time, (index) => {
        if (calm) return index === 3 ? 0.4 : 1;
        if (index in played) return played[index];
        return clamp((story.scroll - featureAt(index) + 0.1) / (times.each - 0.05));
      });
      openFeature();
    }
    const passed = Math.min(Math.max(0, time - lastTime), 0.05);
    lastTime = time;
    if (!calm) {
      flow += passed * (1 + Math.min(Math.abs(smooth?.velocity ?? 0) * 0.22, 9));
    }
    sceneApi.draw(flow, { phone: phoneScreen, watch: watchScreen }, pointer);
    if (iphoneSafari) colorBars(time);
    if (calm) {
      screensContainer.style.background = `linear-gradient(${tint(edges.above)}, ${tint(edges.below)})`;
    }
  }

  function plateStars() {
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const paths = Array.from({ length: 60 }, (_, i) => {
      const far = 200 + i * 8.6 + random() * 6;
      const bright = random() ** 5;
      return `<circle cx="690" cy="40" r="${far.toFixed(1)}" pathLength="1" stroke-width="${(0.7 + bright * 1.1).toFixed(2)}" opacity="${(0.16 + bright * 0.8).toFixed(2)}" transform="rotate(${(90 + random() * 100).toFixed(1)} 690 40)"/>`;
    });
    const trails = find<SVGSVGElement>(".trails", root)!;
    trails.innerHTML = paths.join("");
    gsap.fromTo(
      findAll(".trails circle", root),
      {
        strokeDasharray: (i: number) =>
          `${(0.9 / (200 + i * 8.6) / 6.28).toFixed(5)} 1`,
      },
      {
        strokeDasharray: "0.11 1",
        ease: "none",
        scrollTrigger: {
          trigger: find(".premium", root)!,
          start: "top 92%",
          end: "bottom 30%",
          scrub: true,
        },
      },
    );
  }

  function showWords() {
    wordsCtx?.revert();
    wordsCtx = gsap.context(() => {
      plateStars();
      const quote = new SplitText(find(".loud", root)!, { type: "words" });
      gsap.fromTo(
        quote.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.1,
          duration: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: find(".loud", root)!,
            start: "top 78%",
            end: "bottom 46%",
            scrub: true,
          },
        },
      );
      if (!calm) {
        findAll(".pricing h2, .faq h2", root).forEach((heading) => {
          const split = lines(heading);
          gsap.from(split.lines, {
            yPercent: 120,
            duration: 1.1,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: { trigger: heading, start: "top 86%" },
            onComplete: () => split.revert(),
          });
        });
        const premiumImg = find(".premium img", root);
        if (premiumImg) {
          gsap.fromTo(
            premiumImg,
            { yPercent: -7 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: find(".premium", root)!,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      }
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: closeSection,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        })
        .fromTo(
          finale,
          { word: -0.71, drop: 0.1, zoom: 1.2 },
          { word: -0.235, drop: 0, zoom: 1, duration: 0.62, ease: "power2.out" },
          0.38,
        )
        .fromTo(footerEl, { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.86);
    }, root);
  }

  const onDocumentClick = (event: MouseEvent) => {
    const targetEl = event.target as Element | null;
    const link = targetEl?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const target = find<HTMLElement>(hash, root);
    if (!target) return;
    event.preventDefault();
    goTo(hash === "#top" ? 0 : target);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };
  document.addEventListener("click", onDocumentClick);

  const rowButtonCleanups: Array<() => void> = [];
  rows.forEach((row, i) => {
    const btn = find("button", row);
    if (!btn) return;
    const handler = () => goTo((featureAt(i) + 0.3) * page());
    btn.addEventListener("click", handler);
    rowButtonCleanups.push(() => btn.removeEventListener("click", handler));
  });

  const onFocusIn = () => nav.classList.remove("away");
  nav.addEventListener("focusin", onFocusIn);

  const onPointerMove = (event: PointerEvent) => {
    if (calm || event.pointerType === "touch") return;
    gsap.to(pointer, {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: (event.clientY / window.innerHeight) * 2 - 1,
      duration: 1.4,
      ease: "power3.out",
      overwrite: true,
    });
  };
  window.addEventListener("pointermove", onPointerMove);

  const topOf = (item: Element) => item.getBoundingClientRect().top;
  let seen: { y: number; under?: HTMLElement; part?: number } = { y: 0 };

  function scrolled() {
    if (stage.clientWidth !== view.width) return;
    const half = window.innerHeight / 2;
    const edge = nav.offsetHeight;
    const low = window.innerHeight < 521;
    const busy =
      window.scrollY < window.innerHeight * (low ? times.end : 0.36) ||
      (low && topOf(closeSection) < half);
    nav.classList.toggle(
      "away",
      window.scrollY > window.innerHeight * 0.03 &&
        (window.scrollY > seen.y || busy),
    );
    nav.classList.toggle(
      "paper",
      topOf(sections[0]) < edge && topOf(closeSection) > edge * 1.7,
    );
    const under = sections.findLast((item) => topOf(item) < half);
    seen = {
      y: window.scrollY,
      under,
      part: under ? (half - topOf(under)) / under.offsetHeight : undefined,
    };
  }
  window.addEventListener("scroll", scrolled, { passive: true });

  function refit() {
    const before = view.height;
    const { y, under, part } = seen;
    if (!plan || !sceneApi.resize()) return;
    turned = gsap.ticker.time;
    const target =
      under && part !== undefined
        ? window.scrollY + topOf(under) + part * under.offsetHeight - window.innerHeight / 2
        : before
          ? (y / before) * view.height
          : 0;
    smooth?.resize();
    if (smooth) {
      smooth.scrollTo(target, { immediate: true, force: true });
    } else {
      window.scrollTo(0, target);
    }
    build();
    ScrollTrigger.refresh();
  }
  window.addEventListener("resize", refit);
  const watcher = new ResizeObserver(refit);
  const sceneCanvas = find(".scene", root)!;
  watcher.observe(stage);
  watcher.observe(sceneCanvas);

  const tickerFn = (time: number) => {
    smooth?.raf(time * 1000);
    tick(time);
  };

  let tickerAdded = false;
  (async () => {
    const serifFamily = getComputedStyle(find(".name", root)!).fontFamily;
    const sansFamily = getComputedStyle(document.body).fontFamily;
    await Promise.allSettled([
      document.fonts.load(`400 90px ${serifFamily}`),
      document.fonts.load(`400 17px ${sansFamily}`),
      document.fonts.load(`500 17px ${sansFamily}`),
    ]);
    if (destroyed) return;
    sceneApi.resize();
    build();
    scrolled();
    showWords();
    await sceneApi.writeWord("Ordexe", serifFamily);
    if (destroyed) return;
    gsap.ticker.add(tickerFn);
    tickerAdded = true;
    await sceneApi.firstPhotos;
    if (destroyed) return;
    document.documentElement.classList.remove("loading");

    if (calm || query.has("still") || window.scrollY > 20) {
      Object.assign(opening, { night: 0, rise: 0, stars: 0 });
    } else {
      const heroTitle = lines(find(".hero h1", root)!, "words").words.map(
        (word) => ({ word, x: middle(word) }),
      );
      const updateLight = () =>
        heroTitle.forEach(({ word, x }) =>
          word.classList.toggle("pale", opening.night > dawnAt(x)),
        );
      updateLight();
      introTl = gsap
        .timeline()
        .from(
          heroTitle.map(({ word }) => word),
          { yPercent: 115, duration: 1.5, stagger: 0.07, ease: "expo.out" },
          0.55,
        )
        .from(
          findAll(".offer > *", root),
          { opacity: 0, y: 26, duration: 1.2, stagger: 0.09, ease: "power3.out" },
          1.55,
        )
        .from(
          findAll(".proof div", root),
          { opacity: 0, y: 18, duration: 1.1, stagger: 0.08, ease: "power3.out" },
          1.8,
        )
        .to(
          opening,
          { night: 0, duration: 2.6, ease: "sine.inOut", onUpdate: updateLight },
          0.1,
        )
        .to(opening, { stars: 0, duration: 1.3, ease: "sine.in" }, 0.1)
        .to(opening, { rise: 0, duration: 2.7, ease: "expo.out" }, 0.5);
    }
  })().catch(() => {
    document.documentElement.classList.remove("loading");
  });

  return () => {
    destroyed = true;
    document.documentElement.classList.remove("loading");
    if (tickerAdded) gsap.ticker.remove(tickerFn);
    introTl?.kill();
    ctx?.revert();
    wordsCtx?.revert();
    acts.forEach((a) => {
      gsap.killTweensOf(a.timeline);
      a.timeline.kill();
    });
    gsap.killTweensOf([story, played, opening, finale, pointer]);
    ScrollTrigger.getAll().forEach((st) => st.kill());
    smooth?.destroy();
    watcher.disconnect();
    window.removeEventListener("resize", refit);
    window.removeEventListener("scroll", scrolled);
    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("click", onDocumentClick);
    nav.removeEventListener("focusin", onFocusIn);
    rowButtonCleanups.forEach((fn) => fn());
    Object.values(rims).forEach((r) => r.item.remove());
    sceneApi.dispose();
  };
}
