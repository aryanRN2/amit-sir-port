"use client";

/*
 * Particle Agent: a faceless figure made of particles that shows what an AI
 * agent is doing: listening, thinking, reading, speaking and more.
 *
 * Plain WebGL, no 3D library. One component, no dependencies beyond React.
 * The head follows the cursor while the agent is idle and holds still in
 * every other state, so the state is what you see.
 */

import { useEffect, useRef, useSyncExternalStore } from "react";
import { buildLogoShape, type ParticleForm } from "./particle-shapes";

export type { ParticleForm };

/* ───────────────────────────── Shapes ───────────────────────────── */

interface Shape {
  pos: Float32Array;
  nor: Float32Array;
}

type Vec3 = [number, number, number];

function mulberry(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

function smooth(a: number, b: number, x: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function smoothMax(a: number, b: number, k: number) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + h * h * k * 0.25;
}

function normalize(v: Vec3): Vec3 {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

function collect(count: number, each: (i: number) => [Vec3, Vec3]): Shape {
  const pos = new Float32Array(count * 3);
  const nor = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const [p, n] = each(i);
    pos.set(p, i * 3);
    nor.set(n, i * 3);
  }
  return { pos, nor };
}

/* ───────────────────────────── Bust ───────────────────────────── */

const BUST_TOP = 1;
const BUST_BOTTOM = -1.1;
const BUST_LIFT = 0.05;

const NECK = 0.16;
const SHOULDER = 1.0;
const COLLAR = -0.1;

function section(y: number) {
  const t = (y - 0.5) / 0.5;
  let hx = 0;
  let hz = 0;
  if (Math.abs(t) < 1) {
    const c = Math.sqrt(1 - t * t);
    hx = 0.37 * c * (1 + 0.3 * t);
    hz = 0.42 * c * (1 + 0.2 * t);
  }

  let bx = 0;
  let bz = 0;
  if (y < 0.3) {
    const slope = NECK + (COLLAR - y) * 1.9;
    bx = -smoothMax(-smoothMax(NECK, slope, 0.16), -SHOULDER, 0.3);
    bz = NECK + 0.14 * smooth(COLLAR, COLLAR - 0.5, y);
  }

  return {
    rx: smoothMax(hx, bx, 0.03),
    rz: smoothMax(hz, bz, 0.03),
    cz: -0.03 + 0.07 * smooth(-0.1, 0.25, y),
    n: 2 + 0.6 * smooth(COLLAR - 0.05, COLLAR - 0.55, y),
  };
}

function bustPoint(y: number, theta: number): Vec3 {
  const { rx, rz, cz, n } = section(y);
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const e = 2 / n;
  return [
    rx * Math.sign(c) * Math.abs(c) ** e,
    y,
    cz + rz * Math.sign(s) * Math.abs(s) ** e,
  ];
}

function buildBust(count: number): Shape {
  const rand = mulberry(7);

  const STEPS = 600;
  const dy = (BUST_TOP - BUST_BOTTOM) / STEPS;
  const cdf = new Float32Array(STEPS);
  let total = 0;
  for (let i = 0; i < STEPS; i++) {
    const a = section(BUST_TOP - i * dy);
    const b = section(BUST_TOP - (i + 1) * dy);
    const girth = a.rx + a.rz + b.rx + b.rz;
    const slope = Math.hypot(dy, (b.rx + b.rz - a.rx - a.rz) / 2);
    total += girth * slope;
    cdf[i] = total;
  }

  const EPS = 0.004;

  return collect(count, () => {
    const pick = rand() * total;
    let lo = 0;
    let hi = STEPS - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cdf[mid] < pick) lo = mid + 1;
      else hi = mid;
    }
    const y = BUST_TOP - (lo + rand()) * dy;

    const { rx, rz } = section(y);
    const big = Math.max(rx, rz) || 1;
    let theta = 0;
    for (let tries = 0; tries < 12; tries++) {
      theta = rand() * Math.PI * 2;
      const speed = Math.hypot(rx * Math.sin(theta), rz * Math.cos(theta));
      if (rand() * big <= speed) break;
    }

    const p = bustPoint(y, theta);

    const a = bustPoint(y, theta + EPS);
    const b = bustPoint(y, theta - EPS);
    const c = bustPoint(y + EPS, theta);
    const d = bustPoint(y - EPS, theta);
    const tu: Vec3 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const tv: Vec3 = [c[0] - d[0], c[1] - d[1], c[2] - d[2]];
    let n = normalize([
      tu[1] * tv[2] - tu[2] * tv[1],
      tu[2] * tv[0] - tu[0] * tv[2],
      tu[0] * tv[1] - tu[1] * tv[0],
    ]);
    const out = p[0] * n[0] + (Math.max(0, y - 0.5) + 0.05) * n[1] + (p[2] - section(y).cz) * n[2];
    if (out < 0) n = [-n[0], -n[1], -n[2]];

    p[1] += BUST_LIFT;
    return [p, n];
  });
}

/* ───────────────────────────── Eyes ───────────────────────────── */

const EYE = {
  x: 0.15,
  y: BUST_LIFT + 0.47,
  halfWidth: 0.066,
  halfHeight: 0.02,
};

function buildEyes(count: number): Shape {
  const rand = mulberry(83);
  return collect(count, (i) => {
    const side = i % 2 === 0 ? 1 : -1;

    let u = 0;
    let v = 0;
    do {
      u = rand() * 2 - 1;
      v = rand() * 2 - 1;
    } while (Math.abs(v) > (1 - u * u) ** 0.7);

    const x = side * (EYE.x + u * EYE.halfWidth);
    const y = EYE.y + v * EYE.halfHeight + 0.012 * u;

    const { rx, rz, cz, n } = section(y - BUST_LIFT);
    const fx = Math.min(0.999, Math.abs(x) / rx);
    const depth = (1 - fx ** n) ** (1 / n);
    const z = cz + rz * depth + 0.006;

    return [[x, y, z], normalize([x / (rx * rx), 0, (rz * depth) / (rz * rz)])];
  });
}

/* ───────────────────────────── Engine ───────────────────────────── */

type FigureState =
  | "idle"
  | "listening"
  | "thinking"
  | "research"
  | "review"
  | "analyse"
  | "voice"
  | "reading"
  | "halo"
  | "speaking"
  | "error"
  | "asleep"
  | "streaming";

const HUG_CUT = -0.72;
const HUG_GAIN = 1;

