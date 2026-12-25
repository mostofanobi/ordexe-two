import * as THREE from "three";

export interface MorrowLook {
  night: number;
  morning: number;
  stars: number;
  trail: number;
  mist: number;
  drop: number;
  zoom: number;
  room: number;
  moon: number;
  sun: number;
  push: number;
  wash: number;
  shore: number;
  word: number;
  dusk: number;
}

export interface DeviceState {
  x: number;
  y: number;
  z: number;
  s: number;
  rx: number;
  ry: number;
  rz: number;
  body: THREE.Group & { display?: THREE.Mesh };
  lift: number;
}

export interface SceneFrame {
  horizon: number;
  roomY: number;
  quiet: { x: number; y: number; width: number; height: number };
  dock?: { x: number; y: number; s: number };
}

export interface MorrowScene {
  look: MorrowLook;
  phone: DeviceState;
  watch: DeviceState;
  frame: SceneFrame;
  view: { width: number; height: number; tall: number; ratio: number };
  edges: { above: THREE.Color; below: THREE.Color };
  iphoneSafari: boolean;
  wordmark: { y: number; width: number; ratio?: number };
  firstPhotos: Promise<unknown>;
  resize: () => boolean;
  roomFit: (push: number) => {
    fit: number;
    left: number;
    high: number;
    x: number;
    y: number;
  };
  writeWord: (text: string, family: string) => Promise<void>;
  draw: (
    flow: number,
    screens?: { phone?: HTMLElement | null; watch?: HTMLElement | null },
    lean?: { x: number; y: number },
  ) => void;
  dispose: () => void;
}

