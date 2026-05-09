"use client";

import { useEffect, useId, useRef, useState } from "react";

type GhostMarkHeroProps = {
  className?: string;
};

export function GhostMarkHero({ className }: GhostMarkHeroProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gid = useId().replace(/:/g, "");
  const gradientId = `gc-ghost-hero-${gid}`;
  const [offset, setOffset] = useState({ lx: 0, ly: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const leftEye = { cx: 51, cy: 66 };
    const rightEye = { cx: 69, cy: 66 };
    const maxShift = 3.4;

    const toSvgPoint = (clientX: number, clientY: number) => {
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const ctm = svg.getScreenCTM();
      if (!ctm) return { x: 60, y: 66 };
      const p = pt.matrixTransform(ctm.inverse());
      return { x: p.x, y: p.y };
    };

    const shiftToward = (
      mx: number,
      my: number,
      ecx: number,
      ecy: number,
    ) => {
      const dx = mx - ecx;
      const dy = my - ecy;
      const len = Math.hypot(dx, dy);
      if (len < 1e-6) return { dx: 0, dy: 0 };
      const strength = Math.min(maxShift, len * 0.11);
      return { dx: (dx / len) * strength, dy: (dy / len) * strength };
    };

    const onMove = (e: MouseEvent) => {
      const { x: mx, y: my } = toSvgPoint(e.clientX, e.clientY);
      const l = shiftToward(mx, my, leftEye.cx, leftEye.cy);
      const r = shiftToward(mx, my, rightEye.cx, rightEye.cy);
      setOffset({ lx: l.dx, ly: l.dy, rx: r.dx, ry: r.dy });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 120 120"
      role="img"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5fe9b5" />
          <stop offset="100%" stopColor="#3ecf8e" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill={`url(#${gradientId})`} opacity="0.15" />
      <path
        fill={`url(#${gradientId})`}
        d="M60 24c-14 0-26 10-28 24-.6 4-.8 8-.6 12 0 8 2 15 6 21 2 3 5 6 9 8 4 2 9 3 14 3l20-2c5-1 9-3 12-6 6-6 9-14 9-23 0-18-14-32-32-32Zm-18 44c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7Zm36 0c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7Z"
      />
      <g transform={`translate(${offset.lx}, ${offset.ly})`}>
        <path
          fill="#042018"
          d="M46 66c0 3 2 5 5 5s5-2 5-5-2-5-5-5-5 2-5 5Z"
          opacity="0.85"
        />
      </g>
      <g transform={`translate(${offset.rx}, ${offset.ry})`}>
        <path
          fill="#042018"
          d="M64 66c0 3 2 5 5 5s5-2 5-5-2-5-5-5-5 2-5 5Z"
          opacity="0.85"
        />
      </g>
    </svg>
  );
}
