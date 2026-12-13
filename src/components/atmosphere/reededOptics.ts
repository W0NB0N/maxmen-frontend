// Reeded (fluted) glass, drawn by one small WebGL canvas.
// Optics ported from the brand-redesign study (projects/brand-redesign/site/src/motion/glass.ts):
// each vertical rib is a cylindrical lens that samples the scene behind it from a bent position,
// smears it up and down, the rib edges shade, and a thin highlight runs down each rib.
// The scene behind the glass is either drawn (soft lights and an out-of-focus figure: nobody to
// recognise) or a photo. A second photo can be revealed: `clear` 0 -> 1 straightens the ribs and
// crossfades to it (the medication tile). Light mode: pale ground, soft grey-and-white rib lines.
// The scene leans a little toward the pointer. Framework-free: ReededGlass.tsx and MedSwitch.tsx use it. (Not named reededGlass.ts: on Windows that
// collides with ReededGlass.tsx, and the bundler picks the .tsx.)

export type ReedLight = {
  /** Centre, as a share of the canvas (0..1, from the top-left). */
  x: number; y: number;
  /** Radius, as a share of the canvas height. */
  r: number;
  /** Colour, "#RRGGBB". */
  color: string;
  /** Strength, about 0.3 to 1.2. */
  strength?: number;
};

export type ReedFigure = {
  /** Head centre, as a share of the canvas. */
  x: number; y: number;
  /** Head radius, as a share of the canvas height (the body is about 8 heads tall). */
  size: number;
  /** Colours from the head down to the waist. */
  top: string; bottom: string;
  /** How out of focus, in head radii (about 0.4 to 1.2). */
  soft?: number;
};

/** A photo and where it sits, in CSS px of the canvas: [left, top, width, height]. */
export type ReedPhoto = { image: TexImageSource & { width: number; height: number }; fit: [number, number, number, number] };

export type ReedOptions = {
  lights?: ReedLight[];
  figure?: ReedFigure | null;
  /** Ground colour behind everything (drawn scenes). */
  base?: string;
  /** Pale ground: rib lines are grey and white, lights darken rather than glow. */
  light?: boolean;
  /** Rib width in CSS px. */
  rib?: number;
  /** 0 = thick fluted glass, 1 = clear. */
  focus?: number;
  /** Where the glass thickens, as shares of the width: [from, to]. [0, 0] = even everywhere. */
  ramp?: [number, number];
  /** Vertical smear inside the ribs, as a share of the canvas height (0 to about 0.08). */
  smear?: number;
  /** Grain strength (0 to about 0.1). */
  grain?: number;
  /** How far the scene leans toward the pointer, as a share of the canvas (0 to about 0.1). */
  pull?: number;
  /** A haze laid over the scene behind the glass: colour and amount (0..1). */
  frost?: string; frostAmt?: number;
  /** Duotone the photo behind the glass toward a colour (0..1). */
  tint?: string; tintAmt?: number;
};

const MAX = 4;

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes, uRamp, uPull, uShift;
uniform float uTime, uRib, uFocus, uGrain, uLight, uSmear, uClear, uFrostAmt, uTintAmt;
uniform vec3 uBase, uFrost, uTint;
uniform vec4 uL[${MAX}];
uniform vec3 uC[${MAX}];
uniform vec4 uFig;          // head x, y (share), head radius (share of height), soft
uniform vec3 uFigTop, uFigBot;
uniform float uFigOn, uPhotoA, uPhotoB;
uniform sampler2D uA, uB;
uniform vec4 uFitA, uFitB;  // photo rects in css px: left, top, width, height

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float smin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }

// A standing figure, in head radii, origin at the head centre, y down.
float figure(vec2 p) {
  float head = length(p * vec2(1.0, 0.88)) - 1.0;
  float neck = sdBox(p - vec2(0.0, 1.35), vec2(0.42, 0.55), 0.2);
  float shoulders = length((p - vec2(0.0, 2.75)) / vec2(2.2, 1.0)) - 1.0;
  float torso = sdBox(p - vec2(0.0, 6.0), vec2(1.85 - 0.06 * (p.y - 3.0), 3.6), 0.9);
  float body = smin(smin(neck, shoulders, 0.6), torso, 0.9);
  return min(head, body);
}

vec3 photo(sampler2D tex, vec4 fit, vec2 s) { return texture2D(tex, clamp((s - fit.xy) / fit.zw, 0.002, 0.998)).rgb; }