const common = `
  precision highp float;
  uniform vec2 size, pole, lean, fine, cover;
  uniform vec3 sky, room, above, below;
  uniform vec4 quiet;
  uniform float ratio, time, bars, bottom;
  uniform float u_dusk, u_night, u_morning, u_stars, u_trail, u_mist, u_room, u_moon, u_sun, u_wash, u_shore;
  uniform sampler2D dawnPhoto, nightPhoto, morningPhoto, lampPhoto, moonPhoto, sunPhoto;

  vec2 pixel() { return vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio; }
  float hash(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float wisps(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 7.) * .3 + noise(p * 4.3 + 19.) * .15; }

  float blob(vec2 uv, vec2 center, vec2 radii) {
    vec2 d = (uv - center) / radii;
    return exp(-dot(d, d));
  }
  float hairline(float dist) {
    return smoothstep(0.75, 0.15, abs(dist));
  }
  float draftingLines(vec2 p, vec2 sz, float variant) {
    // Crisp 1px architectural construction grid inspired by the user's reference
    float cx = sz.x * 0.5;
    float cy = sz.y * 0.56;
    float r = min(sz.x, sz.y) * 0.34;
    float sum = 0.0;

    if (variant < 0.5) {
      // Hero / Finale: two overlapping tangent circles + framing hairlines
      float cTop = hairline(length(p - vec2(cx, cy - r * 0.42)) - r);
      float cBot = hairline(length(p - vec2(cx, cy + r * 0.42)) - r);
      float vL = hairline(p.x - (cx - r));
      float vR = hairline(p.x - (cx + r));
      float vC = hairline(p.x - cx) * 0.55;
      float h1 = hairline(p.y - (cy - r * 0.42));
      float h2 = hairline(p.y - (cy + r * 0.42));
      float hTop = hairline(p.y - (cy - r * 1.15)) * 0.5;
      float hBot = hairline(p.y - (cy + r * 1.15)) * 0.5;
      sum = max(max(cTop, cBot), max(max(vL, vR), max(vC, max(max(h1, h2), max(hTop, hBot)))));
    } else {
      // Features / Dark: offset circle + vertical parallel ruler band + guide hairlines
      float ox = sz.x * 0.63;
      float oy = sz.y * 0.50;
      float orad = min(sz.x, sz.y) * 0.31;
      float circ = hairline(length(p - vec2(ox, oy)) - orad);
      float circGhost = hairline(length(p - vec2(ox - orad * 0.14, oy)) - orad) * 0.28;
      float hTop = hairline(p.y - (oy - orad));
      float hBot = hairline(p.y - (oy + orad));
      float vRight = hairline(p.x - (ox + orad * 0.58));
      // Cluster of fine parallel vertical drafting lines on the left
      float bandStart = sz.x * 0.36;
      float bandW = 86.0;
      float inBand = step(bandStart, p.x) * step(p.x, bandStart + bandW);
      float ticks = smoothstep(0.93, 0.998, cos((p.x - bandStart) * (6.28318 / 8.5))) * inBand * 0.38;
      float vOuter = hairline(p.x - bandStart) * 0.6 + hairline(p.x - (bandStart + bandW)) * 0.5;
      sum = max(max(circ, circGhost), max(max(hTop, hBot), max(vRight, max(ticks, vOuter))));
    }
    return clamp(sum, 0.0, 1.0);
  }
  vec2 rot2(vec2 p, float a) {
    float c = cos(a), s = sin(a);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }
  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  vec3 glassPanel(vec3 bg, vec2 p, vec2 center, vec2 halfSize, float radius, float angle, vec2 glowOff, vec3 deepCol, vec3 midCol, vec3 hotCol, float t) {
    vec2 lp = rot2(p - center, angle);
    float d = sdRoundedBox(lp, halfSize, radius);
    float inside = smoothstep(1.5, -1.5, d);
    float rim = smoothstep(3.5, 0.0, abs(d)) * 0.92;
    float innerEdge = smoothstep(-28.0, -1.0, d) * inside;

    vec2 gPos = (p - (center + glowOff)) / (min(halfSize.x, halfSize.y) * 1.15);
    float g = exp(-dot(gPos, gPos) * 1.65);
    float gTight = exp(-dot(gPos, gPos) * 4.2);

    // Delicate halftone stipple dots following the inner glow curve (like Trupeer reference)
    vec2 cell = fract(p / 11.0) - 0.5;
    float dotDist = length(cell);
    float stipple = smoothstep(0.16, 0.04, dotDist) * smoothstep(0.12, 0.72, g) * (1.0 - smoothstep(0.75, 0.98, g));

    vec3 panelCol = mix(vec3(0.96, 0.97, 0.99), midCol, clamp(g * 1.15, 0.0, 1.0));
    panelCol = mix(panelCol, deepCol, clamp(gTight * 0.95, 0.0, 1.0));
    panelCol += hotCol * stipple * 0.45;
    panelCol = mix(panelCol, vec3(1.0), innerEdge * 0.58);

    vec3 outCol = mix(bg, panelCol, inside * 0.96);
    outCol = mix(outCol, vec3(1.0), rim * 0.85);
    return outCol;
  }
  // Shared aveen.co electric royal-blue field + crisp luminous white texture
  vec3 aveenField(vec2 uv, vec2 p, float t, float bandFade, float flipCenter) {
    float grid = draftingLines(p, size, 0.0);

    vec3 topDeep = vec3(0.031, 0.400, 1.000);   // Facebook #0866FF
    vec3 topBright = vec3(0.212, 0.553, 1.000); // Bright Azure #368DFF
    vec3 midBlue = vec3(0.094, 0.467, 0.949);   // Classic Facebook #1877F2

    vec3 blueField = mix(topDeep, topBright, smoothstep(0.0, 0.85, uv.x));
    blueField = mix(blueField, midBlue, blob(uv, vec2(0.28 + sin(t * 0.14) * 0.05, flipCenter), vec2(0.55, 0.42)) * 0.65);
    blueField = mix(blueField, vec3(0.310, 0.624, 1.000), blob(uv, vec2(0.84 + cos(t * 0.12) * 0.04, mix(0.16, 0.84, step(0.5, flipCenter))), vec2(0.46, 0.38)) * 0.54);

    // Brighter luminous white diagonal hatching texture inside soft center arch
    float hatch = smoothstep(0.54, 0.94, sin((p.x + p.y) * 1.15));
    float archY = mix(0.50, 0.56, step(0.5, flipCenter));
    float archMask = smoothstep(0.48, 0.12, length((uv - vec2(0.50, archY)) * vec2(1.42, 1.0))) * bandFade;
    blueField = mix(blueField, vec3(0.92, 0.96, 1.00), hatch * archMask * 0.22);

    // Crisp white drafting hairlines
    blueField = mix(blueField, vec3(1.00, 1.00, 1.00), grid * 0.28 * bandFade);
    return blueField;
  }
  vec3 meshDawn(vec2 uv, float t) {
    vec2 p = pixel();
    float bandFade = smoothstep(0.76, 0.10, uv.y);
    vec3 blueField = aveenField(uv, p, t, bandFade, 0.36);
    float waveWhite = 0.032 * sin(uv.x * 5.2 + t * 0.16) + 0.02 * cos(uv.x * 9.0 - t * 0.12);
    float whiteFade = smoothstep(0.47 + waveWhite, 0.73 + waveWhite, uv.y);
    vec3 col = mix(blueField, vec3(1.0, 1.0, 1.0), whiteFade);
    col += (hash(gl_FragCoord.xy * 0.89 + 1.3) - 0.5) * 0.008;
    return clamp(col, 0.0, 1.0);
  }
  vec3 meshNight(vec2 uv, float t) {
    vec2 p = pixel();
    // Keep the exact same hero background continuously through Features (no separate grid/lines screen)
    vec3 col = aveenField(uv, p, t, 0.82, 0.36) * 0.86;
    col += (hash(gl_FragCoord.xy * 0.89 + 2.7) - 0.5) * 0.008;
    return clamp(col, 0.0, 1.0);
  }
  vec3 meshMorning(vec2 uv, float t) {
    // Seamless pure white canvas behind CloseFooter's self-contained aveen.co CTA band
    return vec3(1.0, 1.0, 1.0);
  }
  vec3 light(vec2 uv, float glow) {
    float t = time * .85;
    float night = smoothstep(0., 1., u_night * 1.7 - glow * .7);
    vec3 color = vec3(0.);
    if (u_night < 1.) color = meshDawn(uv, t);
    if (u_night > 0.) color = mix(color, meshNight(uv, t) * mix(.92, 1., u_dusk), night);
    if (u_morning > 0.) color = mix(color, meshMorning(uv, t), smoothstep(0., 1., u_morning * 1.6 - glow * -.3 - .3));
    return color;
  }
  vec3 clouds(vec2 uv) {
    float glow = exp(-dot((uv - vec2(.5, .575)) * vec2(1.6, 3.4), (uv - vec2(.5, .575)) * vec2(1.6, 3.4)) * 3.);
    vec2 warp = (vec2(wisps(uv * vec2(2.2, 3.0) + time * .018), wisps(uv * vec2(2.2, 3.0) + 17. - time * .015)) - .5) * .045;
    return light(clamp(uv + warp, 0., 1.), glow);
  }
`;