const VERT = `
attribute vec3 aPos;
attribute vec3 aNor;
attribute vec3 aSeed;
attribute float aKind;
attribute vec3 aArm;

uniform vec2 uCenter;
uniform vec2 uScale;
uniform float uSize;
uniform float uTime;

uniform vec2 uBody;
uniform vec2 uHead;
uniform float uRoll;
uniform vec3 uPointer;
uniform vec2 uRipple;

uniform float uListen;
uniform float uThink;
uniform float uGrid;
uniform float uRows;
uniform float uBars;
uniform float uVoice;
uniform float uEyes;
uniform float uHalo;
uniform float uHaloStyle;
uniform float uSpeak;
uniform float uGlitch;
uniform float uSleep;
uniform float uShed;
uniform float uLevel;
uniform vec2 uMouth;

uniform vec4 uArmA0;
uniform vec4 uArmA1;
uniform vec4 uArmB0;
uniform vec4 uArmB1;
uniform vec4 uArmC0;
uniform vec4 uArmC1;
uniform vec4 uRect0;
uniform vec4 uRect1;
uniform vec4 uOcc;
uniform vec2 uOccOn;
uniform vec4 uHug;
uniform vec3 uHugOn;
uniform vec3 uHugFlow;
uniform float uPx;
uniform float uDpr;
uniform float uDensity;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uLogo;
uniform float uScatter;

varying float vAlpha;
varying vec3 vColor;

const float CAMERA = 5.0;
const float CHIN = ${BUST_LIFT.toFixed(3)};
const float HUG_CUT = ${HUG_CUT.toFixed(3)};
const float HUG_SINK = 0.3;
uniform float uHugGain;
const vec2 EYE = vec2(${EYE.x.toFixed(3)}, ${EYE.y.toFixed(3)});
const vec2 EYE_HALF = vec2(${EYE.halfWidth.toFixed(3)}, ${EYE.halfHeight.toFixed(3)});

float hash(float n) {
  return fract(sin(n * 12.9898) * 43758.5453);
}

vec2 roundRect(float s, vec4 r, float k) {
  vec2 c = vec2(r.x + r.z, r.y + r.w) * 0.5;
  vec2 h = max(vec2(r.z - r.x, r.y - r.w) * 0.5, vec2(0.0001));
  k = min(k, min(h.x, h.y));
  float sx = h.x - k;
  float sy = h.y - k;
  float arc = 1.5708 * k;
  float total = 4.0 * sx + 4.0 * sy + 4.0 * arc;
  float d = fract(s) * total;
  float e1 = sy;
  float e2 = e1 + arc;
  float e3 = e2 + 2.0 * sx;
  float e4 = e3 + arc;
  float e5 = e4 + 2.0 * sy;
  float e6 = e5 + arc;
  float e7 = e6 + 2.0 * sx;
  float e8 = e7 + arc;
  vec2 q = vec2(-h.x, -sy + d - e8);
  if (d < e1) q = vec2(-h.x, d);
  else if (d < e2) q = vec2(-sx, sy) + k * vec2(cos(3.1416 - (d - e1) / k), sin(3.1416 - (d - e1) / k));
  else if (d < e3) q = vec2(-sx + d - e2, h.y);
  else if (d < e4) q = vec2(sx, sy) + k * vec2(cos(1.5708 - (d - e3) / k), sin(1.5708 - (d - e3) / k));
  else if (d < e5) q = vec2(h.x, sy - (d - e4));
  else if (d < e6) q = vec2(sx, -sy) + k * vec2(cos(-(d - e5) / k), sin(-(d - e5) / k));
  else if (d < e7) q = vec2(sx - (d - e6), -h.y);
  else if (d < e8) q = vec2(-sx, -sy) + k * vec2(cos(-1.5708 - (d - e7) / k), sin(-1.5708 - (d - e7) / k));
  return c + q;
}

vec3 turn(vec3 v, vec2 by) {
  float cy = cos(by.x);
  float sy = sin(by.x);
  float cp = cos(by.y);
  float sp = sin(by.y);
  vec3 a = vec3(cy * v.x + sy * v.z, v.y, -sy * v.x + cy * v.z);
  return vec3(a.x, cp * a.y - sp * a.z, sp * a.y + cp * a.z);
}

void main() {
  vec3 n0 = normalize(aNor + 0.0001);

  float surface = 1.0 - step(0.5, aKind);
  float isEye = step(0.5, aKind) * (1.0 - step(1.5, aKind));
  float isRing = step(1.5, aKind) * (1.0 - step(2.5, aKind));
  float isTube = step(2.5, aKind) * (1.0 - step(3.5, aKind));
  float isHand = step(3.5, aKind);
  float isLimb = isTube + isHand;

  float hy = aPos.y - CHIN;
  float head = smoothstep(0.08, 0.26, hy);
  float front = smoothstep(0.0, 0.6, n0.z);
  float around = atan(aPos.x, aPos.z);

  float glow = 0.0;
  float lift = 0.0;

  // LISTENING
  glow += uListen * head * front * 0.22;

  // RIPPLE
  float reach = distance(aPos, vec3(0.0, CHIN + 0.5, 0.35));
  float dr = (reach - uRipple.x * 1.7) * 8.0;
  float ring = exp(-dr * dr) * exp(-uRipple.x * 2.2) * uRipple.y;
  glow += ring * 0.8;
  lift += ring * 0.05;

  // THINKING
  float band = floor(hy * 10.0);
  float speed = (hash(band) - 0.5) * 5.0;
  float streak = pow(0.5 + 0.5 * sin(around * 2.0 + uTime * speed + hash(band + 7.0) * 6.283), 5.0);
  float climb = pow(0.5 + 0.5 * sin(aPos.y * 7.0 - uTime * 4.5), 10.0);
  glow += uThink * mix(climb * 0.55, streak * 1.1, head);
  lift += uThink * head * streak * 0.035 * (0.5 + aSeed.z);

  // RESEARCH — sharp cartographic latitude and longitude grid rotating slowly
  float lat = smoothstep(0.84, 0.99, abs(sin(hy * 20.0)));
  float lon = smoothstep(0.84, 0.99, abs(sin(around * 4.0 + uTime * 0.55)));
  glow += uGrid * max(lat, lon) * mix(0.45, 1.1, head) * 1.05;

  // REVIEW — scanning beam down the body, leaving lines of text
  float row = floor(aPos.y * 14.0);
  float inked = step(fract(aPos.y * 14.0), 0.3) * step(0.12, hash(row + 3.0));
  float belowChin = CHIN - aPos.y;
  float pageHalf = max(
    0.4 * (1.0 - smoothstep(-0.05, 0.1, belowChin)),
    clamp(0.16 + (belowChin - 0.1) * 1.9, 0.2, 1.0)
  );
  float across = mix(aPos.x / (pageHalf * 1.8), around / 3.7, head) + 0.5;
  float text = inked * step(0.0, across) * step(across, 0.7 + 0.3 * hash(row));
  float page = mix(front, smoothstep(-0.45, 0.0, n0.z), head);
  float pass = min(fract(uTime * 0.28) / 0.6, 1.0);
  float beamY = 1.15 - pass * 2.4;
  float db = (aPos.y - beamY) * 14.0;
  float beam = exp(-db * db);
  float ink = mix(0.7, 0.42, head);
  glow += uRows * page * (text * smoothstep(beamY, beamY + 0.05, aPos.y) * ink + beam * 0.65);

  // ANALYSE — rising data columns
  float cell = aPos.x * 8.0 + 0.5;
  float level = -1.0 + (0.45 + 0.55 * (0.5 + 0.5 * sin(uTime * 1.6 + hash(floor(cell)) * 6.283))) * 2.0;
  float inColumn = step(0.18, fract(cell));
  float dc = (aPos.y - level) * 18.0;
  float cap = exp(-dc * dc);
  glow += uBars * front * inColumn * (step(aPos.y, level) * 0.45 + cap * 1.0);

  // VOICE
  float heard = distance(vec3(abs(aPos.x), aPos.yz), vec3(0.34, CHIN + 0.5, 0.0));
  float spread = pow(0.5 + 0.5 * sin(heard * 26.0 - uTime * 6.0), 4.0) * exp(-heard * 0.9);
  float entry = exp(-heard * heard * 40.0);
  glow += uVoice * (spread * (1.1 + uLevel * 1.5) + entry * (0.4 + uLevel * 0.9));
  lift += uVoice * spread * uLevel * 0.08;

  // In logo mode, keep the figure calm and crisp without bust-only state overlays
  float bustOn = 1.0 - uLogo;
  glow *= bustOn;
  lift *= bustOn;
  float eyesOn = max(uEyes, max(uGrid * 0.9, uRows * 0.8)) * bustOn;
  float blinkAt = fract(uTime * 0.23);
  float shut = smoothstep(0.0, 0.03, blinkAt) * (1.0 - smoothstep(0.03, 0.09, blinkAt));
  float open = eyesOn * (1.0 - 0.93 * shut);
  float stop = floor(fract(uTime * 0.42) * 5.0) / 4.0;
  float gaze = (stop - 0.5) * 0.05 * eyesOn;
  vec3 home = aPos;
  if (isEye > 0.5) {
    home.y = EYE.y + (home.y - EYE.y) * open;
    home.x += gaze;
  }
  float eyeSide = sign(aPos.x - gaze + 0.0001);
  vec2 fromEye = vec2(abs(aPos.x - gaze) - EYE.x, aPos.y - EYE.y);
  vec2 eyeSq = EYE_HALF * EYE_HALF;
  float halo = exp(-(fromEye.x * fromEye.x / (3.2 * eyeSq.x) + fromEye.y * fromEye.y / (10.0 * eyeSq.y)));
  float drawn = open * exp(-(fromEye.x * fromEye.x / (2.0 * eyeSq.x) + fromEye.y * fromEye.y / (4.4 * eyeSq.y))) * front * head * surface;
  float lineX = clamp(fromEye.x, -EYE_HALF.x * 0.8, EYE_HALF.x * 0.8);
  float outer = smoothstep(EYE.x - 1.7 * EYE_HALF.x, EYE.x - 0.9 * EYE_HALF.x, abs(aPos.x - gaze));
  float bridge = exp(-(aPos.x * aPos.x / (0.5 * EYE.x * EYE.x) + fromEye.y * fromEye.y / (14.0 * eyeSq.y)));
  home.x += eyeSide * (lineX - fromEye.x) * drawn * 0.55 * outer;
  home.y -= fromEye.y * drawn * 0.55 * outer;
  glow += drawn * 0.7 + open * (halo * 0.45 + bridge * 0.22) * front * head * surface;
  lift -= open * halo * outer * front * head * 0.03;
  vec2 inEye = vec2(abs(aPos.x) - EYE.x, aPos.y - EYE.y) / EYE_HALF;
  float core = exp(-(inEye.x * inEye.x * 1.1 + inEye.y * inEye.y * 2.6));

  // SPEAKING
  float spoken = step(0.0, uMouth.x);
  float babble = abs(sin(uTime * 7.0) * sin(uTime * 2.3 + 1.0)) * (0.6 + 0.4 * sin(uTime * 13.0));
  float mouthHalf = mix(0.21, 0.085 * mix(1.0, uMouth.y, 0.35), spoken);
  float mouthX = aPos.x / mouthHalf;
  float lips = max(0.0, 1.0 - abs(mouthX));
  float waveform = (0.01 + 0.075 * babble * abs(sin(aPos.x * 46.0 + uTime * 9.0))) * lips;
  float slit = (0.005 + 0.024 * max(uMouth.x, 0.0)) * max(0.0, 1.0 - mouthX * mouthX);
  float wave = mix(waveform, slit, spoken);
  float mouthY = abs(aPos.y - (CHIN + 0.3));
  glow += uSpeak * step(mouthY, wave) * front * surface * mix(1.3, 0.6, spoken);

  // ERROR
  float slice = floor(aPos.y * 16.0);
  float beat = floor(uTime * 7.0);
  float slip = (hash(slice + beat * 1.7) - 0.5) * step(0.72, hash(slice * 3.1 + beat));
  home.x += uGlitch * slip * 0.22 * surface;
  glow += uGlitch * abs(slip) * 0.9;

  // ASLEEP
  home *= 1.0 + uSleep * 0.012 * sin(uTime * 1.2);

  // STREAMING
  float leaving = uShed * step(aSeed.x, 0.32) * head * surface * smoothstep(0.1, 0.3, abs(aPos.x));
  float trip = fract(uTime * 0.25 + aSeed.y);
  home += leaving * 0.9 * vec3(
    sign(aPos.x) * trip * (0.5 + aSeed.z),
    trip * trip * 0.35 + (aSeed.z - 0.5) * trip * 0.3,
    (aSeed.x - 0.16) * trip
  );
  glow += leaving * (1.0 - trip) * 0.6;
  float fade = 1.0 - leaving * trip;

  // HALO / DUAL SATELLITE ORBITS — overhead crown halo for awards; two intersecting Earth-observation satellite orbits in research mode
  float orbitW = clamp(uGrid * (1.0 - uHalo), 0.0, 1.0) * bustOn;
  float ringVis = max(uHalo, uGrid * 0.95) * bustOn;
  float secondOrbit = step(0.5, aSeed.z) * orbitW;
  float isDisc = step(0.5, uHaloStyle) * step(uHaloStyle, 1.5);
  float isComet = max(step(1.5, uHaloStyle) * step(uHaloStyle, 2.5), orbitW);
  float isCrown = step(2.5, uHaloStyle);
  float baseTip = 0.22 - 0.02 * isDisc - 0.14 * isCrown;
  float ringTip = mix(baseTip, mix(0.52, 1.04, secondOrbit), orbitW);
  float orbitSwing = mix(uTime * 0.24, -uTime * 0.18 + 1.5708, secondOrbit);
  float ringSwing = mix(uTime * (0.45 - 0.15 * isDisc - 0.2 * isComet - 0.15 * isCrown), orbitSwing, orbitW);
  vec3 ringAxis = vec3(sin(ringTip) * cos(ringSwing), cos(ringTip), sin(ringTip) * sin(ringSwing));
  vec3 ringU = normalize(cross(vec3(0.0, 1.0, 0.0), ringAxis));
  vec3 ringV = cross(ringAxis, ringU);
  vec3 baseRingC = vec3(0.0, CHIN + 1.17 + 0.04 * isDisc + 0.03 * isCrown + 0.015 * sin(uTime * 0.9), 0.0);
  vec3 ringC = mix(baseRingC, vec3(0.0, CHIN + 0.54, 0.0), orbitW);
  float baseRingR = 0.42 + 0.08 * isDisc - 0.15 * isCrown;
  float ringR = ringVis * mix(baseRingR, mix(0.66, 0.71, secondOrbit), orbitW);
  float ringHalf = mix(0.016 + 0.08 * isDisc - 0.004 * isCrown, mix(0.016, 0.011, secondOrbit), orbitW);
  float cometSpeed = mix(0.32, mix(0.34, -0.26, secondOrbit), orbitW);

  vec3 fromRing = aPos - ringC;
  float off = dot(fromRing, ringAxis);
  vec3 inPlane = fromRing - off * ringAxis;
  float gap = max(abs(length(inPlane) - ringR) - ringHalf, 0.0);
  float shine = exp(-(gap * gap + off * off) / 0.03);
  float castTail = pow(fract(atan(dot(inPlane, ringV), dot(inPlane, ringU)) / 6.283 - uTime * cometSpeed), 2.5);
  glow += ringVis * surface * shine * mix(0.4, 0.85 * castTail, isComet);

  float trail = 0.0;
  if (isRing > 0.5) {
    float angle = aSeed.x * 6.283;
    float across = aSeed.y * 2.0 - 1.0;
    float run = fract(aSeed.x - uTime * cometSpeed + secondOrbit * 0.45);
    float tail = pow(run, 2.2);
    float headTaper = sqrt(1.0 - smoothstep(0.965, 1.0, run));
    float width = ringHalf * mix(1.0, (0.38 + 1.45 * tail) * headTaper, isComet);
    float radius = ringR + ringVis * across * width;
    home = ringC
      + radius * (cos(angle) * ringU + sin(angle) * ringV)
      + ringAxis * (aSeed.z - 0.5) * 0.008;

    float body = 1.0 - across * across;
    float band = body * (0.7 + 0.2 * sin(angle - uTime * 1.1));
    float groove = smoothstep(-0.2, 0.3, sin(across * 11.0 + 1.0));
    float disc = (0.05 + 0.17 * groove) * (1.0 - 0.45 * aSeed.y) * (1.0 - smoothstep(0.8, 1.0, abs(across)));
    float comet = body * (mix(0.06, mix(0.32, 0.24, secondOrbit), orbitW) + 1.25 * tail);
    float crown = body * (0.8 + 0.15 * sin(uTime * 1.6));
    trail = ringVis * mix(mix(mix(band, disc, isDisc), comet, isComet), crown, isCrown);

    vec2 inHead = vec2(home.x / 0.43, (home.y - CHIN - 0.52) / 0.53);
    float hidden = (1.0 - smoothstep(-0.06, 0.02, home.z)) * (1.0 - smoothstep(0.86, 1.0, dot(inHead, inHead)));
    trail *= (1.0 - hidden) * mix(0.55, 1.0, smoothstep(-0.3, 0.2, home.z));
  }

  // LIMBS
  float side = aArm.z;
  float sx = 1.0 - 2.0 * side;
  vec4 armA = mix(uArmA0, uArmA1, side);
  vec4 armB = mix(uArmB0, uArmB1, side);
  vec4 armC = mix(uArmC0, uArmC1, side);
  vec4 armR = mix(uRect0, uRect1, side);
  vec2 shoulder = turn(vec3(sx * 0.8, CHIN - 0.66, 0.0), uBody).xy;
  vec2 restHand = shoulder + vec2(sx * 0.12, -1.1);
  vec2 hand = mix(restHand, armA.xy, armA.z);
  vec2 limb = hand - shoulder;
  float reachLen = max(length(limb), 0.0001);
  vec2 outward = vec2(-limb.y, limb.x) / reachLen * sx;
  vec2 elbow = (shoulder + hand) * 0.5 + outward * mix(0.06, armA.w, armA.z) * reachLen;
  float along = aArm.x;
  vec2 spine = mix(mix(shoulder, elbow, along), mix(elbow, hand, along), along);
  vec2 heading = normalize(mix(elbow - shoulder, hand - elbow, along) + 0.00001);
  vec2 sideways = vec2(-heading.y, heading.x);
  float phi = aArm.y * 6.283;
  float girth = mix(0.075, 0.05, along);
  vec3 tubeP = vec3(spine + sideways * cos(phi) * girth, 0.05 + sin(phi) * girth);
  vec3 tubeN = vec3(sideways * cos(phi), sin(phi));

  vec3 knotDir = normalize(aSeed - 0.5 + 0.0001);
  vec3 knot = knotDir * 0.05 * pow(aArm.y, 0.33);
  vec2 handP = hand + knot.xy;
  float dusty = step(0.45, aSeed.x) * armC.x;
  float lineW = smoothstep(along * 0.5, along * 0.5 + 0.5, armB.z) * (1.0 - dusty);
  vec2 run = armB.xy - hand;
  vec2 runN = vec2(-run.y, run.x) / max(length(run), 0.0001);
  float glowGrain = step(aSeed.z, 0.25);
  vec2 lineP = hand + run * along + runN * (aArm.y - 0.5) * uPx * mix(2.2, 16.0, glowGrain);
  float ringW = smoothstep(along * 0.6, along * 0.6 + 0.4, armB.w);
  vec2 ringP = roundRect(along + 0.01 * sin(uTime * 0.6), armR, 10.0 * uPx)
    + (vec2(aArm.y, aSeed.z) - 0.5) * uPx * 4.0;
  float age = fract(uTime * 1.3 + aSeed.y * 5.0);
  vec2 puff = (vec2(aSeed.z, aArm.y) - 0.5) * 2.0;
  vec2 dustP = hand + (puff * 14.0 + vec2(-22.0, 12.0) * age) * age * uPx;
  vec2 extP = mix(mix(handP, lineP, lineW), ringP, ringW);
  extP = mix(extP, dustP, dusty);

  vec3 drift = vec3(
    sin(uTime * (0.5 + aSeed.x) + aSeed.y * 6.283),
    cos(uTime * (0.4 + aSeed.y) + aSeed.z * 6.283),
    sin(uTime * (0.45 + aSeed.z) + aSeed.x * 6.283)
  );
  vec3 p = home + (drift * 0.007 + n0 * lift) * surface;

  // Bend at the neck on the bust; rotate the whole sculpture rigidly in logo mode (no waist shear)
  float bend = smoothstep(-0.05, 0.3, hy) * (1.0 - uLogo);
  vec3 pivot = vec3(0.0, CHIN + 0.02, 0.0);
  p = turn(p - pivot, uHead * bend);
  vec3 n = turn(n0, uHead * bend);
  float cr = cos(uRoll * bend);
  float sr = sin(uRoll * bend);
  p = vec3(cr * p.x - sr * p.y, sr * p.x + cr * p.y, p.z) + pivot;
  n = vec3(cr * n.x - sr * n.y, sr * n.x + cr * n.y, n.z);
  p = turn(p, uBody);
  n = turn(n, uBody);

  vec3 limbP = mix(tubeP + vec3(drift.xy * 0.004, 0.0), vec3(extP, knot.z * (1.0 - max(lineW, ringW))), isHand) + aPos;
  p = mix(p, limbP, isLimb);
  n = mix(n, mix(tubeN, knotDir, isHand), isLimb);

  const float FILLET_X = 0.4;
  const float FILLET_Y = 0.26;
  const float BUST_HALF = 1.1;
  float filletU = clamp(1.0 - (p.y - HUG_CUT) / FILLET_Y, 0.0, 1.0);
  float flare = FILLET_X * (1.0 - sqrt(1.0 - filletU * filletU));
  p.x *= 1.0 + flare / BUST_HALF * surface * (1.0 - isLimb) * uHugOn.x;

  // Scale logos slightly larger (~24%) than the unit bounding box so they command the center stage
  p *= 1.0 + 0.24 * uLogo;

  float persp = CAMERA / (CAMERA - p.z);
  vec2 screen = p.xy * persp;

  float hugPick = fract(aSeed.x * 17.3 + aSeed.y * 5.1);
  float hugGrain = surface * max(step(aPos.y, HUG_CUT - HUG_SINK), step(hugPick, 0.26));
  vec2 hugMid = vec2(uHug.x + uHug.z, uHug.y + uHug.w) * 0.5;
  vec2 hugHalf = max(vec2(uHug.z - uHug.x, uHug.y - uHug.w) * 0.5, vec2(0.0001));
  float hugK = min(uHugFlow.z, min(hugHalf.x, hugHalf.y));
  float hugPer = 4.0 * (hugHalf.x - hugK) + 4.0 * (hugHalf.y - hugK) + 6.2832 * hugK;
  float hugTop = ((hugHalf.y - hugK) + 1.5708 * hugK + (hugHalf.x - hugK)) / hugPer;
  float hugTurn = fract(aSeed.y * 3.7 + aSeed.z);
  float hugGo = clamp(uHugOn.x * 1.6 - hugTurn * 0.6, 0.0, 1.0);
  float hugSide = mix(-1.0, 1.0, step(0.0, aPos.x));
  float hugFrom = clamp(abs(aPos.x) / (hugPer * 0.5), 0.0, 1.0);
  float hugTo = fract(abs(aSeed.x - 0.5) * 2.0 + uHugFlow.y * 0.016);
  float hugFar = mix(hugFrom, hugTo, smoothstep(0.25, 1.0, hugGo));
  float hugW = hugGrain * smoothstep(0.0, 0.3, hugGo);
  float hugSoft = step(aSeed.z, 0.4);
  vec2 hugJit = vec2(sin(aSeed.y * 91.7), cos(aSeed.y * 57.3)) * fract(aSeed.z * 7.31);
  vec2 hugP = roundRect(hugTop + hugSide * hugFar * 0.5, uHug, uHugFlow.z);
  vec2 hugQ = (hugP - hugMid) / hugHalf;
  float hugUpright = step(abs(hugQ.y), abs(hugQ.x));
  vec2 hugIn = -mix(vec2(0.0, sign(hugQ.y)), vec2(sign(hugQ.x), 0.0), hugUpright);
  hugIn *= mix(1.0, 0.0, (1.0 - hugUpright) * step(0.0, hugQ.y));
  float hugDeep = fract(aSeed.z * 23.7);
  hugDeep *= hugDeep;
  hugP += (hugJit * mix(1.4, mix(3.5, 7.0, uHugFlow.x), hugSoft) + drift.xy * 1.2 * uHugFlow.x
    + hugIn * hugSoft * hugDeep * mix(16.0, 24.0, uHugFlow.x)) * uPx;
  float scanW = uHugOn.y * step(0.84, aSeed.z);
  float scanWake = step(aSeed.y, 0.45) * fract(aSeed.y * 13.7);
  vec2 scanP = vec2(mix(uHug.x, uHug.z, fract(aSeed.x * 3.0 + aSeed.y)), uHugOn.z)
    + vec2(0.0, (hugJit.y * 1.2 + scanWake * 30.0) * uPx);
  hugP = mix(hugP, scanP, scanW);
  screen = mix(screen, hugP, hugW);

  // POINTER
  vec2 away = screen - uPointer.xy;
  float near = exp(-dot(away, away) * 14.0) * uPointer.z * (1.0 - isLimb);
  screen += normalize(away + 0.0001) * near * 0.09;

  // Scroll scatter: burst particles organically across the viewport with random drifting
  // motion as the user scrolls down, then swirl smoothly back into the shape at the top.
  vec2 scatterHome = (aSeed.xy * 2.0 - 1.0) * 1.08;
  vec2 scatterDrift = vec2(
    sin(uTime * (0.42 + aSeed.z * 0.72) + aSeed.x * 12.566) * 0.11 +
    cos(uTime * (0.28 + aSeed.y * 0.55) + aSeed.z * 9.424) * 0.05,
    cos(uTime * (0.38 + aSeed.x * 0.68) + aSeed.y * 12.566) * 0.11 +
    sin(uTime * (0.31 + aSeed.z * 0.52) + aSeed.x * 6.283) * 0.05
  );
  float easeScatter = uScatter * uScatter * (3.0 - 2.0 * uScatter);
  // Subtle outward radial swirl during mid-transition so breakup & reform feel fluid
  float midScatter = 4.0 * easeScatter * (1.0 - easeScatter);
  float swirlAngle = (aSeed.z - 0.5) * 1.6 * midScatter;
  float sc = cos(swirlAngle);
  float ss = sin(swirlAngle);
  vec2 swirlScreen = vec2(sc * screen.x - ss * screen.y, ss * screen.x + sc * screen.y);
  vec2 formedClip = uCenter + swirlScreen * uScale;
  vec2 scatteredClip = scatterHome + scatterDrift;
  gl_Position = vec4(mix(formedClip, scatteredClip, easeScatter), 0.0, 1.0);

  // LIGHTING
  vec3 toCamera = normalize(vec3(-p.xy, CAMERA - p.z));
  float facing = dot(n, toCamera);
  float rim = pow(1.0 - clamp(abs(facing), 0.0, 1.0), 2.4);
  float key = max(dot(n, normalize(vec3(-0.5, 0.8, 0.55))), 0.0);
  float bounce = max(dot(n, normalize(vec3(0.0, -0.85, 0.5))), 0.0);
  float light = 0.07 + 0.45 * key * key + 1.1 * rim + 0.7 * pow(bounce, 3.0);
  light *= 1.0 - 0.3 * max(max(uGrid, uRows), max(uBars, max(uThink, max(uVoice, eyesOn))));
  light += glow + near * 0.45;
  // Crisp architectural etching balance for 3D logo silhouettes on light paper
  float logoEdge = pow(1.0 - clamp(abs(facing), 0.0, 1.0), 1.75);
  float logoLight = 0.12 + 0.18 * key + 0.96 * logoEdge + near * 0.4;
  light = mix(light, logoLight, uLogo);
  light = mix(light, 0.85 * open * core, isEye);
  light *= mix(1.0, 0.3 + 0.14 * sin(uTime * 1.2), uSleep * bustOn);
  light *= fade;
  light *= mix(0.1, 1.0, smoothstep(-0.2, 0.15, facing));
  float hemY = mix(aPos.y, mix(tubeP.y, hand.y, isHand), isLimb);
  float hem = smoothstep(-1.0, -0.3, hemY);
  hem = mix(hem, smoothstep(-0.92, -0.62, hemY), uRows);
  hem = mix(hem, 1.0, uLogo);
  float heldDepth = (HUG_CUT - p.y) / HUG_SINK;
  float heldOval = length(vec2(p.x / (BUST_HALF + FILLET_X), max(heldDepth, 0.0)));
  float heldHem = mix(mix(0.6, 1.0, smoothstep(HUG_CUT, HUG_CUT + 0.3, hemY)),
    0.6 * (1.0 - smoothstep(0.15, 1.0, heldOval)), step(0.0, heldDepth));
  hem = mix(hem, max(hem * step(heldDepth, 0.0), heldHem), uHugOn.x * surface);
  float reaching = smoothstep(0.0, 0.25, armA.z);
  light *= mix(hem, mix(hem, 1.0, armA.z) * reaching, isLimb);
  light *= 0.85 + 0.15 * sin(uTime * 1.3 + aSeed.x * 40.0);
  light = mix(light, trail * bustOn, isRing);
  light *= mix(1.0, bustOn, isEye);
  light *= mix(uDensity, 1.0, isHand);
  float lineLight = mix(0.85, 0.16, glowGrain);
  float ringLight = 0.42 + 0.2 * sin(uTime * 2.2 + along * 18.0);
  float handLight = mix(light * 0.22, mix(lineLight, ringLight, ringW), max(lineW, ringW));
  handLight = mix(handLight, (1.0 - age) * 0.75, dusty);
  light = mix(light, handLight, isHand);

  float hugDense = clamp(hugPer / uPx / 2400.0, 0.3, 1.8) * uHugGain;
  float hugLight = (0.3 + 0.18 * uHugFlow.x * sin(hugFar * 16.0 - uHugFlow.y * 2.2)) * mix(1.0, 0.3 * (1.0 - hugDeep), hugSoft) * hugDense;
  hugLight *= mix(1.0, smoothstep(0.0, 0.05, hugTo) * (1.0 - smoothstep(0.95, 1.0, hugTo)), uHugFlow.x);
  hugLight = mix(0.5, hugLight, smoothstep(0.5, 1.0, hugGo));
  hugLight = mix(hugLight, mix(0.5, 0.16 * (1.0 - scanWake), step(0.001, scanWake)), scanW);
  float hugUnder = (1.0 - hugUpright) * step(0.0, hugQ.y)
    * (1.0 - smoothstep(BUST_HALF - 0.1, BUST_HALF + FILLET_X + 0.1, abs(hugP.x))) * (1.0 - scanW);
  hugLight *= 1.0 - 0.85 * hugUnder;
  light = mix(light, hugLight, hugW);

  float inside = step(uOcc.x, screen.x) * step(screen.x, uOcc.z) * step(uOcc.w, screen.y) * step(screen.y, uOcc.y);
  vec4 core4 = uOcc + vec4(uOccOn.y, -uOccOn.y, -uOccOn.y, uOccOn.y);
  float deep = step(core4.x, screen.x) * step(screen.x, core4.z) * step(core4.w, screen.y) * step(screen.y, core4.y);
  light *= 1.0 - mix(inside * uOccOn.x * (1.0 - hugW), deep * armC.z, isLimb);

  vColor = mix(uColor, vec3(1.0, 0.72, 0.44), armC.y * isHand);

  float bodySize = max(1.0, uSize * (0.8 + 0.7 * light) * persp * (0.75 + 0.5 * aSeed.y) * (1.0 + isRing * (1.0 + 3.0 * isDisc)));
  float fxSize = uDpr * (1.0 + 0.8 * aSeed.y);
  gl_PointSize = mix(bodySize, max(bodySize, fxSize), isHand * max(max(lineW, ringW), dusty));
  gl_PointSize = mix(gl_PointSize, fxSize, hugW);
  vAlpha = clamp(light, 0.0, 1.0) * uOpacity * mix(1.0, 0.28, easeScatter);
}
`;

