"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowUpRight, Pause, Play, X } from "lucide-react";
import { HERO_CONTENT, VALUES } from "@/data/site";
import { FEATURED_VIDEOS } from "@/data/media";
import Magnet from "@/components/reactbits/Magnet";
import StarBorder from "@/components/reactbits/StarBorder";
import { BrandSeal } from "@/components/BrandSeal";

/* =====================================================================
   Math & Shader Constants
   ===================================================================== */
const RIPPLES = 6;
const FIELD_W = 84;
const FIELD_Z0 = -78;
const FIELD_Z1 = 22;
const CEIL_Y = 6.2;
const FLOOR_DROP = -2.0;
const TAU = Math.PI * 2;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

type ShapeKey = "scatter" | "flower" | "ring" | "gem" | "butterfly" | "halo";

interface ChapterSpec {
  id: string;
  railLabel: string;
  start: number;
  end: number;
  go: number;
  shape: ShapeKey;
  heading?: string;
  body?: string;
}

const CHAPTERS: ChapterSpec[] = [
  {
    id: "awaken",
    railLabel: "Awaken",
    start: 0.0,
    end: 0.14,
    go: 0.0,
    shape: "scatter",
  },
  {
    id: "mission",
    railLabel: "Mission",
    start: 0.15,
    end: 0.32,
    go: 0.23,
    shape: "flower",
    heading: "The Mission",
    body: "Raising the vibration of the planet through empowering individuals to enlighten.",
  },
  {
    id: "integrity",
    railLabel: "Integrity",
    start: 0.32,
    end: 0.48,
    go: 0.4,
    shape: "ring",
    heading: VALUES[0].title,
    body: VALUES[0].description,
  },
  {
    id: "excellence",
    railLabel: "Excellence",
    start: 0.48,
    end: 0.64,
    go: 0.56,
    shape: "gem",
    heading: VALUES[1].title,
    body: VALUES[1].description,
  },
  {
    id: "service",
    railLabel: "Service",
    start: 0.64,
    end: 0.8,
    go: 0.72,
    shape: "butterfly",
    heading: VALUES[2].title,
    body: VALUES[2].description,
  },
  {
    id: "vision",
    railLabel: "Vision",
    start: 0.8,
    end: 1.01,
    go: 0.92,
    shape: "halo",
    heading: "Love & Vision",
    body: "Being Congruent and Aloha — empowering the world to be fully responsible for creating enlightened lives spiritually, mentally, emotionally and physically.",
  },
];

function chapterAt(p: number): number {
  for (let i = 0; i < CHAPTERS.length; i++) {
    const c = CHAPTERS[i];
    const startPad = i === 0 ? 0 : 0.008;
    const endPad = i === CHAPTERS.length - 1 ? 0 : 0.008;
    if (p >= c.start + startPad && p < c.end - endPad) {
      return i;
    }
  }
  return -1;
}

function shapeAt(p: number): ShapeKey {
  if (p < 0.14) return "scatter";
  if (p < 0.32) return "flower";
  if (p < 0.48) return "ring";
  if (p < 0.64) return "gem";
  if (p < 0.8) return "butterfly";
  return "halo";
}

function railIndexAt(activeSec: number, p: number): number {
  if (activeSec >= 0) return activeSec;
  for (let i = CHAPTERS.length - 1; i >= 0; i--) {
    if (p >= CHAPTERS[i].start) return i;
  }
  return 0;
}

/* =====================================================================
   GLSL Shader Sources — Ashima 3D Simplex Noise + Royal Amethyst & Gold Silk
   ===================================================================== */
const NOISE_GLSL = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const FIELD_HEIGHT_GLSL = /* glsl */ `
uniform float uTime, uTravel, uFlip, uBase, uSeed, uSide, uCenter;
uniform vec4 uRip[${RIPPLES}];
uniform sampler2D uTrail;
${NOISE_GLSL}
vec3 fieldHeight(vec2 xz){
  float zz = xz.y - uTravel;
  float h = snoise(vec3(xz.x*0.045 + uSeed, zz*0.045, uTime*0.04)) * 2.3;
  h += snoise(vec3(xz.x*0.12, zz*0.12 + uSeed, uTime*0.09)) * 0.6;
  vec2 tuv = vec2((xz.x + ${FIELD_W / 2}.0) / ${FIELD_W}.0, (xz.y - (${FIELD_Z0}.0)) / ${FIELD_Z1 - FIELD_Z0}.0);
  float tr = texture2D(uTrail, tuv).r;
  tr = smoothstep(0.03, 0.9, tr);
  h -= tr * 1.0;
  float glow = 0.0;
  for(int i=0;i<${RIPPLES};i++){
    vec4 r = uRip[i];
    float age = uTime - r.z;
    if(age > 0.0 && age < 5.0){
      float d = distance(xz, r.xy);
      float front = age * 9.0;
      float w = exp(-pow(d - front, 2.0) * 0.3);
      float dec = pow(1.0 - age/5.0, 1.6) * r.w;
      h += sin((d - front) * 1.3) * w * dec * 2.0;
      glow += w * dec * 1.25;
    }
  }
  return vec3(h, glow, tr);
}
float fieldCurve(float x){ return pow(abs(x)/34.0, 2.2) * 11.0; }
float sideMask(float x){
  float side = mix(1.0, smoothstep(11.0, 26.0, abs(x)), uSide);
  float centre = mix(1.0, mix(0.4, 1.0, smoothstep(3.0, 17.0, abs(x))), uCenter);
  return side * centre;
}
`;

const FIELD_VERT_GLSL = /* glsl */ `
uniform float uPR;
attribute float aRand;
varying float vGlow, vFade, vRand, vTw, vTr;
${FIELD_HEIGHT_GLSL}
void main(){
  vec3 p = position;
  vec3 f = fieldHeight(p.xz);
  float rim = f.z * (1.0 - f.z) * 4.0;
  p.y = uBase + uFlip * (f.x + fieldCurve(p.x) + 0.12 + aRand * 0.7);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float depth = -mv.z;
  gl_Position = projectionMatrix * mv;
  float sz = (0.55 + pow(aRand, 2.0) * 1.6) * (1.0 + (f.y + rim * 0.5) * 1.2);
  gl_PointSize = clamp(sz * uPR * 56.0 / depth, 1.5, 20.0);
  vGlow = f.y + rim * 0.5;
  vRand = aRand;
  vTr = f.z;
  vTw = 0.5 + 0.5 * sin(uTime * (0.8 + aRand * 1.6) + aRand * 90.0);
  vFade = (1.0 - smoothstep(14.0, 70.0, depth)) * smoothstep(1.0, 5.0, depth) * sideMask(p.x);
}`;

const FIELD_FRAG_GLSL = /* glsl */ `
uniform float uVis;
varying float vGlow, vFade, vRand, vTw, vTr;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if(d > 0.5) discard;
  float soft = pow(1.0 - smoothstep(0.0, 0.5, d), 1.6);
  vec3 lilac = vec3(0.847, 0.706, 0.996);
  vec3 gold  = vec3(1.0, 0.737, 0.490);
  vec3 col = mix(lilac, gold, clamp(vRand * 0.75 + vGlow * 0.45, 0.0, 1.0));
  float a = soft * vFade * uVis * (0.35 + 0.65 * vTw) * (1.0 + vGlow) * (1.0 - vTr * 0.45);
  gl_FragColor = vec4(col, a);
}`;