const fullVertex = `void main() { gl_Position = vec4(position.xy, 1., 1.); }`;

const solidVertex = `
  varying vec3 spot, facing, local;
  void main() {
    local = position;
    vec4 place = modelMatrix * vec4(position, 1.);
    spot = place.xyz;
    facing = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * place;
  }
`;

const solidCommon = `
  precision highp float;
  varying vec3 spot, facing, local;
  uniform vec3 top, horizon, ground, glow, key;
  uniform float eye;
  vec3 inward(vec3 n, vec3 view) { return normalize(n + view * max(0., .26 - dot(n, view))); }
  vec3 around(vec3 ray, float blur) {
    vec3 color = mix(horizon, top, smoothstep(-.02, .7 + blur * .4, ray.y));
    color = mix(color, ground * .55, smoothstep(.04 + blur * .2, -.1 - blur * .5, ray.y));
    color = mix(color, ground, smoothstep(-.12, -.6, ray.y));
    color += glow * pow(max(dot(ray, normalize(vec3(.1, .06, -1.))), 0.), mix(40., 4., blur)) * 1.1;
    color += key * pow(max(dot(ray, normalize(vec3(-.55, .62, .55))), 0.), mix(60., 7., blur)) * .75;
    return color;
  }
`;

const metalCode = `
  uniform vec3 tint;
  uniform vec2 bands;
  void main() {
    vec3 view = normalize(vec3(0., 0., eye) - spot);
    vec3 n = inward(normalize(facing), view);
    vec3 ray = reflect(-view, n);
    vec3 color = around(ray, .34) * tint;
    float edge = pow(1. - max(dot(n, view), 0.), 3.);
    color = mix(color, around(ray, .12), edge * .55);
    float band = smoothstep(2.1, 1.5, abs(abs(local.y) - bands.y)) * step(bands.x, abs(local.x));
    color = mix(color, color * .68 + horizon * .06, band);
    gl_FragColor = vec4(color, 1.);
  }
`;

const glassCode = `
  uniform float shine;
  void main() {
    vec3 view = normalize(vec3(0., 0., eye) - spot);
    vec3 n = inward(normalize(facing), view);
    vec3 ray = reflect(-view, n);
    float rim = pow(1. - max(dot(n, view), 0.), 4.);
    vec3 color = vec3(.012, .014, .018) + around(ray, .05) * (.028 + rim * .6) * shine;
    gl_FragColor = vec4(color, 1.);
  }
`;

const displayCode = `
  uniform float gloss;
  void main() {
    vec3 view = normalize(vec3(0., 0., eye) - spot);
    vec3 n = inward(normalize(facing), view);
    vec3 ray = reflect(-view, n);
    float rim = pow(1. - max(dot(n, view), 0.), 3.);
    float sheen = smoothstep(.06, .5, ray.x * .9 + ray.y * .55) * .07;
    vec3 color = around(ray, .2) * (sheen + rim * .55) * gloss;
    gl_FragColor = vec4(color, max(color.r, max(color.g, color.b)));
  }
`;

type OutlinePoint = [number, number, number, number];

function outline(
  width: number,
  height: number,
  radius: number,
  steps = 22,
  power = 2.3,
): OutlinePoint[] {
  const points: OutlinePoint[] = [];
  const x = width / 2 - radius;
  const y = height / 2 - radius;
  for (let corner = 0; corner < 4; corner++) {
    for (let i = 0; i <= steps; i++) {
      const a = ((i / steps) * Math.PI) / 2;
      const c = Math.abs(Math.cos(a));
      const s = Math.sin(a);
      const px = radius * c ** (2 / power);
      const py = radius * s ** (2 / power);
      let nx = c ** (2 - 2 / power);
      let ny = s ** (2 - 2 / power);
      const size = Math.hypot(nx, ny);
      nx /= size;
      ny /= size;
      const entry: OutlinePoint[] = [
        [x + px, y + py, nx, ny],
        [-x - py, y + px, -ny, nx],
        [-x - px, -y - py, -nx, -ny],
        [x + py, -y - px, ny, -nx],
      ];
      points.push(entry[corner]);
    }
  }
  return points;
}