const FRAG = `
precision mediump float;
varying float vAlpha;
varying vec3 vColor;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = (1.0 - smoothstep(0.25, 0.5, d)) * vAlpha;
  gl_FragColor = vec4(vColor * a, a);
}
`;

const PATTERNS = {
  listening: "uListen",
  thinking: "uThink",
  research: "uGrid",
  review: "uRows",
  analyse: "uBars",
  voice: "uVoice",
  reading: "uEyes",
  halo: "uHalo",
  speaking: "uSpeak",
  error: "uGlitch",
  asleep: "uSleep",
  streaming: "uShed",
} as const;

type PatternState = keyof typeof PATTERNS;

const POSE: Partial<Record<FigureState, { yaw: number; pitch: number; roll: number; follow: number }>> = {
  listening: { yaw: 0, pitch: 0.14, roll: 0, follow: 0.45 },
  thinking: { yaw: 0.34, pitch: -0.16, roll: 0, follow: 0.15 },
  research: { yaw: 0.22, pitch: 0.13, roll: -0.05, follow: 0.12 },
  review: { yaw: -0.16, pitch: 0.11, roll: 0.04, follow: 0.15 },
  analyse: { yaw: 0.14, pitch: 0.07, roll: -0.03, follow: 0.15 },
  speaking: { yaw: 0.05, pitch: -0.02, roll: 0.05, follow: 0.3 },
  voice: { yaw: 0, pitch: 0.05, roll: 0.12, follow: 0.2 },
  reading: { yaw: 0, pitch: 0.1, roll: 0, follow: 0.4 },
  halo: { yaw: 0, pitch: -0.06, roll: 0, follow: 0.5 },
  error: { yaw: 0, pitch: 0.04, roll: -0.1, follow: 0.3 },
  asleep: { yaw: 0, pitch: 0.34, roll: 0.1, follow: 0 },
  streaming: { yaw: 0.25, pitch: -0.04, roll: 0, follow: 0.3 },
};
const REST = { yaw: 0, pitch: 0, roll: 0, follow: 1 };