const SURF_VERT_GLSL = /* glsl */ `
varying float vH, vGlow, vFade, vTr;
varying vec3 vN, vW;
${FIELD_HEIGHT_GLSL}
float surfY(vec2 xz, vec3 f){ return uBase + uFlip * (f.x + fieldCurve(xz.x)); }
void main(){
  vec3 p = position;
  vec3 f = fieldHeight(p.xz);
  const float e = 0.4;
  vec2 ax = p.xz + vec2(e, 0.0);
  vec2 az = p.xz + vec2(0.0, e);
  float y0 = surfY(p.xz, f);
  float yx = surfY(ax, fieldHeight(ax));
  float yz = surfY(az, fieldHeight(az));
  vN = normalize(cross(vec3(0.0, yz - y0, e), vec3(e, yx - y0, 0.0)));
  p.y = y0;
  vW = p;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = -mv.z;
  vH = f.x;
  vGlow = f.y;
  vTr = f.z;
  vFade = (1.0 - smoothstep(10.0, 52.0, depth)) * smoothstep(0.8, 5.0, depth) * sideMask(p.x);
}`;

const SURF_FRAG_GLSL = /* glsl */ `
uniform float uVis, uTime, uTravel, uSeed;
varying float vH, vGlow, vFade, vTr;
varying vec3 vN, vW;
${NOISE_GLSL}
void main(){
  vec3 V = normalize(cameraPosition - vW);
  vec3 N = normalize(vN);
  if(dot(N, V) < 0.0) N = -N;
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 3.0);
  float diff = max(dot(N, normalize(vec3(-0.35, 0.85, 0.4))), 0.0);
  float ridge = smoothstep(0.3, 2.0, vH);

  float zz = vW.z - uTravel;
  float s1 = snoise(vec3(vW.x * 0.55 + uSeed, zz * 0.09, uTime * 0.05));
  float s2 = snoise(vec3(vW.x * 1.9, zz * 0.22 + uSeed, uTime * 0.08));
  float streak = clamp(0.5 + 0.35 * s1 + 0.2 * s2, 0.0, 1.0);

  float glow = min((0.22 + fres * 0.85 + pow(diff, 3.0) * 0.25 + ridge * 0.35) * (0.35 + streak * 0.95), 1.38);

  vec3 deep  = vec3(0.11, 0.025, 0.25);
  vec3 royal = vec3(0.52, 0.24, 0.90);
  vec3 gold  = vec3(1.0, 0.76, 0.50);
  vec3 silk = mix(deep, royal, clamp(glow * 1.25, 0.0, 1.0));
  silk = mix(silk, gold, smoothstep(0.72, 1.45, glow));
  silk *= glow * 0.98;

  // Contour wake lines revealed by cursor trail & golden click shockwaves
  float k = vH * 3.2;
  float w = max(fwidth(k), 1e-4);
  float line = 1.0 - min(abs(fract(k) - 0.5) / (w * 1.25), 1.0);
  line *= 1.0 - smoothstep(0.35, 1.0, w);
  float reveal = clamp(smoothstep(0.0, 0.55, vTr) + vGlow * 0.75, 0.0, 1.0);
  vec3 iri = 0.5 + 0.5 * cos(6.2831 * (vec3(0.74, 0.45, 0.14) + vH * 0.32 + vTr * 0.5 + uTime * 0.045));
  vec3 lavender = vec3(0.847, 0.706, 0.996);
  vec3 lineCol = mix(mix(lavender, gold, reveal * 0.65), iri, 0.24);
  float edge = vTr * (1.0 - vTr) * 4.0;
  vec3 hover = lineCol * line * reveal * 0.64 + mix(royal, iri, 0.42) * (vTr * 0.055 + edge * 0.045);

  vec3 finalCol = (silk * (1.0 - vTr * 0.62) * (1.0 - edge * 0.52) + hover) * vFade * uVis;
  float outAlpha = clamp(max(finalCol.r, max(finalCol.g, finalCol.b)), 0.0, 1.0);
  gl_FragColor = vec4(finalCol, outAlpha);
}`;

const DUST_VERT_GLSL = /* glsl */ `
uniform float uTime, uTravel, uPR;
attribute float aRand;
varying float vA, vRand;
void main(){
  vec3 p = position;
  p.z = mod(p.z + uTravel*0.6 + 78.0, 100.0) - 78.0;
  p.y += sin(uTime*0.4 + aRand*30.0)*0.4;
  p.x += cos(uTime*0.3 + aRand*20.0)*0.4;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp((1.0 + aRand*2.0) * uPR * 22.0 / -mv.z, 0.0, 14.0);
  vRand = aRand;
  vA = (1.0 - smoothstep(10.0, 70.0, -mv.z)) * smoothstep(0.5, 3.0, -mv.z) * (0.3 + 0.7 * sin(uTime*1.5 + aRand*50.0)*0.5 + 0.35);
}`;

const DUST_FRAG_GLSL = /* glsl */ `
uniform float uVis;
varying float vA, vRand;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if(d > 0.5) discard;
  vec3 lilac = vec3(0.847, 0.706, 0.996);
  vec3 gold  = vec3(1.0, 0.737, 0.490);
  vec3 col = mix(lilac, gold, smoothstep(0.18, 0.82, vRand));
  gl_FragColor = vec4(col, (1.0 - smoothstep(0.0, 0.5, d)) * vA * uVis * 0.82);
}`;

const SHAPE_VERT_GLSL = /* glsl */ `
uniform float uTime, uPR, uPulse, uHover, uAspect;
uniform vec2 uMouse;
attribute float aRand;
varying float vA, vR, vF;
void main(){
  vec3 p = position;
  p += 0.025 * vec3(
    sin(uTime*1.3 + aRand*40.0),
    cos(uTime*1.1 + aRand*31.0),
    sin(uTime*0.9 + aRand*23.0)
  );
  p += normalize(p + 1e-4) * uPulse * (0.35 + aRand) * 0.9;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mv;
  vec2 ndc = clip.xy / clip.w;
  vec2 d = (ndc - uMouse) * vec2(uAspect, 1.0);
  float g = exp(-dot(d, d) / 0.045) * uHover;
  mv.xy += d * g * 0.55 * (-mv.z) * 0.52;
  float f = g * 0.5;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp((0.62 + aRand*1.45) * uPR * 26.0 / -mv.z, 1.0, 22.0);
  vR = aRand;
  vF = f;
  vA = 0.55 + 0.45 * sin(uTime*2.2 + aRand*60.0);
}`;

const SHAPE_FRAG_GLSL = /* glsl */ `
uniform float uAlpha;
varying float vA, vR, vF;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if(d > 0.5) discard;
  float soft = 1.0 - smoothstep(0.05, 0.5, d);
  vec3 col = mix(
    vec3(0.64, 0.36, 1.0),
    vec3(1.0, 0.80, 0.55),
    clamp(pow(vR, 2.0) + vF * 0.85, 0.0, 1.0)
  );
  gl_FragColor = vec4(col, soft * vA * uAlpha * 0.62);
}`;

/* =====================================================================
   Cursor Trail Texture Painter
   ===================================================================== */
class FieldTrail {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  tex: THREE.CanvasTexture;
  last: [number, number] | null = null;
  size: number;

  constructor(size: number) {
    this.size = size;
    this.canvas = document.createElement("canvas");
    this.canvas.width = size;
    this.canvas.height = size;
    const context = this.canvas.getContext("2d");
    if (!context) {
      throw new Error("2D canvas context unavailable");
    }
    this.ctx = context;
    this.ctx.fillStyle = "#000";
    this.ctx.fillRect(0, 0, size, size);
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.minFilter = THREE.LinearFilter;
    this.tex.magFilter = THREE.LinearFilter;
    this.tex.generateMipmaps = false;
  }

  toPx(xz: THREE.Vector2): [number, number] {
    return [
      ((xz.x + FIELD_W / 2) / FIELD_W) * this.size,
      (1 - (xz.y - FIELD_Z0) / (FIELD_Z1 - FIELD_Z0)) * this.size,
    ];
  }

