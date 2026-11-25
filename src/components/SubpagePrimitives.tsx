"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/* --------------------------------------------------------------------------
   1. AmbientManaCanvas
   Whisper-quiet 2D Canvas silk-light waves + drifting mana starlight motes +
   pointer-following warm aura. Zero WebGL context overhead, auto-pauses offscreen.
--------------------------------------------------------------------------- */
export interface AmbientManaCanvasProps {
  /** Primary silk wave accent color (hex, default royal amethyst #853DE6) */
  accentHex?: string;
  /** Secondary luminous highlight color (hex, default Hawaiian gold #FFBC7D) */
  secondaryHex?: string;
  /** Visual density of silk waves & starlight motes */
  density?: "subtle" | "medium";
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [133, 61, 230];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function AmbientManaCanvas({
  accentHex = "#853DE6",
  secondaryHex = "#FFBC7D",
  density = "medium",
  className = "",
}: AmbientManaCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const [ar, ag, ab] = hexToRgb(accentHex);
    const [sr, sg, sb] = hexToRgb(secondaryHex);

    const moteCount = density === "medium" ? 44 : 26;
    const motes = Array.from({ length: moteCount }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7) % 233280) / 233280;
      const r3 = ((seed * 13) % 233280) / 233280;
      return {
        x: r1,
        y: r2,
        radius: 0.9 + r3 * 2.1,
        speedY: 0.008 + r1 * 0.016,
        driftX: (r2 - 0.5) * 0.012,
        phase: r3 * Math.PI * 2,
        isGold: i % 3 === 0,
      };
    });

    const pointer = { x: 0.68, y: 0.42, tx: 0.68, ty: 0.42, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { rootMargin: "160px" }
    );
    io.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
        pointer.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const t0 = performance.now();
    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (!isVisible || width <= 1 || height <= 1) return;

      const t = (now - t0) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient amethyst + pointer-tracking golden halo
      const px = pointer.x * width;
      const py = pointer.y * height;
      const haloR = Math.max(width, height) * 0.42;

      const g1 = ctx.createRadialGradient(px, py, 0, px, py, haloR);
      g1.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, ${pointer.active ? 0.13 : 0.07})`);
      g1.addColorStop(0.45, `rgba(${ar}, ${ag}, ${ab}, 0.11)`);
      g1.addColorStop(1, "rgba(24, 5, 43, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Second slow-breathing counter-orb
      const bx = width * (0.24 + Math.sin(t * 0.18) * 0.08);
      const by = height * (0.62 + Math.cos(t * 0.15) * 0.08);
      const g2 = ctx.createRadialGradient(bx, by, 0, bx, by, haloR * 0.9);
      g2.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.16)`);
      g2.addColorStop(1, "rgba(24, 5, 43, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 3 silky undulating Mana light ribbons
      const ribbonCount = density === "medium" ? 3 : 2;
      for (let r = 0; r < ribbonCount; r++) {
        const baseY = height * (0.34 + r * 0.24);
        const amp = height * (0.065 + r * 0.018);
        const freq = 0.0028 + r * 0.0009;
        const speed = 0.34 + r * 0.14;

        ctx.beginPath();
        const steps = 40;
        for (let s = 0; s <= steps; s++) {
          const x = (s / steps) * width;
          const distCursor = Math.hypot(x - px, baseY - py);
          const pull = Math.exp(-((distCursor / 260) ** 2)) * (py - baseY) * 0.22;
          const y =
            baseY +
            Math.sin(x * freq + t * speed + r * 2.1) * amp +
            Math.cos(x * freq * 1.8 - t * speed * 0.65) * (amp * 0.4) +
            pull;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const lineGrad = ctx.createLinearGradient(0, baseY, width, baseY);
        lineGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`);
        lineGrad.addColorStop(
          0.3,
          r === 1
            ? `rgba(${sr}, ${sg}, ${sb}, 0.22)`
            : `rgba(${ar}, ${ag}, ${ab}, 0.28)`
        );
        lineGrad.addColorStop(
          0.7,
          r === 0
            ? `rgba(${sr}, ${sg}, ${sb}, 0.2)`
            : `rgba(${ar}, ${ag}, ${ab}, 0.24)`
        );
        lineGrad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);

        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = r === 1 ? 1.5 : 1.15;
        ctx.stroke();
      }

      // Drifting golden & lilac starlight motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const mx = ((m.x + t * m.driftX + 10) % 1) * width;
        const my = ((m.y - t * m.speedY + 10) % 1) * height;
        const twinkle = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.4 + m.phase));
        ctx.beginPath();
        ctx.arc(mx, my, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = m.isGold
          ? `rgba(${sr}, ${sg}, ${sb}, ${twinkle * 0.72})`
          : `rgba(216, 180, 254, ${twinkle * 0.52})`;
        ctx.fill();
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [accentHex, secondaryHex, density, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${className}`}
        style={{
          background: `radial-gradient(60% 55% at 72% 38%, ${accentHex}28 0%, transparent 65%), radial-gradient(45% 45% at 24% 68%, ${secondaryHex}18 0%, transparent 70%)`,
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

/* --------------------------------------------------------------------------
   2. TiltSurface
   Tactile 3D micro-tilt + pointer-tracking warm Hawaiian-gold specular sheen.
--------------------------------------------------------------------------- */
export interface TiltSurfaceProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum rotation angle in degrees (default 5) */
  maxTilt?: number;
  /** Specular highlight rgba color (default warm Hawaiian gold) */
  glowColor?: string;
  /** Hover lift in pixels (default 4) */
  lift?: number;
}

export function TiltSurface({
  children,
  className = "",
  maxTilt = 5,
  glowColor = "rgba(255, 188, 125, 0.16)",
  lift = 4,
}: TiltSurfaceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.6 });
  const glowX = useSpring(rawGlowX, { stiffness: 260, damping: 28 });
  const glowY = useSpring(rawGlowY, { stiffness: 260, damping: 28 });

  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${glowX}% ${glowY}%, ${glowColor}, transparent 68%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawGlowX.set(px * 100);
    rawGlowY.set(py * 100);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") setHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: hovered ? -lift : 0 }}
        transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
        className={`relative h-full ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.28 }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      </motion.div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. ScrollParallaxImage
   Scroll-linked vertical depth framing for editorial photography.
--------------------------------------------------------------------------- */
export interface ScrollParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Parallax travel in pixels from -speed to +speed (default 24) */
  speed?: number;
  loading?: "eager" | "lazy";
  children?: React.ReactNode;
}

export function ScrollParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  speed = 22,
  loading = "lazy",
  children,
}: ScrollParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        style={prefersReducedMotion ? undefined : { y, scale: 1.1 }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
      {children}
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. BreathingAura
   Slow 6-second meditative inhale/exhale luminous ring pulse.
--------------------------------------------------------------------------- */
export interface BreathingAuraProps {
  colorHex?: string;
  className?: string;
}

export function BreathingAura({
  colorHex = "#FFBC7D",
  className = "",
}: BreathingAuraProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex items-center justify-center ${className}`}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [0.92, 1.08, 0.92], opacity: [0.22, 0.45, 0.22] }
        }
        transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
        className="h-full w-full rounded-full"
        style={{
          background: `radial-gradient(circle, ${colorHex}40 0%, ${colorHex}12 45%, transparent 72%)`,
        }}
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [0.88, 1.04, 0.88], opacity: [0.35, 0.65, 0.35] }
        }
        transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute inset-[18%] rounded-full border"
        style={{ borderColor: `${colorHex}45` }}
      />
    </div>
  );
}