interface PoseArmTarget {
  hx: number;
  hy: number;
  reach: number;
  bend: number;
  ring: number;
  rectL: number;
  rectT: number;
  rectR: number;
  rectB: number;
}

const REST_ARM_RIGHT: PoseArmTarget = {
  hx: 1.02,
  hy: -0.1,
  reach: 0,
  bend: 0.24,
  ring: 0,
  rectL: 1.08,
  rectT: 0.4,
  rectR: 1.78,
  rectB: -0.26,
};

const REST_ARM_LEFT: PoseArmTarget = {
  hx: -1.02,
  hy: -0.1,
  reach: 0,
  bend: 0.24,
  ring: 0,
  rectL: -1.78,
  rectT: 0.4,
  rectR: -1.08,
  rectB: -0.26,
};

function getPoseArms(
  state: FigureState,
  enabled: boolean,
  maxReachX: number,
): { r: PoseArmTarget; l: PoseArmTarget } {
  const room = enabled && maxReachX > 1.38 ? 1 : 0;
  const outer = Math.min(1.88, Math.max(1.38, maxReachX));

  if (!room) {
    return { r: REST_ARM_RIGHT, l: REST_ARM_LEFT };
  }

  switch (state) {
    case "research":
      // Both arms raised holding floating satellite map & research data frames
      return {
        r: {
          hx: 1.04,
          hy: -0.08,
          reach: 1,
          bend: 0.28,
          ring: 1,
          rectL: 1.08,
          rectT: 0.44,
          rectR: outer,
          rectB: -0.28,
        },
        l: {
          hx: -1.04,
          hy: -0.08,
          reach: 1,
          bend: 0.28,
          ring: 1,
          rectL: -outer,
          rectT: 0.44,
          rectR: -1.08,
          rectB: -0.28,
        },
      };
    case "analyse":
      // Right arm raised framing a floating project chart
      return {
        r: {
          hx: 1.04,
          hy: -0.08,
          reach: 1,
          bend: 0.26,
          ring: 1,
          rectL: 1.08,
          rectT: 0.4,
          rectR: Math.min(1.8, outer),
          rectB: -0.26,
        },
        l: REST_ARM_LEFT,
      };
    case "review":
      // Left arm raised holding a tall manuscript frame
      return {
        r: REST_ARM_RIGHT,
        l: {
          hx: -1.04,
          hy: -0.06,
          reach: 1,
          bend: 0.26,
          ring: 1,
          rectL: -Math.min(1.8, outer),
          rectT: 0.48,
          rectR: -1.08,
          rectB: -0.32,
        },
      };
    case "speaking":
      // Subtle raised lecturing hand gesture
      return {
        r: { ...REST_ARM_RIGHT, hx: 1.1, hy: -0.1, reach: 0.85, bend: 0.3, ring: 0 },
        l: REST_ARM_LEFT,
      };
    default:
      return { r: REST_ARM_RIGHT, l: REST_ARM_LEFT };
  }
}