function slab(
  points: OutlinePoint[],
  profile: Array<[number, number, number]>,
) {
  const position: number[] = [];
  const normal: number[] = [];
  const index: number[] = [];
  const count = points.length;
  for (const [inset, z, tilt] of profile) {
    for (const [x, y, nx, ny] of points) {
      position.push(x - nx * inset, y - ny * inset, z);
      normal.push(nx * Math.cos(tilt), ny * Math.cos(tilt), Math.sin(tilt));
    }
  }
  for (let row = 0; row < profile.length - 1; row++) {
    for (let i = 0; i < count; i++) {
      const a = row * count + i;
      const b = row * count + ((i + 1) % count);
      index.push(a, a + count, b, b, a + count, b + count);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(position, 3),
  );
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  geometry.setIndex(index);
  return geometry;
}

function cap(points: OutlinePoint[], inset: number, z: number) {
  const position: number[] = [0, 0, z];
  const normal: number[] = [0, 0, 1];
  const index: number[] = [];
  points.forEach(([x, y, nx, ny], i) => {
    position.push(x - nx * inset, y - ny * inset, z);
    normal.push(0, 0, 1);
    index.push(0, i + 1, ((i + 1) % points.length) + 1);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(position, 3),
  );
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  geometry.setIndex(index);
  return geometry;
}

function rounded(
  depth: number,
  bevel: number,
  rows = 9,
): Array<[number, number, number]> {
  const profile: Array<[number, number, number]> = [];
  const half = depth / 2;
  for (let i = 0; i <= rows; i++) {
    const a = (Math.PI / 2) * (1 - i / rows);
    profile.push([
      bevel * (1 - Math.cos(a)),
      half - bevel * (1 - Math.sin(a)),
      a,
    ]);
  }
  for (let i = 0; i <= rows; i++) {
    const a = (-Math.PI / 2) * (i / rows);
    profile.push([
      bevel * (1 - Math.cos(a)),
      -half + bevel * (1 + Math.sin(a)),
      a,
    ]);
  }
  return profile;
}

function createPart(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  order: number,
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = order;
  mesh.frustumCulled = false;
  parent.add(mesh);
  return mesh;
}

const flip = [1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, -1, 1, 1];
const soft = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

const rendererCache = new WeakMap<HTMLCanvasElement, THREE.WebGLRenderer>();

export function createScene(root: HTMLElement): MorrowScene {
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  const iphoneSafari =
    typeof CSS !== "undefined" && CSS.supports("-webkit-touch-callout", "none");
  const canvas = root.querySelector<HTMLCanvasElement>(".scene")!;
  const stage = root.querySelector<HTMLElement>(".stage")!;

  let renderer = rendererCache.get(canvas);
  if (!renderer || renderer.getContext().isContextLost()) {
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "default",
      });
    } catch (error) {
      console.warn(
        "WebGL context unavailable (try closing/reopening this tab if Chrome blocked it after hot reloads):",
        error,
      );
      throw error;
    }
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.autoClear = false;
    rendererCache.set(canvas, renderer);
  }
  const activeRenderer = renderer;

  const onContextLost = (event: Event) => {
    event.preventDefault();
  };
  canvas.addEventListener("webglcontextlost", onContextLost, false);

  const world = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 100, 9000);
  const loader = new THREE.TextureLoader();

  const texturesToDispose: THREE.Texture[] = [];
  let disposed = false;

  function plain(r: number, g: number, b: number) {
    const texture = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1);
    texture.needsUpdate = true;
    texturesToDispose.push(texture);
    return texture;
  }

  function picture(name: string, r: number, g: number, b: number) {
    const slot: { value: THREE.Texture; ready?: Promise<void> } = {
      value: plain(r, g, b),
    };
    slot.ready = new Promise<void>((done) => {
      loader.load(
        `/images/ordexe/${name}.jpg`,
        (texture) => {
          if (disposed) {
            texture.dispose();
            done();
            return;
          }
          texture.flipY = false;
          texture.colorSpace = THREE.NoColorSpace;
          texture.anisotropy = 4;
          activeRenderer.initTexture(texture);
          texturesToDispose.push(texture);
          slot.value = texture;
          done();
        },
        undefined,
        () => done(),
      );
    });
    return slot;
  }

  const look: MorrowLook = {
    night: 0,
    morning: 0,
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
    shore: 1,
    word: 0,
    dusk: 1,
  };

  const edges = { above: new THREE.Color(), below: new THREE.Color() };
  const rims = { above: new THREE.Color(), below: new THREE.Color() };
  const shared: Record<string, THREE.IUniform> = {
    above: { value: rims.above },
    below: { value: rims.below },
    cover: { value: new THREE.Vector2() },
    bars: { value: iphoneSafari ? 1 : 0 },
    bottom: { value: window.innerHeight },
    size: { value: new THREE.Vector2(1440, 900) },
    ratio: { value: 1 },
    time: { value: 0 },
    sky: { value: new THREE.Vector3() },
    room: { value: new THREE.Vector3() },
    pole: { value: new THREE.Vector2() },
    lean: { value: new THREE.Vector2() },
    quiet: { value: new THREE.Vector4() },
    fine: { value: new THREE.Vector2() },
    eye: { value: 2000 },
  };
  for (const key of Object.keys(look) as Array<keyof MorrowLook>) {
    shared["u_" + key] = { value: look[key] };
  }

  const photos = {
    dawnPhoto: { value: plain(238, 245, 241), ready: Promise.resolve() },
    nightPhoto: { value: plain(8, 34, 28), ready: Promise.resolve() },
    morningPhoto: { value: plain(214, 236, 227), ready: Promise.resolve() },
    lampPhoto: picture("lamp", 46, 40, 42),
    moonPhoto: picture("moon", 34, 42, 56),
    sunPhoto: picture("sun", 222, 206, 184),
  };
  const firstPhotos = Promise.resolve();

  const plane = new THREE.PlaneGeometry(2, 2);

  function addLayer(
    fragment: string,
    order: number,
    options: THREE.ShaderMaterialParameters = {},
  ) {
    const mesh = new THREE.Mesh(
      plane,
      new THREE.ShaderMaterial({
        vertexShader: fullVertex,
        fragmentShader: common + fragment,
        uniforms: { ...shared, ...photos },
        depthTest: false,
        depthWrite: false,
        ...options,
      }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    world.add(mesh);
    return mesh;
  }

  addLayer(
    `
    void main() {
      vec2 p = pixel();
      vec3 color = vec3(0.);
      if (u_room < 1.) {
        vec2 uv = (p - sky.xy - lean * .3) / sky.z / vec2(1024., 860.);
        color = clouds(clamp(uv, 0., 1.));
      }
      if (u_room > 0.) {
        // Clean luminous white studio backdrop with subtle aveen.co royal-blue aura & drafting lines
        vec2 uvRoom = p / size;
        float rGrid = draftingLines(p, size, 0.0);
        vec3 studio = vec3(1.0, 1.0, 1.0);
        studio = mix(studio, vec3(0.91, 0.95, 1.00), blob(uvRoom, vec2(0.50, 0.56), vec2(0.46, 0.42)) * 0.85);
        studio = mix(studio, vec3(0.84, 0.91, 1.00), blob(uvRoom, vec2(0.18, 0.78), vec2(0.32, 0.28)) * 0.45);
        studio = mix(studio, vec3(0.86, 0.92, 1.00), blob(uvRoom, vec2(0.84, 0.26), vec2(0.30, 0.26)) * 0.42);
        studio = mix(studio, vec3(0.08, 0.30, 0.86), rGrid * 0.055);
        float open = smoothstep(0., 1., u_room * 2.2 - uvRoom.y * 0.25);
        color = mix(color, studio, open);
      }
      color = mix(color, above, bars * smoothstep(70., 0., p.y));
      color += (hash(gl_FragCoord.xy * .013 + 3.7) - .5) / 160.;
      gl_FragColor = vec4(color, 1.);
    }
  `,
    0,
  );

  const over: THREE.ShaderMaterialParameters = {
    transparent: true,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
  };

  const front = addLayer(
    `
    void main() {
      vec2 p = pixel();
      vec2 spot = (p - sky.xy - lean) / sky.z;
      vec2 uv = clamp(spot / vec2(1024., 860.), 0., 1.);
      float wave = sin(spot.x * .009 + time * .35) * 18. + cos(spot.x * .017 - time * .22) * 10.;
      float crest = 555. + .0009 * pow(spot.x - 512., 2.) + wave;
      float thick = smoothstep(crest - 24., crest + 110., spot.y);
      float haze = .24 * smoothstep(crest - 110., crest + 30., spot.y) * (0.5 + 0.5 * sin(uv.x * 7. + time * .25));
      float alpha = clamp(thick * .78 + haze, 0., 1.) * u_mist * smoothstep(0.0, 0.35, u_night + u_morning);
      if (alpha < .003) discard;
      gl_FragColor = vec4(clouds(uv) * alpha, alpha);
    }
  `,
    20,
    over,
  );

  const melt = addLayer(
    `
    void main() {
      float alpha = smoothstep(bottom - 96., bottom, pixel().y);
      if (alpha < .003) discard;
      gl_FragColor = vec4(below * alpha, alpha);
    }
  `,
    21,
    over,
  );
  melt.visible = iphoneSafari;

  const wash = addLayer(
    `
    void main() {
      vec2 uv = pixel() / size;
      float alpha = smoothstep(0., 1., u_wash * 2.2 - uv.x * .85 - uv.y * .35);
      if (u_morning > 0.) alpha = 1. - smoothstep(u_shore, u_shore + .56, uv.y - .12 * wisps(uv * vec2(3., 5.) + time * .05));
      alpha = mix(alpha, cover.x, bars * smoothstep(70., 0., pixel().y));
      alpha = mix(alpha, cover.y, bars * smoothstep(bottom - 96., bottom, pixel().y));
      gl_FragColor = vec4(vec3(1., 1., 1.) * alpha, alpha);
    }
  `,
    30,
    over,
  );

  const light = {
    top: new THREE.Color(),
    horizon: new THREE.Color(),
    ground: new THREE.Color(),
    glow: new THREE.Color(),
    key: new THREE.Color(),
  };
  const lit = {
    top: { value: light.top },
    horizon: { value: light.horizon },
    ground: { value: light.ground },
    glow: { value: light.glow },
    key: { value: light.key },
  };

  type PaletteKey = "dawn" | "night" | "morning" | "lamp" | "moon" | "sun";
  type ColorSlot =
    | "top"
    | "horizon"
    | "ground"
    | "glow"
    | "key"
    | "above"
    | "below";

  const rawPalettes: Record<PaletteKey, Record<ColorSlot, string>> = {
    dawn: {
      top: "#f4f8ff",
      horizon: "#dfe9ff",
      ground: "#6da4f8",
      glow: "#3b82f6",
      key: "#ffffff",
      above: "#f4f8ff",
      below: "#8ab8ff",
    },
    night: {
      top: "#071026",
      horizon: "#1d4ed8",
      ground: "#0c1938",
      glow: "#38a3ff",
      key: "#dbeafe",
      above: "#050b1c",
      below: "#0d1f48",
    },
    morning: {
      top: "#dbeafe",
      horizon: "#93c5fd",
      ground: "#3b82f6",
      glow: "#eff6ff",
      key: "#ffffff",
      above: "#dce8fc",
      below: "#7bb1fc",
    },
    lamp: {
      top: "#29403b",
      horizon: "#5e6e64",
      ground: "#382419",
      glow: "#ffc982",
      key: "#ffdfb0",
      above: "#1b2e2a",
      below: "#24150d",
    },
    moon: {
      top: "#1b2f2b",
      horizon: "#38524c",
      ground: "#1d1410",
      glow: "#5f8f82",
      key: "#8ab8ac",
      above: "#162623",
      below: "#170f0b",
    },
    sun: {
      top: "#c4c1b7",
      horizon: "#eae5da",
      ground: "#63412b",
      glow: "#fff0d0",
      key: "#fff6e3",
      above: "#c2bfb5",
      below: "#472c1c",
    },
  };

  const palettes = {} as Record<PaletteKey, Record<ColorSlot, THREE.Color>>;
  for (const name of Object.keys(rawPalettes) as PaletteKey[]) {
    palettes[name] = {} as Record<ColorSlot, THREE.Color>;
    for (const part of Object.keys(rawPalettes[name]) as ColorSlot[]) {
      palettes[name][part] = new THREE.Color().setStyle(
        rawPalettes[name][part],
        THREE.LinearSRGBColorSpace,
      );
    }
  }
  const paper = new THREE.Color().setStyle(
    "#ffffff",
    THREE.LinearSRGBColorSpace,
  );

  function solid(
    fragment: string,
    uniforms: Record<string, THREE.IUniform> = {},
    options: THREE.ShaderMaterialParameters = {},
  ) {
    return new THREE.ShaderMaterial({
      vertexShader: solidVertex,
      fragmentShader: solidCommon + fragment,
      uniforms: { ...lit, eye: shared.eye, ...uniforms },
      ...options,
    });
  }

  const both: THREE.ShaderMaterialParameters = { side: THREE.FrontSide };
  const displayOptions: THREE.ShaderMaterialParameters = {
    transparent: true,
    blending: THREE.NoBlending,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  };

  function buildIphone() {
    const group = new THREE.Group() as THREE.Group & { display?: THREE.Mesh };
    const silver = solid(
      metalCode,
      {
        tint: { value: new THREE.Color(0.9, 0.92, 0.95) },
        bands: { value: new THREE.Vector2(206, 378) },
      },
      both,
    );
    const glass = solid(glassCode, { shine: { value: 1 } }, both);
    const body = outline(432, 904, 86);
    const face = outline(432 - 12, 904 - 12, 80);
    const display = outline(402, 874, 77);
    createPart(group, slab(body, rounded(52, 8)), silver, 2);
    createPart(group, cap(body, 7.4, 26), silver, 2);
    createPart(group, cap(body, 4, -26), silver, 2);
    createPart(group, slab(face, rounded(6, 1.6)), glass, 3).position.z = 24.6;
    createPart(group, cap(face, 1.4, 27.6), glass, 3);
    group.display = createPart(
      group,
      cap(display, 0, 27.7),
      solid(displayCode, { gloss: { value: 1 } }, displayOptions),
      4,
    );
    const sideButton = (x: number, y: number, length: number) => {
      const mesh = createPart(
        group,
        slab(outline(17, length, 8.4, 10), rounded(8, 1.6)),
        silver,
        2,
      );
      const lid = createPart(
        group,
        cap(outline(17, length, 8.4, 10), 1.6, 4),
        silver,
        2,
      );
      for (const item of [mesh, lid]) {
        item.rotation.y = (Math.sign(x) * Math.PI) / 2;
        item.position.set(x, y, 0);
      }
    };
    sideButton(215, 142, 101);
    sideButton(-215, 277, 34);
    sideButton(-215, 201, 64);
    sideButton(-215, 122, 64);
    group.rotation.order = "YXZ";
    world.add(group);
    return group;
  }

  function buildAppleWatch() {
    const group = new THREE.Group() as THREE.Group & { display?: THREE.Mesh };
    const dark = solid(
      metalCode,
      {
        tint: { value: new THREE.Color(0.62, 0.65, 0.7) },
        bands: { value: new THREE.Vector2(999, 999) },
      },
      both,
    );
    const glass = solid(glassCode, { shine: { value: 1.2 } }, both);
    const rubber = solid(
      `
      void main() {
        vec3 view = normalize(vec3(0., 0., eye) - spot);
        vec3 n = normalize(facing);
        n *= sign(dot(n, view));
        float rim = pow(1. - max(dot(n, view), 0.), 2.2);
        vec3 soft = around(normalize(n + vec3(0., .25, .2)), 1.);
        gl_FragColor = vec4(soft * (.1 + rim * .24) + vec3(.012, .016, .022), 1.);
      }
    `,
      {},
      { side: THREE.DoubleSide },
    );
    const body = outline(236, 276, 80);
    createPart(group, slab(body, rounded(56, 24, 14)), dark, 2);
    createPart(group, cap(body, 24, -28), dark, 2);
    const face = outline(222, 262, 74);
    createPart(group, slab(face, rounded(20, 9, 12)), glass, 3).position.z = 21;
    createPart(group, cap(face, 9, 31), glass, 3);
    group.display = createPart(
      group,
      cap(outline(202, 240, 62), 0, 31.1),
      solid(displayCode, { gloss: { value: 1 } }, displayOptions),
      4,
    );
    const crown = createPart(
      group,
      new THREE.CylinderGeometry(21, 21, 13, 48),
      dark,
      2,
    );
    crown.rotation.z = Math.PI / 2;
    crown.position.set(121, 52, 2);
    const side = createPart(
      group,
      slab(outline(15, 70, 7, 10), rounded(6, 1.5)),
      dark,
      2,
    );
    side.rotation.y = Math.PI / 2;
    side.position.set(118, -42, 2);

    const curvePts: Array<[number, number]> = [
      [106, -2],
      [150, -24],
      [186, -72],
      [201, -140],
      [192, -212],
      [150, -282],
      [80, -324],
      [0, -338],
    ];
    const mirrored = curvePts.flatMap(([y, z], i, half) =>
      i < half.length - 1
        ? [[y, z]]
        : [
            [y, z],
            ...half
              .slice(0, -1)
              .reverse()
              .map(([hy, hz]) => [-hy, hz]),
          ],
    );
    const band = new THREE.CatmullRomCurve3(
      mirrored.map(([y, z]) => new THREE.Vector3(0, y, z)),
    );
    const rows = 120;
    const across = 20;
    const position: number[] = [];
    const index: number[] = [];
    for (let r = 0; r <= rows; r++) {
      const t = r / rows;
      const at = band.getPoint(t);
      const way = band.getTangent(t);
      const near = Math.min(t, 1 - t);
      const wide = (166 - 22 * Math.min(near * 9, 1)) / 2;
      for (let i = 0; i <= across; i++) {
        const u = -Math.cos((i / across) * Math.PI);
        const thick = 11 * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 5));
        position.push(u * wide, at.y - way.z * thick, at.z + way.y * thick);
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let i = 0; i < across; i++) {
        const a = r * (across + 1) + i;
        const b = a + across + 1;
        index.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const loop = new THREE.BufferGeometry();
    loop.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(position, 3),
    );
    loop.setIndex(index);
    loop.computeVertexNormals();
    createPart(group, loop, rubber, 2);
    group.rotation.order = "YXZ";
    world.add(group);
    return group;
  }

  const phone: DeviceState = {
    x: 0,
    y: 900,
    z: 0,
    s: 0.83,
    rx: 0,
    ry: 0,
    rz: 0,
    body: buildIphone(),
    lift: 27.7,
  };
  const watch: DeviceState = {
    x: 0,
    y: 2000,
    z: 0,
    s: 0.83,
    rx: 0,
    ry: 0,
    rz: 0,
    body: buildAppleWatch(),
    lift: 31.1,
  };

  const wordCanvas = document.createElement("canvas");
  const wordTexture = new THREE.CanvasTexture(wordCanvas);
  wordTexture.colorSpace = THREE.NoColorSpace;
  texturesToDispose.push(wordTexture);

  const wordMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: { image: { value: wordTexture }, show: { value: 0 } },
      vertexShader: `varying vec2 uv2; void main() { uv2 = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `varying vec2 uv2; uniform sampler2D image; uniform float show; void main() { float a = texture2D(image, uv2).a * show; gl_FragColor = vec4(vec3(.965, .976, .988), a); }`,
    }),
  );
  wordMesh.renderOrder = 1;
  wordMesh.visible = false;
  world.add(wordMesh);
  const wordmark: { y: number; width: number; ratio?: number } = {
    y: 0,
    width: 1,
    ratio: 1,
  };

  async function writeWord(text: string, family: string) {
    await document.fonts.load(`400 200px ${family}`);
    if (disposed) return;
    const ctx = wordCanvas.getContext("2d");
    if (!ctx) return;
    const size = small ? 420 : 900;
    wordCanvas.width = size * 4.2;
    wordCanvas.height = size * 1.2;
    ctx.font = `400 ${size}px ${family}`;
    ctx.letterSpacing = `${-size * 0.05}px`;
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#fff";
    const ink = ctx.measureText(text);
    const wide = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight;
    ctx.fillText(
      text,
      (wordCanvas.width - wide) / 2 + ink.actualBoundingBoxLeft,
      size * 0.9,
    );
    wordmark.ratio = wordCanvas.width / wide;
    wordTexture.needsUpdate = true;
  }

  const place = new THREE.Matrix4();
  const liftMat = new THREE.Matrix4();

  function follow(
    element: HTMLElement | null | undefined,
    device: DeviceState,
  ) {
    if (!element) return;
    const hidden = !device.body.visible;
    element.style.visibility = hidden ? "hidden" : "visible";
    if (hidden) return;
    place.multiplyMatrices(
      device.body.matrixWorld,
      liftMat.makeTranslation(0, 0, device.lift),
    );
    const m = place.elements.map((value, i) => (value * flip[i]).toFixed(5));
    element.style.transform = `translate(-50%, -50%) perspective(${shared.eye.value}px) matrix3d(${m})`;
  }

  const view = { width: 0, height: 0, tall: 0, ratio: 0 };
  const frame: SceneFrame = {
    horizon: 0.73,
    roomY: 0.51,
    quiet: { x: 0, y: 0, width: 0, height: 0 },
  };

  function resize() {
    const width = canvas.clientWidth;
    const height = stage.clientHeight;
    const tall = Math.max(height, canvas.clientHeight);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (
      width === view.width &&
      height === view.height &&
      tall === view.tall &&
      ratio === view.ratio
    ) {
      return false;
    }
    if (!width || !height) return false;
    Object.assign(view, { width, height, tall, ratio });
    activeRenderer.setPixelRatio(ratio);
    activeRenderer.setSize(width, tall, false);
    shared.size.value.set(width, tall);
    shared.ratio.value = ratio;
    const eye = height / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.position.z = eye;
    camera.near = eye * 0.2;
    camera.far = eye * 3;
    camera.setViewOffset(width, height, 0, 0, width, tall);
    shared.eye.value = eye;
    return true;
  }

  function roomFit(push: number) {
    const { width, height, tall } = view;
    const fit =
      Math.max(width / 1024, tall / 860, (tall - height * frame.roomY) / 429) *
      push;
    const left = Math.min(
      0,
      Math.max(width - 1024 * fit, width / 2 - 511 * fit),
    );
    const high = Math.min(
      0,
      Math.max(tall - 860 * fit, height * frame.roomY - 431 * fit),
    );
    return { fit, left, high, x: left + 511 * fit, y: high + 431 * fit };
  }

  const tempColor = new THREE.Color();

  function draw(
    flow: number,
    screens: { phone?: HTMLElement | null; watch?: HTMLElement | null } = {},
    lean = { x: 0, y: 0 },
  ) {
    if (disposed || !view.width || !view.height) return;
    const { width, height, tall } = view;
    shared.time.value = flow;
    shared.bottom.value = window.innerHeight;
    shared.lean.value.set(-lean.x * 22, -lean.y * 9);
    for (const key of Object.keys(look) as Array<keyof MorrowLook>) {
      shared["u_" + key].value = look[key];
    }

    const scale =
      Math.max(
        width / 1024,
        (height * 0.5) / 363,
        (height * frame.horizon) / 620,
      ) *
      look.zoom *
      1.035;
    shared.sky.value.set(
      width / 2 - 512 * scale,
      height * (frame.horizon + look.drop) - 497 * scale,
      scale,
    );

    const { fit, left, high, x, y } = roomFit(look.push);
    shared.room.value.set(left, high, fit);
    shared.quiet.value.set(
      frame.quiet.x,
      frame.quiet.y,
      frame.quiet.width / 2,
      frame.quiet.height / 2,
    );
    const wide = small ? 1536 : 3072;
    const sharp = shared.ratio.value * 1024;
    shared.fine.value.set(
      Math.max(0, Math.log2(wide / (scale * sharp))),
      Math.max(0, Math.log2(wide / (fit * sharp))),
    );
    shared.pole.value.set(width * (width < 820 ? 0.2 : 0.06), height * 0.1);
    frame.dock = { x: x - width / 2, y: height / 2 - y, s: (fit * 94) / 340 };

    for (const part of ["top", "horizon", "ground", "glow", "key"] as const) {
      const color = light[part]
        .copy(palettes.dawn[part])
        .lerp(palettes.night[part], look.night)
        .lerp(palettes.morning[part], look.morning);
      if (look.room > 0) {
        tempColor
          .copy(palettes.lamp[part])
          .lerp(palettes.moon[part], look.moon)
          .lerp(palettes.sun[part], look.sun);
        color.lerp(tempColor, look.room);
      }
    }

    for (const side of ["above", "below"] as const) {
      const low = side === "below" ? 1 : 0;
      const at = (low * window.innerHeight) / tall;
      const color = rims[side].copy(palettes.dawn[side]);
      color
        .lerp(palettes.night[side], soft(look.night * 1.7))
        .lerp(palettes.morning[side], look.morning);
      if (look.room > 0) {
        tempColor
          .copy(palettes.lamp[side])
          .lerp(palettes.moon[side], soft(look.moon * 1.8 - 0.45));
        tempColor.lerp(
          palettes.sun[side],
          soft(look.sun * 2.3 - 0.525 - low * 0.25),
        );
        color.lerp(tempColor, soft(look.room * 2.6 - 0.825 - low * 0.08));
      }
      const cover = look.morning
        ? 1 - soft((at - 0.06 - look.shore) / 0.56)
        : soft(look.wash * 2.2 - 0.425 - at * 0.35);
      shared.cover.value.setComponent(low, cover);
      edges[side].copy(color).lerp(paper, cover);
    }

    for (const device of [phone, watch]) {
      device.body.visible =
        Math.abs(device.y) < tall - height * 0.5 + 470 * device.s &&
        Math.abs(device.x) < width * 0.5 + 470 * device.s;
      device.body.position.set(device.x, device.y, device.z);
      device.body.rotation.set(device.rx, device.ry, device.rz);
      device.body.scale.setScalar(device.s);
      device.body.updateMatrixWorld();
    }
    follow(screens.phone, phone);
    follow(screens.watch, watch);

    // Giant 3D wordmark disabled per user request
    wordMesh.visible = false;
    front.visible = look.mist > 0.002 && look.room < 1;
    wash.visible = look.wash > 0;
    activeRenderer.render(world, camera);
  }

  function dispose() {
    disposed = true;
    canvas.removeEventListener("webglcontextlost", onContextLost, false);
    world.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    texturesToDispose.forEach((t) => t.dispose());
    activeRenderer.renderLists.dispose();
    if (!canvas.isConnected) {
      activeRenderer.dispose();
      rendererCache.delete(canvas);
    }
  }

  return {
    look,
    phone,
    watch,
    frame,
    view,
    edges,
    iphoneSafari,
    wordmark,
    firstPhotos,
    resize,
    roomFit,
    writeWord,
    draw,
    dispose,
  };
}
