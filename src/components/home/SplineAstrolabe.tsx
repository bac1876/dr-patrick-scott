"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { OrbitRings } from "@/components/OrbitRings";

export const SPLINE_SCENE_URL =
  "https://prod.spline.design/IJGTmdM2cvPte5xd/scene.splinecode";

const SPLINE_VIEWER_SCRIPT_URL =
  "https://unpkg.com/@splinetool/viewer@1.9.96/build/spline-viewer.js";

// Module-level singleton so the @splinetool/viewer custom element script is loaded once
let splineViewerLoader: Promise<void> | null = null;

function ensureSplineViewerScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (window.customElements?.get("spline-viewer")) {
    return Promise.resolve();
  }

  if (splineViewerLoader) {
    return splineViewerLoader;
  }

  splineViewerLoader = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SPLINE_VIEWER_SCRIPT_URL}"]`
    );

    const waitForElement = () => {
      if (window.customElements?.whenDefined) {
        window.customElements
          .whenDefined("spline-viewer")
          .then(() => resolve())
          .catch(() => resolve());
      } else {
        resolve();
      }
    };

    if (existing) {
      if (window.customElements?.get("spline-viewer")) {
        resolve();
        return;
      }
      existing.addEventListener("load", waitForElement, { once: true });
      existing.addEventListener("error", () => reject(new Error("Spline viewer script failed")), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src = SPLINE_VIEWER_SCRIPT_URL;
    script.async = true;
    script.setAttribute("data-spline-viewer", "true");
    script.addEventListener("load", waitForElement, { once: true });
    script.addEventListener(
      "error",
      () => {
        splineViewerLoader = null;
        reject(new Error("Failed to load @splinetool/viewer"));
      },
      { once: true }
    );
    document.head.appendChild(script);
  });

  return splineViewerLoader;
}

// Type augmentation for the <spline-viewer> custom element in React 19
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        url?: string;
        "loading-anim-type"?: "spinner-small-dark" | "spinner-small-light" | "spinner-big-dark" | "spinner-big-light" | "none";
        "events-target"?: "global" | "local";
      };
    }
  }
}

export interface SplineAstrolabeProps {
  /** Additional sizing / positioning classes */
  className?: string;
  /** Optional custom Spline scene URL override */
  sceneUrl?: string;
  /** Keep mounted immediately for above-the-fold priority */
  priority?: boolean;
}

export function SplineAstrolabe({
  className = "",
  sceneUrl = SPLINE_SCENE_URL,
  priority = true,
}: SplineAstrolabeProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<HTMLElement | null>(null);

  const [isNearViewport, setIsNearViewport] = useState(priority);
  const [scriptReady, setScriptReady] = useState(false);
  const [sceneLoaded, setSceneLoaded] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  // Observe viewport proximity with generous 300px margin so WebGL only lives near the cinema
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsNearViewport(entry.isIntersecting);
        }
      },
      { rootMargin: "300px 0px 300px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Dynamically load @splinetool/viewer script once on client when needed
  useEffect(() => {
    if (prefersReducedMotion || !isNearViewport || loadFailed) return;

    let cancelled = false;
    ensureSplineViewerScript()
      .then(() => {
        if (!cancelled) {
          setScriptReady(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [prefersReducedMotion, isNearViewport, loadFailed]);

  // Listen for Spline scene ready + gently hide built-in watermark inside open shadow DOM
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !scriptReady || !isNearViewport || prefersReducedMotion) {
      return;
    }

    const hideWatermark = () => {
      const shadow = viewer.shadowRoot;
      if (!shadow) return;
      const logo = shadow.querySelector<HTMLElement>("#logo");
      if (logo) {
        logo.style.display = "none";
        logo.style.opacity = "0";
        logo.style.pointerEvents = "none";
      }
    };

    const handleReady = () => {
      hideWatermark();
      setSceneLoaded(true);
    };

    viewer.addEventListener("load-complete", handleReady);
    viewer.addEventListener("load", handleReady);

    // Inspect shadow DOM immediately and after initial upgrade
    hideWatermark();
    const watermarkInterval = window.setInterval(hideWatermark, 350);
    const stopIntervalTimer = window.setTimeout(() => {
      window.clearInterval(watermarkInterval);
    }, 4500);

    // Fallback reveal so the 3D scene always becomes visible even if load-complete fires early
    const fallbackRevealTimer = window.setTimeout(() => {
      hideWatermark();
      setSceneLoaded(true);
    }, 1800);

    return () => {
      viewer.removeEventListener("load-complete", handleReady);
      viewer.removeEventListener("load", handleReady);
      window.clearInterval(watermarkInterval);
      window.clearTimeout(stopIntervalTimer);
      window.clearTimeout(fallbackRevealTimer);
    };
  }, [scriptReady, isNearViewport, prefersReducedMotion]);

  const shouldRenderWebGL =
    !prefersReducedMotion && !loadFailed && isNearViewport && scriptReady;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative flex items-center justify-center overflow-hidden select-none pointer-events-none ${className}`}
    >
      {/* Luminous Amethyst & Hawaiian-Gold Placeholder Aura (primary view for reduced motion or while streaming) */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
          shouldRenderWebGL && sceneLoaded ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Radial amethyst & warm gold core glow */}
        <div
          className={`absolute h-[64%] w-[64%] rounded-full blur-3xl ${
            prefersReducedMotion ? "" : "animate-astrolabe-breathe"
          }`}
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(164, 96, 255, 0.42) 0%, rgba(255, 188, 125, 0.24) 38%, rgba(48, 26, 80, 0.14) 68%, transparent 100%)",
          }}
        />

        {/* Concentric orbital geometry echoing the Huna astrolabe */}
        <OrbitRings
          size={640}
          variant="gold"
          opacity={prefersReducedMotion ? 0.56 : 0.48}
          animate={!prefersReducedMotion}
          className="h-[88%] w-[88%] max-h-[680px] max-w-[680px]"
        />

        {/* Delicate inner amethyst faceted jewel silhouette for reduced-motion or initial streaming frame */}
        <div
          className="absolute h-20 w-20 rotate-45 rounded-lg border border-[#FFBC7D]/45 sm:h-24 sm:w-24"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(255, 188, 125, 0.32), rgba(124, 62, 196, 0.48) 58%, rgba(24, 5, 43, 0.2) 100%)",
            boxShadow:
              "0 0 42px rgba(155, 92, 246, 0.45), inset 0 0 22px rgba(255, 188, 125, 0.22)",
          }}
        />
      </div>

      {/* Live Published Spline 3D Centerpiece — seamlessly blended via parent mix-blend-screen + closest-side radial feather mask */}
      {shouldRenderWebGL && (
        <div
          className={`spline-astrolabe-mask relative h-full w-full transition-opacity duration-1000 ease-out ${
            sceneLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Slight scale framing ensures zero box corners or lower-right badge artifacts */}
          <div className="h-[112%] w-[112%] -translate-x-[5.5%] -translate-y-[5.5%]">
            <spline-viewer
              ref={viewerRef}
              url={sceneUrl}
              loading-anim-type="none"
              events-target="global"
              style={{
                width: "100%",
                height: "100%",
                display: "block",
                background: "transparent",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