function lerpArm(current: PoseArmTarget, target: PoseArmTarget, t: number) {
  current.hx += (target.hx - current.hx) * t;
  current.hy += (target.hy - current.hy) * t;
  current.reach += (target.reach - current.reach) * t;
  current.bend += (target.bend - current.bend) * t;
  current.ring += (target.ring - current.ring) * t;
  current.rectL += (target.rectL - current.rectL) * t;
  current.rectT += (target.rectT - current.rectT) * t;
  current.rectR += (target.rectR - current.rectR) * t;
  current.rectB += (target.rectB - current.rectB) * t;
}

interface FigureEngine {
  setState(state: FigureState): void;
  setForm(form: ParticleForm): void;
  setColor(rgb: [number, number, number]): void;
  setOpacity(opacity: number): void;
  setInteractiveRig(enabled: boolean): void;
  ripple(strength: number): void;
  setHaloStyle(index: number): void;
  pulse(): void;
  refresh(): void;
  setFrame(width: number, height: number, cx: number, cy: number, unit: number): void;
  destroy(): void;
}

export interface PointerState {
  x: number;
  y: number;
  on: boolean;
}

interface Rig {
  x: number;
  y: number;
  u: number;
  yaw: number;
  pitch: number;
  roll: number;
  occL: number;
  occT: number;
  occR: number;
  occB: number;
  occOn: number;
  occInset: number;
  hug: number;
  hugL: number;
  hugT: number;
  hugR: number;
  hugB: number;
  hugScan: number;
  hugScanY: number;
  hugFlow: number;
  hugRad: number;
  rReach: number;
  rHx: number;
  rHy: number;
  rBend: number;
  rEx: number;
  rEy: number;
  rLine: number;
  rRing: number;
  rRectL: number;
  rRectT: number;
  rRectR: number;
  rRectB: number;
  rDust: number;
  rWarm: number;
  rOcclude: number;
  lReach: number;
  lHx: number;
  lHy: number;
  lBend: number;
  lEx: number;
  lEy: number;
  lLine: number;
  lRing: number;
  lRectL: number;
  lRectT: number;
  lRectR: number;
  lRectB: number;
  lDust: number;
  lWarm: number;
  lOcclude: number;
}