// What sits behind the glass.
vec3 scene(vec2 src, float t) {
  vec2 pull = uPull * uRes;
  if (uPhotoA > 0.5) {
    vec3 c = photo(uA, uFitA, src + pull * 1.4 + uShift);
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    return mix(c, uTint * (0.35 + 1.35 * l), uTintAmt);
  }
  vec3 col = uBase;
  float breathe = 0.95 + 0.05 * sin(t * 0.8);
  for (int i = 0; i < ${MAX}; i++) {
    vec4 L = uL[i];
    if (L.w <= 0.0) continue;
    vec2 c = L.xy * uRes + pull * (0.6 + 0.4 * float(i));
    c += vec2(sin(t * 0.31 + float(i) * 1.7), cos(t * 0.27 + float(i))) * uRes.y * 0.012;
    float d = length(src - c) / (L.z * uRes.y);
    float a = exp(-d * d * 2.2) * L.w * breathe;
    col = mix(col + uC[i] * a, mix(col, uC[i], clamp(a, 0.0, 1.0)), uLight);
  }
  if (uFigOn > 0.5) {
    float s = uFig.z * uRes.y;
    vec2 hc = uFig.xy * uRes + pull * 1.4 + vec2(sin(t * 0.4), 0.0) * s * 0.06;
    vec2 p = (src - hc) / s;
    float m = 1.0 - smoothstep(-uFig.w, uFig.w, figure(p));
    col = mix(col, mix(uFigTop, uFigBot, clamp(p.y / 8.0, 0.0, 1.0)), m);
  }
  float n = noise(src / uRes.y * 2.2 + vec2(t * 0.03, -t * 0.02));
  return col * mix(0.92 + 0.16 * n, 0.985 + 0.03 * n, uLight);
}