  dab(x: number, y: number, r: number, a: number) {
    const g = this.ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.5, `rgba(255,255,255,${a * 0.55})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    this.ctx.fillStyle = g;
    this.ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  paint(xz: THREE.Vector2 | null, r = 3.6) {
    if (!xz) {
      this.last = null;
      return;
    }
    const [x, y] = this.toPx(xz);
    const rp = (r / FIELD_W) * this.size;
    if (this.last) {
      const [lx, ly] = this.last;
      const d = Math.hypot(x - lx, y - ly);
      if (d > this.size * 0.25) {
        this.last = [x, y];
        return;
      }
      const steps = Math.max(1, Math.ceil(d / (rp * 0.3)));
      for (let s = 1; s <= steps; s++) {
        this.dab(
          lx + ((x - lx) * s) / steps,
          ly + ((y - ly) * s) / steps,
          rp,
          0.1
        );
      }
    } else {
      this.dab(x, y, rp, 0.1);
    }
    this.last = [x, y];
  }

  update(dt: number) {
    this.ctx.fillStyle = `rgba(0,0,0,${1 - Math.exp(-dt * 0.6)})`;
    this.ctx.fillRect(0, 0, this.size, this.size);
    this.tex.needsUpdate = true;
  }

  dispose() {
    this.tex.dispose();
  }
}

/* =====================================================================
   Sacred Particle Sculpture Generators
   ===================================================================== */
interface ShapeSpec {
  pos: Float32Array;
  rx: number;
  spin: boolean;
  flap?: boolean;
}

function buildShapes(count: number): Record<ShapeKey, ShapeSpec> {
  const R = Math.random;

  const flowerPoint = (scale = 1): [number, number, number] => {
    const r = R();
    if (r < 0.1) {
      const t = R() * TAU;
      const q = Math.sqrt(R()) * 0.38;
      return [
        Math.cos(t) * q * scale,
        Math.sin(t) * q * scale,
        (0.28 - q * 0.4 + R() * 0.06) * scale,
      ];
    }
    if (r < 0.17) {
      const t = (Math.floor(R() * 3) / 3) * TAU + 0.5;
      const q = R() * 0.9;
      return [
        Math.cos(t) * q * scale,
        Math.sin(t) * q * scale,
        (0.3 + q * 0.35) * scale,
      ];
    }
    const inner = r < 0.42;
    const petals = 6;
    const t = R() * TAU;
    const off = inner ? Math.PI / petals : 0;
    const rMax =
      (inner ? 1.35 : 2.15) *
      (0.18 + 0.82 * Math.pow(Math.abs(Math.cos((petals / 2) * (t + off))), 0.75));
    const q = rMax * Math.pow(R(), 0.33);
    const lift = inner ? 0.55 : 0.0;
    return [
      Math.cos(t) * q * scale,
      Math.sin(t) * q * scale,
      (Math.pow(q / 2.15, 2) * (inner ? 0.9 : 0.55) +
        lift * (q / 1.35) -
        0.15 +
        (R() - 0.5) * 0.05) *
        scale,
    ];
  };

  const shapeScatter = () => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const ang = R() * TAU;
      const rad = 4 + R() * 12;
      a[i * 3] = Math.cos(ang) * rad;
      a[i * 3 + 1] = Math.sin(ang) * rad * 0.7;
      a[i * 3 + 2] = -R() * 10 + 3;
    }
    return a;
  };

  const shapeFlower = () => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a.set(flowerPoint(1), i * 3);
    }
    return a;
  };

  const shapeRing = () => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = R();
      let x = 0;
      let y = 0;
      let z = 0;
      if (r < 0.72) {
        const u = R() * TAU;
        const v = R() * TAU;
        const tube = 0.26 * Math.pow(R(), 0.3);
        const rr = 2.05;
        x = (rr + tube * Math.cos(v)) * Math.cos(u);
        z = (rr + tube * Math.cos(v)) * Math.sin(u);
        y = tube * Math.sin(v);
      } else if (r < 0.9) {
        const u = R() * TAU;
        const dash = Math.floor((u / TAU) * 36) % 2;
        const rr = 2.75 + (R() - 0.5) * 0.05;
        const uu = dash ? u : u + TAU / 36;
        x = rr * Math.cos(uu);
        z = rr * Math.sin(uu);
        y = (R() - 0.5) * 0.04;
      } else {
        const u = R() * TAU;
        const rr = 1.45;
        x = rr * Math.cos(u);
        z = rr * Math.sin(u);
        y = (R() - 0.5) * 0.03;
      }
      a[i * 3] = x;
      a[i * 3 + 1] = y;
      a[i * 3 + 2] = z;
    }
    return a;
  };

  const shapeGem = () => {
    const a = new Float32Array(count * 3);
    const sides = 8;
    const rg = 1.75;
    const rt = 0.95;
    const yG = 0.3;
    const yT = 0.95;
    const yC = -1.75;
    const poly = (t: number, rad: number) => {
      const seg = TAU / sides;
      const m = (((t % seg) + seg) % seg) - seg / 2;
      return (rad * Math.cos(Math.PI / sides)) / Math.cos(m);
    };
    for (let i = 0; i < count; i++) {
      let t = R() * TAU;
      const edge = R() < 0.45;
      if (edge) {
        t = Math.round(t / (TAU / sides)) * (TAU / sides);
      }
      const part = R();
      let y = 0;
      let rad = 0;
      if (part < 0.33) {
        const k = R();
        y = lerp(yG, yT, k);
        rad = lerp(rg, rt, k);
        if (edge && R() < 0.3) y = yG;
      } else if (part < 0.45) {
        y = yT;
        rad = rt * (edge ? 1 : Math.sqrt(R()));
        if (!edge && R() < 0.6) rad = rt;
      } else {
        const k = Math.pow(R(), 0.8);
        y = lerp(yG, yC, k);
        rad = lerp(rg, 0, k);
      }
      const pr = poly(t, rad);
      const j = edge ? 0.012 : 0.03;
      a[i * 3] = Math.cos(t) * pr + (R() - 0.5) * j;
      a[i * 3 + 1] = y + (R() - 0.5) * j;
      a[i * 3 + 2] = Math.sin(t) * pr + (R() - 0.5) * j;
    }
    return a;
  };

  const shapeButterfly = () => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = R();
      let x = 0;
      let y = 0;
      let z = (R() - 0.5) * 0.06;
      if (r < 0.08) {
        y = (R() - 0.55) * 2.0;
        const w = 0.09 * (1 - Math.abs(y) * 0.35);
        x = (R() - 0.5) * w * 2;
        z = (R() - 0.5) * w;
      } else if (r < 0.11) {
        const side = R() < 0.5 ? -1 : 1;
        const t = R();
        x = side * (0.06 + t * 0.55);
        y = 0.9 + t * 0.9 - t * t * 0.25;
      } else {
        const t = R() * 12 * Math.PI;
        const e =
          Math.exp(Math.cos(t)) -
          2 * Math.cos(4 * t) -
          Math.pow(Math.sin(t / 12), 5);
        const f = 0.2 + 0.8 * Math.pow(R(), 0.3);
        x = Math.sin(t) * e * 0.58 * f;
        y = Math.cos(t) * e * 0.58 * f - 0.35;
      }
      a[i * 3] = x;
      a[i * 3 + 1] = y;
      a[i * 3 + 2] = z;
    }
    return a;
  };

  const shapeHalo = () => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      if (i < count * 0.34) {
        const u = R() * TAU;
        const rr = 2.75 + (R() - 0.5) * 0.12;
        a.set([Math.cos(u) * rr, Math.sin(u) * rr, (R() - 0.5) * 0.1], i * 3);
      } else {
        a.set(flowerPoint(0.95), i * 3);
      }
    }
    return a;
  };

  return {
    scatter: { pos: shapeScatter(), rx: 0, spin: false },
    flower: { pos: shapeFlower(), rx: -0.35, spin: false },
    ring: { pos: shapeRing(), rx: 0.42, spin: true },
    gem: { pos: shapeGem(), rx: 0.22, spin: true },
    butterfly: { pos: shapeButterfly(), rx: 0.15, spin: false, flap: true },
    halo: { pos: shapeHalo(), rx: -0.2, spin: false },
  };
}

/* =====================================================================
   Declarative SSR-Safe Split-Character Blur-to-Sharp Typography
   ===================================================================== */
function SplitBlurHeading({
  text,
  as: Tag = "h2",
  className = "",
  staggerMs = 22,
  delayMs = 0,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  staggerMs?: number;
  delayMs?: number;
}) {
  const words = text.split(" ");
  let runningIdx = 0;

  return (
    <Tag
      aria-label={text}
      className={className}
      style={
        {
          "--s": `${staggerMs}ms`,
          "--d": `${delayMs}ms`,
        } as React.CSSProperties
      }
    >
      {words.map((word, wi) => {
        const chars = Array.from(word);
        const startIdx = runningIdx;
        runningIdx += chars.length + 1;

        return (
          <React.Fragment key={`${word}-${wi}`}>
            <span className="mana-w" aria-hidden="true">
              {chars.map((char, ci) => (
                <span
                  key={ci}
                  className="mana-ch"
                  style={{ "--i": startIdx + ci } as React.CSSProperties}
                >
                  {char}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

/* =====================================================================
   Main Living Mana Field & Scroll Cinema Component
   ===================================================================== */
export function ManaSilkCinema() {
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoTintRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);

  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [railChapter, setRailChapter] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [isVideoPaused, setIsVideoPaused] = useState<boolean>(false);
  const [isStoryOpen, setIsStoryOpen] = useState<boolean>(false);
  const [webglFailed, setWebglFailed] = useState<boolean>(false);

  const isStoryOpenRef = useRef<boolean>(false);
  const soundOnRef = useRef<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const prefersReducedRef = useRef<boolean>(false);

  useEffect(() => {
    isStoryOpenRef.current = isStoryOpen;
  }, [isStoryOpen]);

  /* -------------------------------------------------------------------
     WebAudio Meditative Harmonic Drone + Click Ripple Chime (Opt-In Only)
     ------------------------------------------------------------------- */
  const playRippleChime = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (!soundOnRef.current || !ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(740 + Math.random() * 200, t);
    osc.frequency.exponentialRampToValueAtTime(220, t + 0.6);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.82);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.86);
  }, []);

  const toggleSound = useCallback(() => {
    if (typeof window === "undefined") return;

    if (!audioCtxRef.current) {
      const AudioCtor =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return;

      const ctx = new AudioCtor();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;
      filter.Q.value = 5;
      filter.connect(master);

      const voices: Array<[number, OscillatorType, number]> = [
        [55, "sawtooth", 0.16],
        [55.35, "sawtooth", 0.16],
        [82.4, "triangle", 0.1],
        [110.6, "sine", 0.08],
      ];

      voices.forEach(([freq, type, level]) => {
        const osc = ctx.createOscillator();
        osc.type = type;
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = level;
        osc.connect(g);
        g.connect(filter);
        osc.start();
      });

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.06;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 240;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }

    const next = !soundOnRef.current;
    soundOnRef.current = next;
    setSoundOn(next);

    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      ctx.resume().catch(() => {});
      master.gain.setTargetAtTime(next ? 0.14 : 0, ctx.currentTime, 0.5);
      if (next) {
        playRippleChime();
      }
    }
  }, [playRippleChime]);

  useEffect(() => {
    return () => {
      soundOnRef.current = false;
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
        masterGainRef.current = null;
      }
    };
  }, []);

  /* -------------------------------------------------------------------
     Hawaii Ocean Background Video Playback & Reduced Motion Sync
     ------------------------------------------------------------------- */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    prefersReducedRef.current = reduce;

    const video = videoRef.current;
    if (!video) return;

    if (reduce) {
      video.pause();
      setIsVideoPaused(true);
    } else {
      video.play().catch(() => {
        // Autoplay may be deferred by browser policy
      });
    }
  }, []);

  const toggleVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsVideoPaused(false);
    } else {
      video.pause();
      setIsVideoPaused(true);
    }
  }, []);

  /* -------------------------------------------------------------------
     Chapter Smooth Navigation via Lenis (or Native Fallback)
     ------------------------------------------------------------------- */
  const scrollToChapter = useCallback((go: number) => {
    const track = trackRef.current;
    if (!track || typeof window === "undefined") return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetY = trackTop + go * scrollable;
    const lenis = window.__lenis;
    const reduce = prefersReducedRef.current;

    if (lenis && !reduce) {
      lenis.scrollTo(targetY, { duration: 1.25 });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: reduce ? "auto" : "smooth",
      });
    }
  }, []);

  /* -------------------------------------------------------------------
     Accessible Story Video Modal Keyboard, Focus Restore & Lenis Pause
     ------------------------------------------------------------------- */
  useEffect(() => {
    if (!isStoryOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const rafId = window.requestAnimationFrame(() => {
      modalCloseRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsStoryOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
      window.__lenis?.start();
      document.removeEventListener("keydown", handleKeyDown, true);
      document.getElementById("mana-story-trigger")?.focus();
    };
  }, [isStoryOpen]);

  /* -------------------------------------------------------------------
     Three.js Living Mana Silk Ocean + 7,500-Particle Sculptures Engine
     ------------------------------------------------------------------- */
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!track || !stage || !canvas || typeof window === "undefined") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    prefersReducedRef.current = reduce;
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    const isSmall = window.innerWidth < 768 || Math.min(window.innerWidth, window.innerHeight) < 700;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isSmall,
        alpha: true,
        premultipliedAlpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      // Still drive scroll chapters & video fade without WebGL
      let fallbackRaf = 0;
      const syncFallback = () => {
        const rect = track.getBoundingClientRect();
        const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
        const p = clamp(-rect.top / scrollable, 0, 1);
        const sec = chapterAt(p);
        setActiveChapter(sec);
        setRailChapter(railIndexAt(sec, p));
        const videoFade = 1 - smooth(0.05, 0.17, p);
        if (videoRef.current) {
          videoRef.current.style.opacity = (0.56 * videoFade).toFixed(4);
        }
        if (scrollCueRef.current) {
          scrollCueRef.current.style.opacity = (1 - smooth(0.0, 0.06, p)).toFixed(4);
        }
      };
      const onFallbackScroll = () => {
        if (!fallbackRaf) {
          fallbackRaf = window.requestAnimationFrame(() => {
            fallbackRaf = 0;
            syncFallback();
          });
        }
      };
      syncFallback();
      window.addEventListener("scroll", onFallbackScroll, { passive: true });
      window.addEventListener("resize", onFallbackScroll);
      return () => {
        if (fallbackRaf) window.cancelAnimationFrame(fallbackRaf);
        window.removeEventListener("scroll", onFallbackScroll);
        window.removeEventListener("resize", onFallbackScroll);
      };
    }

    const PR = Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2);
    renderer.setPixelRatio(PR);
    renderer.setSize(stage.clientWidth || window.innerWidth, stage.clientHeight || window.innerHeight, false);
    renderer.setClearColor(0x140424, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      (stage.clientWidth || window.innerWidth) / Math.max(1, stage.clientHeight || window.innerHeight),
      0.1,
      200
    );
    scene.add(camera);

    /* ---- Living Silk Terrain (Floor + Side Canopy Ceiling) ---- */
    const GRID = isSmall ? 64 : 112;
    const SEGS = isSmall ? 120 : 280;
    const trailSize = isSmall ? 256 : 384;
    const floorTrail = new FieldTrail(trailSize);
    const ceilTrail = new FieldTrail(trailSize);

    interface FieldBundle {
      pts: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
      surf: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
      uniforms: {
        uTime: { value: number };
        uTravel: { value: number };
        uPR: { value: number };
        uFlip: { value: number };
        uBase: { value: number };
        uSeed: { value: number };
        uSide: { value: number };
        uCenter: { value: number };
        uVis: { value: number };
        uTrail: { value: THREE.CanvasTexture };
        uRip: { value: THREE.Vector4[] };
      };
      ripIndex: number;
      trail: FieldTrail;
    }

    const makeField = (
      cols: number,
      rows: number,
      flip: number,
      base: number,
      seed: number,
      trail: FieldTrail,
      segs: number
    ): FieldBundle => {
      const total = cols * rows;
      const pos = new Float32Array(total * 3);
      const rnd = new Float32Array(total);
      let k = 0;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++, k++) {
          pos[k * 3] = -FIELD_W / 2 + ((i + Math.random() * 0.85) / cols) * FIELD_W;
          pos[k * 3 + 2] =
            FIELD_Z0 + ((j + Math.random() * 0.85) / rows) * (FIELD_Z1 - FIELD_Z0);
          rnd[k] = Math.random();
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));

      const uniforms = {
        uTime: { value: 0 },
        uTravel: { value: 0 },
        uPR: { value: PR },
        uFlip: { value: flip },
        uBase: { value: base },
        uSeed: { value: seed },
        uSide: { value: flip < 0 ? 1 : 0 },
        uCenter: { value: 0 },
        uVis: { value: 1 },
        uTrail: { value: trail.tex },
        uRip: {
          value: Array.from({ length: RIPPLES }, () => new THREE.Vector4(0, 0, -99, 0)),
        },
      };

      const ptsMat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: FIELD_VERT_GLSL,
        fragmentShader: FIELD_FRAG_GLSL,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const pts = new THREE.Points(geo, ptsMat);
      pts.frustumCulled = false;

      const sgeo = new THREE.PlaneGeometry(
        FIELD_W,
        FIELD_Z1 - FIELD_Z0,
        segs,
        Math.round(segs * 1.2)
      );
      sgeo.rotateX(-Math.PI / 2);
      sgeo.translate(0, 0, (FIELD_Z0 + FIELD_Z1) / 2);

      // Premultiplied-safe additive blending so dark valleys reveal the Hawaii ocean at prog = 0
      const surfMat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: SURF_VERT_GLSL,
        fragmentShader: SURF_FRAG_GLSL,
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendEquation: THREE.AddEquation,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneFactor,
        blendSrcAlpha: THREE.OneFactor,
        blendDstAlpha: THREE.OneFactor,
        side: THREE.DoubleSide,
      });

      const surf = new THREE.Mesh(sgeo, surfMat);
      surf.frustumCulled = false;

      scene.add(surf);
      scene.add(pts);

      return { pts, surf, uniforms, ripIndex: 0, trail };
    };

    const floorField = makeField(GRID, GRID, 1, 0, 0, floorTrail, SEGS);
    const ceilField = makeField(
      Math.round(GRID * 0.8),
      Math.round(GRID * 0.8),
      -1,
      7.4,
      13.7,
      ceilTrail,
      Math.round(SEGS * 0.7)
    );

    /* ---- 1,500 Floating Hawaiian Gold & Lilac Mana Dust Motes ---- */
    const DUST = isSmall ? 650 : 1500;
    const dustGeo = new THREE.BufferGeometry();
    {
      const p = new Float32Array(DUST * 3);
      const r = new Float32Array(DUST);
      for (let i = 0; i < DUST; i++) {
        p[i * 3] = (Math.random() - 0.5) * 50;
        p[i * 3 + 1] = Math.random() * 9 - 1;
        p[i * 3 + 2] = -Math.random() * 80 + 20;
        r[i] = Math.random();
      }
      dustGeo.setAttribute("position", new THREE.BufferAttribute(p, 3));
      dustGeo.setAttribute("aRand", new THREE.BufferAttribute(r, 1));
    }

    const dustMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uTravel: { value: 0 },
        uPR: { value: PR },
        uVis: { value: 0.32 },
      },
      vertexShader: DUST_VERT_GLSL,
      fragmentShader: DUST_FRAG_GLSL,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    dust.frustumCulled = false;
    scene.add(dust);

    /* ---- 7,500 Morphing Luminous Sacred Mana Particle Sculptures ---- */
    const N = isSmall ? 3600 : 7500;
    const shapes = buildShapes(N);
    const curPos = shapes.scatter.pos.slice();
    const particleSpeed = new Float32Array(N);
    const shapeGeo = new THREE.BufferGeometry();
    {
      const randAttr = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        randAttr[i] = Math.random();
        particleSpeed[i] = 0.024 + Math.random() * 0.05;
      }
      const posAttr = new THREE.BufferAttribute(curPos, 3);
      posAttr.setUsage(THREE.DynamicDrawUsage);
      shapeGeo.setAttribute("position", posAttr);
      shapeGeo.setAttribute("aRand", new THREE.BufferAttribute(randAttr, 1));
    }

    const shapeMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPR: { value: PR },
        uPulse: { value: 0 },
        uAlpha: { value: 0.36 },
        uMouse: { value: new THREE.Vector2(9, 9) },
        uHover: { value: 0 },
        uAspect: { value: (stage.clientWidth || window.innerWidth) / Math.max(1, stage.clientHeight || window.innerHeight) },
      },
      vertexShader: SHAPE_VERT_GLSL,
      fragmentShader: SHAPE_FRAG_GLSL,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });

    const sculpt = new THREE.Points(shapeGeo, shapeMat);
    sculpt.frustumCulled = false;
    sculpt.renderOrder = 10;

    const sculptRig = new THREE.Group();
    sculptRig.add(sculpt);
    camera.add(sculptRig);

    /* ---- Scroll, Raycast, Pointer & Click Ripple State ---- */
    let targetProg = 0;
    let prog = 0;
    let lastActiveChapter = 0;
    let lastRailChapter = 0;

    const readScrollProgress = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      targetProg = clamp(-rect.top / scrollable, 0, 1);
    };
    readScrollProgress();
    prog = targetProg;

    const ndc = new THREE.Vector2(0, 0);
    const ndcSmooth = new THREE.Vector2(0, 0);
    let pointerIn = false;
    let lastTouch = 0;
    let ceilVis = 0;
    const ray = new THREE.Raycaster();

    const planeHit = (y: number): THREE.Vector2 | null => {
      ray.setFromCamera(ndc, camera);
      const o = ray.ray.origin;
      const d = ray.ray.direction;
      if (Math.abs(d.y) < 1e-4) return null;
      const t = (y - o.y) / d.y;
      if (t < 0 || t > 140) return null;
      return new THREE.Vector2(o.x + d.x * t, o.z + d.z * t);
    };

    const setPointerFromEvent = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      ndc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      );
      pointerIn = true;
    };

    const addRipple = (field: FieldBundle, at: THREE.Vector2, strength: number) => {
      const k = field.ripIndex++ % RIPPLES;
      field.uniforms.uRip.value[k].set(
        at.x,
        at.y,
        field.uniforms.uTime.value,
        strength
      );
    };

    const tapTimers = new Set<number>();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || isStoryOpenRef.current) return;
      setPointerFromEvent(e);
    };

    const onPointerLeave = () => {
      pointerIn = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isStoryOpenRef.current) return;
      if (
        e.target instanceof Element &&
        e.target.closest("button, a, [role='dialog'], [data-mana-interactive]")
      ) {
        return;
      }

      setPointerFromEvent(e);
      if (e.pointerType === "touch") {
        lastTouch = performance.now();
      }

      const hitF = planeHit(0.4 + FLOOR_DROP * ceilVis);
      const hitC = ceilVis > 0.3 ? planeHit(CEIL_Y) : null;
      ray.setFromCamera(ndc, camera);
      if (ray.ray.direction.y < 0 && hitF) {
        addRipple(floorField, hitF, 1);
      } else if (hitC) {
        addRipple(ceilField, hitC, 1);
      } else if (hitF) {
        addRipple(floorField, hitF, 1);
      }

      shapeMat.uniforms.uPulse.value = Math.min(
        1.2,
        shapeMat.uniforms.uPulse.value + (reduce ? 0.28 : 0.92)
      );

      if (!reduce) {
        const rect = stage.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        for (const isSecond of [false, true]) {
          const ring = document.createElement("span");
          ring.className = isSecond ? "mana-tap mana-tap-two" : "mana-tap";
          ring.style.left = `${lx}px`;
          ring.style.top = `${ly}px`;
          ring.setAttribute("aria-hidden", "true");
          stage.appendChild(ring);
          const timerId = window.setTimeout(() => {
            ring.remove();
            tapTimers.delete(timerId);
          }, 1250);
          tapTimers.add(timerId);
        }
      }

      playRippleChime();
    };

    const onResize = () => {
      const w = stage.clientWidth || window.innerWidth;
      const h = Math.max(1, stage.clientHeight || window.innerHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 0.8 ? 62 : 55;
      camera.updateProjectionMatrix();
      shapeMat.uniforms.uAspect.value = w / h;
      readScrollProgress();
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", readScrollProgress, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("blur", onPointerLeave);

    onResize();

    /* ---- Animation Loop (Paused Automatically via IntersectionObserver) ---- */
    const camPos = new THREE.Vector3();
    const camLook = new THREE.Vector3();
    const HERO_POS = new THREE.Vector3(0, 10.5, 24);
    const HERO_LOOK = new THREE.Vector3(0, 0.5, -14);
    const IN_POS = new THREE.Vector3(0, 3.7, 9);
    const IN_LOOK = new THREE.Vector3(0, 3.5, -14);

    let shapeKey: ShapeKey = shapeAt(prog);
    let spin = 0;
    let time = 0;
    let lastNow = performance.now();
    let rigY = isSmall ? 1.05 : 1.15;
    let rigS = isSmall ? 0.58 : 0.88;
    let rigRx = 0;

    let rafId = 0;
    let isInViewport = true;
    let isDocVisible = !document.hidden;

    const frame = (now: number) => {
      rafId = 0;
      if (!isInViewport || !isDocVisible) return;

      const dt = clamp((now - lastNow) / 1000, 0, 0.05);
      lastNow = now;
      time += dt;

      prog += (targetProg - prog) * Math.min(1, dt * (reduce ? 8 : 4.6));
      const dive = smooth(0.05, 0.17, prog);
      ceilVis = dive;

      // Blend WebGL clear alpha from transparent over the Hawaii video (prog=0) to pure #140424 inside the tunnel
      renderer.setClearColor(0x140424, dive);

      // Drive Hawaii ocean video & opening scroll prompt directly via refs (zero React re-renders)
      const videoFade = 1 - dive;
      const videoEl = videoRef.current;
      if (videoEl) {
        const nextOpacity = 0.56 * videoFade;
        videoEl.style.opacity = nextOpacity.toFixed(4);
        videoEl.style.visibility = nextOpacity > 0.002 ? "visible" : "hidden";
      }
      const tintEl = videoTintRef.current;
      if (tintEl) {
        tintEl.style.opacity = videoFade.toFixed(4);
      }
      const cueEl = scrollCueRef.current;
      if (cueEl) {
        const cueOpacity = 1 - smooth(0.0, 0.06, prog);
        cueEl.style.opacity = cueOpacity.toFixed(4);
        cueEl.style.visibility = cueOpacity > 0.01 ? "visible" : "hidden";
      }

      // Camera dive & subtle pointer parallax
      ndcSmooth.lerp(ndc, Math.min(1, dt * 3));
      camPos.lerpVectors(HERO_POS, IN_POS, dive);
      camLook.lerpVectors(HERO_LOOK, IN_LOOK, dive);
      const bob = reduce ? 0 : Math.sin(time * 0.5) * 0.14 * dive;
      camPos.x += ndcSmooth.x * (1.2 - dive * 0.4);
      camPos.y += ndcSmooth.y * 0.5 + bob;
      camLook.x += ndcSmooth.x * 0.6;
      camera.position.copy(camPos);
      camera.lookAt(camLook);
      camera.updateMatrixWorld();

      const travel = prog * 120 + time * (reduce ? 0.15 : 1.0);

      floorField.uniforms.uTime.value = time;
      floorField.uniforms.uTravel.value = travel;
      floorField.uniforms.uBase.value = FLOOR_DROP * dive;
      floorField.uniforms.uCenter.value = dive;

      ceilField.uniforms.uTime.value = time;
      ceilField.uniforms.uTravel.value = travel;
      ceilField.uniforms.uVis.value = ceilVis * 0.85;

      dustMat.uniforms.uTime.value = time;
      dustMat.uniforms.uTravel.value = travel;
      dustMat.uniforms.uVis.value = 0.32 + dive * 0.68;

      // Paint cursor wake contour trail into floor/ceiling field space
      const painting = pointerIn || performance.now() - lastTouch < 600;
      ray.setFromCamera(ndc, camera);
      const lookingDown = ray.ray.direction.y < 0.02;
      floorTrail.paint(
        painting && lookingDown ? planeHit(0.4 + FLOOR_DROP * ceilVis) : null
      );
      ceilTrail.paint(
        painting && !lookingDown && ceilVis > 0.2 ? planeHit(CEIL_Y) : null
      );
      floorTrail.update(dt);
      ceilTrail.update(dt);

      // Update active chapter UI only on chapter transition
      const nextChapter = chapterAt(prog);
      if (nextChapter !== lastActiveChapter) {
        lastActiveChapter = nextChapter;
        setActiveChapter(nextChapter);
      }
      const nextRail = railIndexAt(nextChapter, prog);
      if (nextRail !== lastRailChapter) {
        lastRailChapter = nextRail;
        setRailChapter(nextRail);
      }

      // Morph 7,500 particles smoothly between sacred sculptures
      const nextShapeKey = shapeAt(prog);
      if (nextShapeKey !== shapeKey) {
        shapeKey = nextShapeKey;
      }
      const activeShape = shapes[shapeKey];
      const tgt = activeShape.pos;
      const flap = activeShape.flap && !reduce ? Math.sin(time * 2.4) * 0.6 : 0;
      const rate = dt * 60;

      for (let i = 0, j = 0; i < N; i++, j += 3) {
        let tx = tgt[j];
        let ty = tgt[j + 1];
        let tz = tgt[j + 2];
        if (activeShape.flap && !reduce) {
          const ax = Math.abs(tx);
          tz += ax * flap * 0.85;
          tx *= 1 - Math.abs(flap) * 0.22;
        }
        const k = Math.min(1, particleSpeed[i] * rate);
        curPos[j] += (tx - curPos[j]) * k;
        curPos[j + 1] += (ty - curPos[j + 1]) * k;
        curPos[j + 2] += (tz - curPos[j + 2]) * k;
      }
      (shapeGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

      const su = shapeMat.uniforms;
      su.uTime.value = time;
      su.uPulse.value *= Math.pow(0.04, dt);
      su.uMouse.value.lerp(ndc, Math.min(1, dt * 5));
      su.uHover.value = lerp(
        su.uHover.value,
        pointerIn && !isTouch ? 1 : 0,
        Math.min(1, dt * 2.5)
      );
      su.uAlpha.value = lerp(
        su.uAlpha.value,
        shapeKey === "scatter" ? 0.34 : 1.0,
        Math.min(1, dt * 2.2)
      );

      // Position particle sculpture cleanly in UPPER center (never overlapping bottom text)
      const w = stage.clientWidth || window.innerWidth;
      const h = Math.max(1, stage.clientHeight || window.innerHeight);
      const aspect = w / h;
      const portrait = aspect < 0.9;
      const isOutro = shapeKey === "halo";

      const targetRigS =
        (portrait ? clamp(aspect * 1.12, 0.48, 0.82) : 0.88) *
        (isOutro ? 0.76 : 1.0);
      const targetRigY = (portrait ? 1.05 : 1.15) + (isOutro ? 0.09 : 0);

      rigS = lerp(rigS, targetRigS, Math.min(1, dt * 3));
      rigY = lerp(rigY, targetRigY, Math.min(1, dt * 3));
      sculptRig.position.set(0, rigY, -7.5);
      sculptRig.scale.setScalar(rigS);

      if (activeShape.spin && !reduce) {
        spin += dt * 0.45;
      } else {
        spin += (Math.round(spin / TAU) * TAU - spin) * Math.min(1, dt * 1.5);
      }
      const sway = reduce ? 0 : Math.sin(time * 0.4) * 0.28;
      rigRx = lerp(rigRx, activeShape.rx - ndcSmooth.y * 0.24, Math.min(1, dt * 2.5));
      sculpt.rotation.set(
        rigRx,
        spin + sway + ndcSmooth.x * 0.45,
        shapeKey === "scatter" && !reduce ? time * 0.02 : 0
      );

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(frame);
    };

    const ensureLoop = () => {
      if (isInViewport && isDocVisible && !rafId) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(frame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewport = Boolean(entry?.isIntersecting);
        if (isInViewport) {
          readScrollProgress();
          ensureLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "200px 0px 200px 0px" }
    );
    observer.observe(track);

    const onVisibilityChange = () => {
      isDocVisible = !document.hidden;
      if (isDocVisible) {
        ensureLoop();
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    ensureLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", readScrollProgress);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("blur", onPointerLeave);

      tapTimers.forEach((id) => window.clearTimeout(id));
      tapTimers.clear();
      stage.querySelectorAll(".mana-tap").forEach((el) => el.remove());

      // Dispose all WebGL resources cleanly
      floorField.pts.geometry.dispose();
      floorField.pts.material.dispose();
      floorField.surf.geometry.dispose();
      floorField.surf.material.dispose();
      floorField.trail.dispose();

      ceilField.pts.geometry.dispose();
      ceilField.pts.material.dispose();
      ceilField.surf.geometry.dispose();
      ceilField.surf.material.dispose();
      ceilField.trail.dispose();

      dustGeo.dispose();
      dustMat.dispose();

      shapeGeo.dispose();
      shapeMat.dispose();

      renderer.dispose();
    };
  }, [playRippleChime]);

  const storyVideo = FEATURED_VIDEOS.hunaShort;

  return (
    <section
      ref={trackRef}
      aria-label="Living Mana Field Experience"
      className="relative h-[460vh] w-full bg-[#140424] md:h-[560vh]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#140424] select-none"
      >
        {/* Layer 0: Real Hawaiian Ocean Video (Chapter 0 Horizon Fusion) */}
        <video
          ref={videoRef}
          src={HERO_CONTENT.videoSrc}
          poster={HERO_CONTENT.posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{ opacity: 0.56 }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Subtle Violet-Ocean Atmospheric Blend over Chapter 0 Video */}
        <div
          ref={videoTintRef}
          aria-hidden="true"
          style={{
            opacity: 1,
            background:
              "linear-gradient(180deg, rgba(20,4,36,0.46) 0%, rgba(58,24,104,0.28) 46%, rgba(20,4,36,0.78) 100%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Layer 1: Three.js Real-Time Living Mana Silk Ocean + Sacred Particle Sculptures */}
        {!webglFailed ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 block h-full w-full touch-pan-y"
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 54% at 50% 34%, rgba(133, 61, 230, 0.36) 0%, rgba(255, 188, 125, 0.14) 36%, rgba(20, 4, 36, 0.96) 78%)",
            }}
          />
        )}

        {/* Layer 2: Soft Bottom Vignette Shade for AAA Editorial Legibility */}
        <div
          aria-hidden="true"
          className="mana-shade pointer-events-none absolute inset-0 z-10"
        />

        {/* ===============================================================
            Editorial Chapters Overlay (Zero Overlap with Upper 3D Sculptures)
            =============================================================== */}
        <div className="pointer-events-none absolute inset-0 z-20">
          {/* Chapter 0: Hero — Immediately Visible at prog = 0 (Zero Delay Traps) */}
          <article
            aria-hidden={activeChapter !== 0}
            className={`mana-panel absolute inset-0 flex items-end ${
              activeChapter === 0 ? "is-active" : ""
            }`}
          >
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-6 px-6 pb-20 sm:px-8 sm:pb-24 md:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-12 lg:px-12">
              <div className="min-w-0">
                <div
                  className="mana-fx mb-5 flex items-center gap-4 sm:mb-6 sm:gap-5"
                  style={{ "--d": "0ms" } as React.CSSProperties}
                >
                  <div data-mana-interactive className="shrink-0">
                    <span className="sm:hidden">
                      <BrandSeal variant="hero-mobile" draggable backdrop glow />
                    </span>
                    <span className="hidden sm:inline-flex">
                      <BrandSeal variant="hero" draggable backdrop glow />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-normal tracking-[0.04em] text-white sm:text-2xl lg:text-[26px]">
                      Dr. Patrick Scott
                    </p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-[#FFBC7D]/90 sm:text-[13px]">
                      PhD · LCSW · Kumu of Ancient Hawaiian Huna
                    </p>
                  </div>
                </div>

                <SplitBlurHeading
                  as="h1"
                  text={HERO_CONTENT.headline}
                  staggerMs={16}
                  delayMs={0}
                  className="font-display text-[1.75rem] font-normal leading-[1.14] tracking-[0.012em] text-white sm:text-[2.45rem] lg:text-[3rem] xl:text-[3.4rem]"
                />
              </div>

              <div
                className="mana-fx flex flex-col items-start"
                style={{ "--d": "120ms" } as React.CSSProperties}
              >
                <p className="max-w-[420px] font-sans text-sm leading-[1.68] text-[#DFD5EC] sm:text-[0.95rem]">
                  {HERO_CONTENT.subheadline}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
                  <Magnet padding={44} magnetStrength={4} maxOffset={9} scale={1.02}>
                    <Link
                      href={HERO_CONTENT.primaryCta.href}
                      tabIndex={activeChapter === 0 ? 0 : -1}
                      className="group inline-flex items-center gap-3 rounded-full bg-[#F8F7FA] py-2 pl-6 pr-2 text-sm font-semibold tracking-[0.01em] text-[#140424] transition-colors duration-300 hover:bg-[#FFBC7D]"
                    >
                      <span>{HERO_CONTENT.primaryCta.label}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#140424] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </Link>
                  </Magnet>

                  <Magnet padding={40} magnetStrength={4.5} maxOffset={8}>
                    <StarBorder
                      as="button"
                      id="mana-story-trigger"
                      type="button"
                      tabIndex={activeChapter === 0 ? 0 : -1}
                      onClick={() => setIsStoryOpen(true)}
                      color="#FFBC7D"
                      trailColor="#9D6BFF"
                      duration={5.4}
                      thickness={1.25}
                      radius={999}
                      hover="lap"
                      sparkle
                      backgroundColor="rgba(20, 4, 36, 0.78)"
                      textColor="#FFFFFF"
                      borderColor="rgba(255, 188, 125, 0.34)"
                      className="group gap-2.5 !py-2.5 !pl-4 !pr-5 text-sm font-medium tracking-[0.01em] transition-colors duration-300 hover:text-[#FFBC7D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-[#FFBC7D] transition-colors duration-300 group-hover:border-[#FFBC7D]">
                        <Play
                          className="h-3.5 w-3.5 translate-x-[1px] fill-current"
                          strokeWidth={1.5}
                        />
                      </span>
                      <span>Watch His Story</span>
                    </StarBorder>
                  </Magnet>
                </div>
              </div>
            </div>
          </article>

          {/* Chapters 1–5: Centered Bottom Editorial Statements Below Upper-Center 3D Sculptures */}
          {CHAPTERS.slice(1).map((chapter, idx) => {
            const chapterIndex = idx + 1;
            const isActive = activeChapter === chapterIndex;
            const isFinal = chapterIndex === CHAPTERS.length - 1;

            return (
              <article
                key={chapter.id}
                aria-hidden={!isActive}
                className={`mana-panel absolute inset-x-0 bottom-[68px] px-6 sm:px-8 md:bottom-[clamp(48px,7vh,86px)] ${
                  isActive ? "is-active" : ""
                }`}
              >
                <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                  <SplitBlurHeading
                    as="h2"
                    text={chapter.heading ?? ""}
                    staggerMs={24}
                    delayMs={20}
                    className="font-display text-[clamp(2.2rem,5.2vw,4.75rem)] font-normal leading-[1.06] tracking-[0.015em] text-white"
                  />

                  <p
                    className="mana-fx mt-4 max-w-2xl font-sans text-[0.95rem] leading-[1.66] text-[#E4DAF0] sm:text-base md:text-[1.0625rem]"
                    style={{ "--d": "180ms" } as React.CSSProperties}
                  >
                    {chapter.body}
                  </p>

                  {isFinal ? (
                    <div
                      className="mana-fx mt-6"
                      style={{ "--d": "280ms" } as React.CSSProperties}
                    >
                      <Magnet padding={48} magnetStrength={3.8} maxOffset={10} scale={1.025}>
                        <Link
                          href="/about"
                          tabIndex={isActive ? 0 : -1}
                          className="group inline-flex items-center gap-3 rounded-full bg-[#FFBC7D] py-2.5 pl-7 pr-2.5 text-sm font-semibold tracking-[0.01em] text-[#140424] shadow-[0_0_32px_rgba(255,188,125,0.34)] transition-colors duration-300 hover:bg-[#F8F7FA]"
                        >
                          <span>Meet Dr. Patrick</span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#140424] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                        </Link>
                      </Magnet>
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        {/* ===============================================================
            HUD Controls (Discreet, Luxury, Non-Intrusive)
            =============================================================== */}

        {/* Right-Edge Minimalist Chapter Rail (Zero Section Numbers) */}
        <nav
          aria-label="Scroll Cinema Chapters"
          className="pointer-events-none absolute right-5 top-1/2 z-30 hidden -translate-y-1/2 md:block lg:right-8"
        >
          <ul className="flex flex-col items-end gap-3.5">
            {CHAPTERS.map((chapter, idx) => {
              const isCurrent = railChapter === idx;
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => scrollToChapter(chapter.go)}
                    aria-current={isCurrent ? "step" : undefined}
                    className="group pointer-events-auto flex items-center gap-2.5 py-0.5 text-right transition-colors duration-300"
                  >
                    <span
                      className={`font-sans text-[11px] font-medium tracking-[0.06em] transition-all duration-300 ${
                        isCurrent
                          ? "translate-x-0 text-[#F8F7FA] opacity-100"
                          : "translate-x-1.5 text-[#C5B5DA] opacity-0 group-hover:translate-x-0 group-hover:opacity-90 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                      }`}
                    >
                      {chapter.railLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "scale-[1.85] bg-[#FFBC7D] shadow-[0_0_12px_rgba(255,188,125,0.9)]"
                          : "bg-white/35 group-hover:bg-[#FFBC7D]/80"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom-Left Subtle Ambient Sound + Opening Video Controls */}
        <div className="pointer-events-none absolute bottom-5 left-5 z-30 flex items-center gap-2.5 sm:bottom-7 sm:left-8 lg:left-12">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            className={`pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#140424]/70 px-3.5 py-2 text-xs font-medium tracking-[0.02em] text-[#E4DAF0] backdrop-blur-sm transition-colors duration-300 hover:border-[#FFBC7D]/60 hover:text-white ${
              soundOn ? "mana-sound-on border-[#FFBC7D]/45 text-white" : ""
            }`}
          >
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              <span className="mana-eq-bar" />
              <span className="mana-eq-bar" />
              <span className="mana-eq-bar" />
              <span className="mana-eq-bar" />
            </span>
            <span>{soundOn ? "Sound on" : "Ambient sound"}</span>
          </button>

          <button
            type="button"
            onClick={toggleVideo}
            aria-label={
              isVideoPaused
                ? "Play Hawaiian ocean background video"
                : "Pause Hawaiian ocean background video"
            }
            title={
              isVideoPaused
                ? "Play ocean background video"
                : "Pause ocean background video"
            }
            tabIndex={activeChapter === 0 ? 0 : -1}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#140424]/70 text-[#D8CEE6] backdrop-blur-sm transition-all duration-300 hover:border-[#FFBC7D]/60 hover:text-[#FFBC7D] ${
              activeChapter === 0
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            {isVideoPaused ? (
              <Play className="h-3.5 w-3.5 translate-x-[1px]" strokeWidth={1.6} />
            ) : (
              <Pause className="h-3.5 w-3.5" strokeWidth={1.6} />
            )}
          </button>
        </div>

        {/* Bottom-Center Subtle Scroll Prompt (Chapter 0, Fades Smoothly on Scroll) */}
        <div
          ref={scrollCueRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2.5 sm:bottom-7 sm:flex"
        >
          <span className="mana-dot-breathe h-1.5 w-1.5 rounded-full bg-[#FFBC7D]" />
          <span className="font-sans text-xs font-medium tracking-[0.04em] text-[#D8CEE6]/85">
            Scroll to enter the field
          </span>
        </div>
      </div>

      {/* =================================================================
          Accessible Story Video Lightbox Modal (YouTube rwnkCzzauIo)
          ================================================================= */}
      {isStoryOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mana-story-modal-title"
          onClick={() => setIsStoryOpen(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#140424]/92 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/15 bg-[#1F0B35]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
              <h2
                id="mana-story-modal-title"
                className="font-serif text-xl font-medium text-white sm:text-2xl"
              >
                {storyVideo.title}
              </h2>
              <button
                ref={modalCloseRef}
                type="button"
                onClick={() => setIsStoryOpen(false)}
                aria-label="Close video dialog"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#140424] text-[#D8CEE6] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="aspect-video w-full bg-[#140424]">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${storyVideo.youtubeId}?autoplay=1&rel=0`}
                title={storyVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 text-sm text-[#D8CEE6]">
              <p>{storyVideo.description}</p>
              <Link
                href="/testimonials"
                onClick={() => setIsStoryOpen(false)}
                className="inline-flex items-center gap-1.5 font-medium text-[#FFBC7D] transition-colors hover:text-white"
              >
                <span>Explore all videos</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