interface MouthShape {
  open: number;
  wide: number;
}

interface Options {
  reduced: boolean;
  pointer: { readonly current: PointerState };
  scrollScatter?: { readonly current: number };
  level: { readonly current: number };
  color: [number, number, number];
  opacity: number;
  interactiveRig: boolean;
  mouth?: { readonly current: MouthShape | null };
  rig?: { readonly current: Rig | null };
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

function createFigure(
  canvas: HTMLCanvasElement,
  {
    reduced,
    pointer,
    scrollScatter,
    level,
    color: initialColor,
    opacity: initialOpacity,
    interactiveRig: initialInteractiveRig,
    rig,
    mouth,
  }: Options,
): FigureEngine | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;

  const vert = compile(gl, gl.VERTEX_SHADER, VERT);
  const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  const program = gl.createProgram();
  if (!vert || !frag || !program) return null;
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const surface = window.innerWidth < 640 ? 30000 : 70000;
  const eyes = 2400;
  const rings = 18000;
  const tube = 3600;
  const handGrains = 5000;
  const limbs = 2 * (tube + handGrains);
  const count = surface + eyes + rings + limbs;
  const limbStart = surface + eyes + rings;

  const bust = buildBust(surface);
  const eyeShape = buildEyes(eyes);
  const target = { pos: new Float32Array(count * 3), nor: new Float32Array(count * 3) };
  target.pos.set(bust.pos);
  target.pos.set(eyeShape.pos, surface * 3);
  target.nor.set(bust.nor);
  target.nor.set(eyeShape.nor, surface * 3);
  for (let i = surface + eyes; i < limbStart; i++) {
    target.pos[i * 3 + 1] = BUST_LIFT + 0.86;
    target.nor[i * 3 + 1] = 1;
  }
  const kind = new Float32Array(count);
  kind.fill(1, surface, surface + eyes);
  kind.fill(2, surface + eyes, limbStart);

  const arm = new Float32Array(count * 3);
  for (let side = 0; side < 2; side++) {
    const base = limbStart + side * (tube + handGrains);
    for (let i = 0; i < tube + handGrains; i++) {
      const at = base + i;
      const isHand = i >= tube;
      kind[at] = isHand ? 4 : 3;
      arm[at * 3] = isHand ? (i - tube + Math.random()) / handGrains : Math.random();
      arm[at * 3 + 1] = Math.random();
      arm[at * 3 + 2] = side;
      const a = Math.random() * Math.PI * 2;
      target.nor[at * 3] = Math.cos(a);
      target.nor[at * 3 + 1] = Math.sin(a);
    }
  }