void main() {
  float t = uTime;
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;                 // css px, origin top-left
  float ramp = uRamp.y > uRamp.x ? smoothstep(uRamp.x, uRamp.y, vUv.x) : 1.0;
  float glass = (1.0 - uFocus) * mix(0.07, 1.0, ramp * ramp) * (1.0 - smoothstep(0.0, 0.78, uClear));
  float rib = max(uRib, 6.0);
  float u = fract(px.x / rib) - 0.5;                           // position inside one flute
  float centre = (floor(px.x / rib) + 0.5) * rib;
  float bend = u / 0.36 * (0.72 + 1.12 * u * u);               // cylindrical lens
  vec2 src = vec2(mix(px.x, centre + rib * bend, glass), px.y);

  // the ribs smear what's behind them up and down
  float sm = uSmear * uRes.y * glass;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 7; i++) {
    float o = (float(i) - 3.0) / 3.0;
    col += scene(src + vec2(0.0, o * sm), t) * (1.0 - 0.5 * abs(o));
  }
  col /= 5.0;                                                  // the weights above sum to 5
  col = mix(col, uFrost, uFrostAmt);
  if (uPhotoB > 0.5) col = mix(col, photo(uB, uFitB, src), smoothstep(0.25, 0.85, uClear));

  float edge = smoothstep(0.3, 0.5, abs(u));
  float line = 1.0 - smoothstep(0.0, 0.06, 0.5 - abs(u));      // the seam between ribs
  float spec = smoothstep(0.14, 0.22, u) * (1.0 - smoothstep(0.22, 0.32, u));
  float shade = 1.0 - edge * mix(0.45, 0.12, uLight) * glass - line * mix(0.04, 0.08, uLight) * glass;
  col = col * shade + spec * mix(0.07, 0.12, uLight) * glass;

  col += (hash(px + fract(t * 7.0) * 113.0) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`;

const rgb = (hex: string) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};

type Full = Required<Omit<ReedOptions, "figure">> & { figure: ReedFigure | null };

/** Draws on `canvas`; returns null if WebGL is unavailable (keep the CSS fallback). */
export function mountReededGlass(canvas: HTMLCanvasElement, opts: ReedOptions) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "low-power" });
  // A context lost earlier on this canvas (a remount) can't draw: fall back.
  if (!gl || gl.isContextLost()) return null;

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("reededGlass:", gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(prog));
    return null;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = {
    res: U("uRes"), time: U("uTime"), rib: U("uRib"), focus: U("uFocus"), grain: U("uGrain"), light: U("uLight"), smear: U("uSmear"),
    ramp: U("uRamp"), pull: U("uPull"), shift: U("uShift"), clear: U("uClear"), base: U("uBase"), L: U("uL"), C: U("uC"),
    fig: U("uFig"), figTop: U("uFigTop"), figBot: U("uFigBot"), figOn: U("uFigOn"),
    frost: U("uFrost"), frostAmt: U("uFrostAmt"), tint: U("uTint"), tintAmt: U("uTintAmt"),
    photoA: U("uPhotoA"), photoB: U("uPhotoB"), A: U("uA"), B: U("uB"), fitA: U("uFitA"), fitB: U("uFitB"),
  };
  gl.uniform1i(u.A, 0);
  gl.uniform1i(u.B, 1);

  let o: Full = {
    lights: [], figure: null, base: "#0E2A2D", light: false, rib: 18, focus: 0, ramp: [0, 0], smear: 0.03, grain: 0.06, pull: 0.04,
    frost: "#000000", frostAmt: 0, tint: "#000000", tintAmt: 0, ...opts,
  } as Full;
  const pull = { x: 0, y: 0, tx: 0, ty: 0 };
  const textures: (WebGLTexture | null)[] = [null, null];

  const setOptions = (next: Partial<ReedOptions>) => {
    o = { ...o, ...next } as Full;
    const L = new Float32Array(MAX * 4), C = new Float32Array(MAX * 3);
    o.lights.slice(0, MAX).forEach((l, i) => {
      L.set([l.x, l.y, l.r, l.strength ?? 0.8], i * 4);
      C.set(rgb(l.color), i * 3);
    });
    gl.uniform4fv(u.L, L);
    gl.uniform3fv(u.C, C);
    gl.uniform3fv(u.base, rgb(o.base));
    gl.uniform1f(u.light, o.light ? 1 : 0);
    gl.uniform1f(u.rib, o.rib);
    gl.uniform1f(u.focus, o.focus);
    gl.uniform2f(u.ramp, o.ramp[0], o.ramp[1]);
    gl.uniform1f(u.smear, o.smear);
    gl.uniform1f(u.grain, o.grain);
    gl.uniform3fv(u.frost, rgb(o.frost));
    gl.uniform1f(u.frostAmt, o.frostAmt);
    gl.uniform3fv(u.tint, rgb(o.tint));
    gl.uniform1f(u.tintAmt, o.tintAmt);
    const f = o.figure;
    gl.uniform1f(u.figOn, f ? 1 : 0);
    if (f) {
      gl.uniform4f(u.fig, f.x, f.y, f.size, f.soft ?? 0.7);
      gl.uniform3fv(u.figTop, rgb(f.top));
      gl.uniform3fv(u.figBot, rgb(f.bottom));
    }
  };
  setOptions({});

  /** Photo behind the glass (slot 0) and the photo revealed when clear (slot 1); null removes it. */
  const setPhoto = (slot: 0 | 1, p: ReedPhoto | null) => {
    gl.activeTexture(slot ? gl.TEXTURE1 : gl.TEXTURE0);
    if (p) {
      if (!textures[slot]) {
        textures[slot] = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, textures[slot]);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      }
      gl.bindTexture(gl.TEXTURE_2D, textures[slot]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, p.image);
      gl.uniform4f(slot ? u.fitB : u.fitA, ...p.fit);
    }
    gl.uniform1f(slot ? u.photoB : u.photoA, p ? 1 : 0);
  };
  /** Move a photo without re-uploading it. */
  const setFit = (slot: 0 | 1, fit: [number, number, number, number]) => gl.uniform4f(slot ? u.fitB : u.fitA, ...fit);

  const resize = (dprCap = 1.5) => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, dprCap);
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.res, w, h);
    return { w, h };
  };
  resize();

  /** Pointer position as a share of the canvas (0..1), or null to let go. */
  const point = (p: { x: number; y: number } | null) => {
    pull.tx = p ? (p.x - 0.5) * o.pull * 2 : 0;
    pull.ty = p ? (p.y - 0.5) * o.pull * 2 : 0;
  };

  /** One frame. `clear` 0..1 straightens the glass toward the revealed photo; `shift` moves the photo behind (px). */
  const draw = (t: number, frame: { clear?: number; shift?: [number, number]; damp?: number } = {}) => {
    const k = frame.damp ?? 1;
    pull.x += (pull.tx * k - pull.x) * 0.06;
    pull.y += (pull.ty * k - pull.y) * 0.06;
    gl.uniform1f(u.time, t);
    gl.uniform2f(u.pull, pull.x, pull.y);
    gl.uniform1f(u.clear, frame.clear ?? 0);
    gl.uniform2f(u.shift, frame.shift?.[0] ?? 0, frame.shift?.[1] ?? 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    draw, resize, point, setOptions, setPhoto, setFit,
    // Free what we made but keep the context: losing it would leave a remounted canvas (React
    // Strict Mode in development, fast refresh) without WebGL.
    destroy: () => {
      textures.forEach((t) => t && gl.deleteTexture(t));
      gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs); gl.deleteBuffer(buf);
    },
  };
}