  const pos = new Float32Array(count * 3);
  const nor = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  const stiff = new Float32Array(count);
  const seed = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    stiff[i] = 14 + Math.random() * 26;
    for (let k = 0; k < 3; k++) seed[i * 3 + k] = Math.random();
  }

  nor.set(target.nor);
  if (reduced) {
    pos.set(target.pos);
  } else {
    for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * 6;
  }

  const attribute = (name: string, data: Float32Array, usage: number, size = 3) => {
    const buffer = gl.createBuffer();
    const location = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    return buffer;
  };
  const posBuffer = attribute("aPos", pos, gl.DYNAMIC_DRAW);
  const norBuffer = attribute("aNor", nor, gl.DYNAMIC_DRAW);
  attribute("aSeed", seed, gl.STATIC_DRAW);
  attribute("aKind", kind, gl.STATIC_DRAW, 1);
  attribute("aArm", arm, gl.STATIC_DRAW);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uCenter = uniform("uCenter");
  const uScale = uniform("uScale");
  const uSize = uniform("uSize");
  const uTime = uniform("uTime");
  const uBody = uniform("uBody");
  const uHead = uniform("uHead");
  const uRoll = uniform("uRoll");
  const uPointer = uniform("uPointer");
  const uRipple = uniform("uRipple");
  const uLevel = uniform("uLevel");
  const uMouth = uniform("uMouth");
  const uHaloStyle = uniform("uHaloStyle");
  const uArm = ["uArmA0", "uArmA1", "uArmB0", "uArmB1", "uArmC0", "uArmC1", "uRect0", "uRect1"].map(uniform);
  const uOcc = uniform("uOcc");
  const uOccOn = uniform("uOccOn");
  const uHug = uniform("uHug");
  const uHugOn = uniform("uHugOn");
  const uHugFlow = uniform("uHugFlow");
  let hugPhase = 0;
  const uHugGain = uniform("uHugGain");
  const uPx = uniform("uPx");
  const uDpr = uniform("uDpr");
  const uDensity = uniform("uDensity");
  const uColor = uniform("uColor");
  const uOpacity = uniform("uOpacity");
  const uLogo = uniform("uLogo");
  const uScatter = uniform("uScatter");
  const patternNames = Object.keys(PATTERNS) as PatternState[];
  const patternUniforms = patternNames.map((name) => uniform(PATTERNS[name]));
  const weights = patternNames.map(() => 0);

  // Lazy cache for 3D logo shapes so initial load stays instant
  const shapeCache: Partial<Record<ParticleForm, { pos: Float32Array; nor: Float32Array }>> = {
    bust: { pos: bust.pos, nor: bust.nor },
  };
  let activeForm: ParticleForm = "bust";
  let logoWeight = 0;

  let color = initialColor;
  let opacity = initialOpacity;
  let interactiveRig = initialInteractiveRig;
  const armRight: PoseArmTarget = { ...REST_ARM_RIGHT };
  const armLeft: PoseArmTarget = { ...REST_ARM_LEFT };

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  let state: FigureState = "idle";
  let frame = { width: 0, height: 0, cx: 0, cy: 0, unit: 100 };
  let dpr = 1;
  let time = 0;

  let headYaw = 0;
  let headPitch = 0;
  let headRoll = 0;
  let follow = 1;
  let lookX = 0;
  let lookY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let presence = 0;
  let rippleAge = 100;
  let rippleStrength = 0;
  let loud = 0;
  let scatter = 0;

  const currentMaxReachX = () => {
    if (!frame.width || !frame.unit) return 0;
    return (Math.min(frame.cx, frame.width - frame.cx) - 18) / frame.unit;
  };

  const step = (dt: number) => {
    const damp = Math.exp(-dt * 7);
    const tp = target.pos;
    const tn = target.nor;
    const nEase = Math.min(1, dt * 6);
    for (let i = 0; i < count; i++) {
      const k = stiff[i] * dt;
      for (let j = i * 3, end = j + 3; j < end; j++) {
        const v = (vel[j] + (tp[j] - pos[j]) * k) * damp;
        vel[j] = v;
        pos[j] += v * dt;
        nor[j] += (tn[j] - nor[j]) * nEase;
      }
    }

    const ease = Math.min(1, dt * 2.8);
    logoWeight += ((activeForm === "bust" ? 0 : 1) - logoWeight) * ease;
    const targetScatter = reduced ? 0 : clamp(scrollScatter?.current ?? 0, 0, 1);
    scatter += (targetScatter - scatter) * Math.min(1, dt * 6.5);
    patternNames.forEach((name, i) => {
      weights[i] += ((state === name ? 1 : 0) - weights[i]) * ease;
    });
    const pose = POSE[state] ?? REST;
    headYaw += (pose.yaw - headYaw) * ease;
    headPitch += (pose.pitch - headPitch) * ease;
    headRoll += (pose.roll - headRoll) * ease;
    follow += (pose.follow - follow) * ease;

    const armTargets = getPoseArms(state, interactiveRig, currentMaxReachX());
    lerpArm(armRight, armTargets.r, Math.min(1, dt * 3.4));
    lerpArm(armLeft, armTargets.l, Math.min(1, dt * 3.4));

    const heard = state === "voice" ? clamp(level.current, 0, 1) : 0;
    loud += (heard - loud) * Math.min(1, dt * (heard > loud ? 20 : 6));

    const { x, y, on } = pointer.current;
    const rect = canvas.getBoundingClientRect();
    const ux = (x - rect.left - frame.cx) / frame.unit;
    const uy = -(y - rect.top - frame.cy) / frame.unit;
    presence += ((on ? 1 : 0) - presence) * Math.min(1, dt * 5);
    if (on) {
      const quick = Math.min(1, dt * 12);
      pointerX += (ux - pointerX) * quick;
      pointerY += (uy - pointerY) * quick;
    }
    const lazy = Math.min(1, dt * 3);
    lookX += ((on ? clamp(ux / 3.5, -1, 1) : 0) - lookX) * lazy;
    lookY += ((on ? clamp(-uy / 3, -1, 1) : 0) - lookY) * lazy;

    rippleAge += dt;
  };

  const place = () => {
    const r = rig?.current;
    if (r) {
      frame.cx = r.x;
      frame.cy = r.y;
      frame.unit = Math.max(1, r.u);
    }
    const { width, height, cx, cy, unit } = frame;
    gl.uniform2f(uCenter, (cx / width) * 2 - 1, 1 - (cy / height) * 2);
    gl.uniform2f(uScale, (unit * 2) / width, (unit * 2) / height);
    gl.uniform1f(uSize, Math.max(1, unit * 0.0052) * dpr);
    gl.uniform1f(uPx, 1 / unit);
    gl.uniform1f(uDpr, dpr);
    gl.uniform1f(uDensity, clamp((unit / 150) ** 0.9, 0.16, 1));
    gl.uniform3f(uColor, color[0], color[1], color[2]);
    gl.uniform1f(uOpacity, opacity);
    gl.uniform1f(uLogo, logoWeight);
    gl.uniform1f(uScatter, scatter);

    if (!r) {
      gl.uniform4f(uArm[0], armRight.hx, armRight.hy, armRight.reach, armRight.bend);
      gl.uniform4f(uArm[1], armLeft.hx, armLeft.hy, armLeft.reach, armLeft.bend);
      gl.uniform4f(uArm[2], 0, 0, 0, armRight.ring);
      gl.uniform4f(uArm[3], 0, 0, 0, armLeft.ring);
      gl.uniform4f(uArm[4], 0, 0, 0, 0);
      gl.uniform4f(uArm[5], 0, 0, 0, 0);
      gl.uniform4f(uArm[6], armRight.rectL, armRight.rectT, armRight.rectR, armRight.rectB);
      gl.uniform4f(uArm[7], armLeft.rectL, armLeft.rectT, armLeft.rectR, armLeft.rectB);
      gl.uniform2f(uOccOn, 0, 0);
      gl.uniform3f(uHugOn, 0, 0, 0);
      gl.uniform3f(uHugFlow, 0, 0, 14 / unit);
      return;
    }

    const ux = (px: number) => (px - cx) / unit;
    const uy = (py: number) => -(py - cy) / unit;
    (["r", "l"] as const).forEach((p, i) => {
      const v = (k: string) => (r as unknown as Record<string, number>)[p + k] ?? 0;
      gl.uniform4f(uArm[i], ux(v("Hx")), uy(v("Hy")), v("Reach"), v("Bend"));
      gl.uniform4f(uArm[2 + i], ux(v("Ex")), uy(v("Ey")), v("Line"), v("Ring"));
      gl.uniform4f(uArm[4 + i], v("Dust"), v("Warm"), v("Occlude"), 0);
      gl.uniform4f(uArm[6 + i], ux(v("RectL")), uy(v("RectT")), ux(v("RectR")), uy(v("RectB")));
    });
    gl.uniform4f(uOcc, ux(r.occL), uy(r.occT), ux(r.occR), uy(r.occB));
    gl.uniform2f(uOccOn, r.occOn, r.occInset / unit);
    gl.uniform4f(uHug, ux(r.hugL), uy(r.hugT), ux(r.hugR), uy(r.hugB));
    gl.uniform3f(uHugOn, r.hug, r.hugScan, uy(r.hugScanY));
    gl.uniform3f(uHugFlow, r.hugFlow ?? 0, hugPhase, (r.hugRad ?? 14) / unit);
    gl.uniform1f(uHugGain, HUG_GAIN);
  };

  const draw = () => {
    if (!frame.width) return;
    gl.clear(gl.COLOR_BUFFER_BIT);
    place();
    gl.uniform1f(uTime, time);
    const r = rig?.current;
    gl.uniform2f(
      uHead,
      headYaw + lookX * 0.5 * follow + (r?.yaw ?? 0),
      headPitch + lookY * 0.24 * follow + (r?.pitch ?? 0),
    );
    gl.uniform2f(
      uBody,
      lookX * (0.12 + 0.2 * logoWeight) * follow + Math.sin(time * 0.4) * 0.06,
      lookY * (0.05 + 0.13 * logoWeight) * follow + Math.sin(time * 0.31) * 0.025,
    );
    gl.uniform1f(uRoll, headRoll + (r?.roll ?? 0));
    gl.uniform1f(uLevel, loud);
    const lipsNow = mouth?.current;
    gl.uniform2f(uMouth, lipsNow ? clamp(lipsNow.open, 0, 1) : -1, lipsNow ? lipsNow.wide : 1);
    gl.uniform3f(uPointer, pointerX, pointerY, presence);
    gl.uniform2f(uRipple, rippleAge, rippleStrength);
    patternUniforms.forEach((location, i) => gl.uniform1f(location, weights[i]));
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
    gl.bindBuffer(gl.ARRAY_BUFFER, norBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, nor);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  let raf = 0;
  let last = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    time += dt;
    hugPhase += dt * clamp(rig?.current?.hugFlow ?? 0, 0, 1);
    step(dt);
    draw();
    raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (raf || reduced) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const watcher = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
  watcher.observe(canvas);

  return {
    setState(next) {
      state = next;
      if (!reduced) return;
      patternNames.forEach((name, i) => (weights[i] = next === name ? 1 : 0));
      const pose = POSE[next] ?? REST;
      headYaw = pose.yaw;
      headPitch = pose.pitch;
      headRoll = pose.roll;
      const armTargets = getPoseArms(next, interactiveRig, currentMaxReachX());
      Object.assign(armRight, armTargets.r);
      Object.assign(armLeft, armTargets.l);
      draw();
    },

    setForm(nextForm) {
      if (nextForm === activeForm) return;
      activeForm = nextForm;
      let nextShape = shapeCache[nextForm];
      if (!nextShape) {
        nextShape = buildLogoShape(nextForm as Exclude<ParticleForm, "bust">, surface);
        shapeCache[nextForm] = nextShape;
      }
      target.pos.set(nextShape.pos, 0);
      target.nor.set(nextShape.nor, 0);

      if (reduced) {
        logoWeight = nextForm === "bust" ? 0 : 1;
        pos.set(target.pos);
        nor.set(target.nor);
        draw();
        return;
      }

      // Soft swirling impulse as particles break formation and reform into the logo
      for (let i = 0; i < surface; i++) {
        const kick = 0.12 + Math.random() * 0.28;
        const b = i * 3;
        vel[b] += (Math.random() - 0.5) * kick * 1.4;
        vel[b + 1] += (Math.random() - 0.5) * kick * 1.4;
        vel[b + 2] += (Math.random() - 0.5) * kick;
      }
    },

    setColor(rgb) {
      color = rgb;
      if (reduced) draw();
    },

    setOpacity(next) {
      opacity = next;
      if (reduced) draw();
    },

    setInteractiveRig(enabled) {
      interactiveRig = enabled;
      if (!reduced) return;
      const armTargets = getPoseArms(state, interactiveRig, currentMaxReachX());
      Object.assign(armRight, armTargets.r);
      Object.assign(armLeft, armTargets.l);
      draw();
    },

    setHaloStyle(index) {
      gl.uniform1f(uHaloStyle, index);
      if (reduced) draw();
    },

    ripple(strength) {
      if (reduced) return;
      rippleAge = 0;
      rippleStrength = strength;
    },

    refresh() {
      draw();
    },

    pulse() {
      if (reduced) return;
      const tn = target.nor;
      for (let i = 0; i < count; i++) {
        const kick = 0.5 + Math.random() * 1.1;
        for (let j = i * 3, end = j + 3; j < end; j++) vel[j] += tn[j] * kick;
      }
    },

    setFrame(width, height, cx, cy, unit) {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(width * dpr));
      const h = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      frame = { width, height, cx, cy, unit };
      if (reduced) {
        const armTargets = getPoseArms(state, interactiveRig, currentMaxReachX());
        Object.assign(armRight, armTargets.r);
        Object.assign(armLeft, armTargets.l);
        draw();
      }
    },

    destroy() {
      stop();
      watcher.disconnect();
    },
  };
}

/* ───────────────────────────── React ───────────────────────────── */

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

export type ParticleAgentState = FigureState;

export const PARTICLE_AGENT_STATES: {
  id: Exclude<ParticleAgentState, "halo">;
  label: string;
  note: string;
}[] = [
  { id: "idle", label: "Idle", note: "At rest. Looks at the cursor; particles part around it." },
  { id: "listening", label: "Listening", note: "Head dips forward and the face brightens, as if leaning in." },
  { id: "thinking", label: "Thinking", note: "Looks up and away. Bands of light circle the head; waves climb the body." },
  { id: "voice", label: "Voice", note: "Rings spread from both ears, pulsing with the voice (the `level` prop)." },
  { id: "research", label: "Research", note: "A turning grid of latitude and longitude." },
  { id: "review", label: "Review", note: "A beam sweeps down the face, leaving lines of text behind it." },
  { id: "analyse", label: "Analyse", note: "Columns rise and fall through the chest." },
  { id: "reading", label: "Reading", note: "Two eyes open, blink, and flick along a line of text." },
  { id: "speaking", label: "Speaking", note: "A voice line where a mouth would be, opening into a waveform as it talks." },
  { id: "streaming", label: "Streaming", note: "Particles keep leaving both sides of the head and fading out." },
  { id: "error", label: "Error", note: "Slices of the figure slip sideways and flare." },
  { id: "asleep", label: "Asleep", note: "Head dropped, light almost out, breathing slowly." },
];

const UNITS_PER_SLOT = 2.25;

export interface ParticleAgentProps {
  state?: ParticleAgentState;
  /** Target 3D point-cloud shape. Defaults to "bust"; smoothly morphs on change. */
  form?: ParticleForm;
  level?: number;
  followCursor?: boolean;
  color?: [number, number, number];
  opacity?: number;
  transparent?: boolean;
  /** Enable articulated arms and floating research/chart/manuscript frames per state. */
  interactiveRig?: boolean;
  pointerRef?: { readonly current: PointerState };
  /** 0 = formed bust/logo, 1 = scattered across the viewport with drifting random motion */
  scrollScatterRef?: { readonly current: number };
  className?: string;
}

const DEFAULT_COLOR: [number, number, number] = [1, 1, 1];

export function ParticleAgent({
  state = "idle",
  form = "bust",
  level,
  followCursor = true,
  color = DEFAULT_COLOR,
  opacity = 1,
  transparent = false,
  interactiveRig = false,
  pointerRef,
  scrollScatterRef,
  className,
}: ParticleAgentProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const engine = useRef<FigureEngine | null>(null);
  const internalPointer = useRef<PointerState>({ x: 0, y: 0, on: false });
  const activePointer = pointerRef ?? internalPointer;
  const loudness = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = canvas.current;
    const home = slot.current;
    if (!el || !home) return;
    const figure = createFigure(el, {
      reduced,
      pointer: activePointer,
      scrollScatter: scrollScatterRef,
      level: loudness,
      color,
      opacity,
      interactiveRig,
    });
    if (!figure) return;
    engine.current = figure;

    const measure = () => {
      const c = el.getBoundingClientRect();
      const s = home.getBoundingClientRect();
      if (!c.width || !c.height) return;
      figure.setFrame(
        c.width,
        c.height,
        s.left - c.left + s.width / 2,
        s.top - c.top + s.height / 2,
        s.height / UNITS_PER_SLOT,
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(home);
    measure();

    return () => {
      observer.disconnect();
      figure.destroy();
      engine.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    engine.current?.setState(state);
  }, [state, reduced]);

  useEffect(() => {
    engine.current?.setForm(form);
  }, [form, reduced]);

  useEffect(() => {
    engine.current?.setColor(color);
  }, [color[0], color[1], color[2]]);

  useEffect(() => {
    engine.current?.setOpacity(opacity);
  }, [opacity]);

  useEffect(() => {
    engine.current?.setInteractiveRig(interactiveRig);
  }, [interactiveRig]);

  useEffect(() => {
    if (state !== "voice") {
      loudness.current = 0;
      return;
    }
    if (level !== undefined) {
      loudness.current = level;
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const phrase = Math.max(0, Math.sin(t * 1.3)) ** 0.4;
      const syllable = 0.5 + 0.5 * Math.sin(t * 17 + Math.sin(t * 5.3) * 2);
      loudness.current = 0.12 + 0.55 * phrase * syllable;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state, level]);

  const resting = followCursor && (state === "idle" || form !== "bust");
  useEffect(() => {
    if (!resting && !pointerRef) {
      internalPointer.current = { ...internalPointer.current, on: false };
    }
  }, [resting, pointerRef]);

  return (
    <div
      className={`overflow-hidden ${transparent ? "bg-transparent" : "bg-black"} ${
        className ?? "relative h-[560px] w-full"
      }`}
      onPointerMove={
        pointerRef
          ? undefined
          : (event) => {
              if (event.pointerType === "touch") return;
              internalPointer.current = { x: event.clientX, y: event.clientY, on: resting };
            }
      }
      onPointerLeave={
        pointerRef
          ? undefined
          : () => {
              internalPointer.current = { ...internalPointer.current, on: false };
            }
      }
    >
      <div className="relative h-full w-full">
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 grid place-items-center">
          <div ref={slot} className="h-[80%] w-full" />
        </div>
      </div>
    </div>
  );
}
