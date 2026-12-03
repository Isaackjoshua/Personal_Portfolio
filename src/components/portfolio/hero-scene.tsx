"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { framePad, onThemeChange, readPalette, rgba, smoothScrollY } from "./canvas-utils";

type Pt = { x: number; y: number; px: number; py: number; w: number };

const N = 16;

/** Light-blue woven strap texture: an 8×8 tile, repeated. */
function makeCloth(ctx: CanvasRenderingContext2D) {
  const c = document.createElement("canvas");
  c.width = c.height = 8;
  const x = c.getContext("2d")!;
  x.fillStyle = "#8fb8dc";
  x.fillRect(0, 0, 8, 8);
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 8; j++) {
      const warp = (i + j) % 4 < 2;
      x.fillStyle = warp ? "rgba(255,255,255,0.13)" : "rgba(30,60,100,0.14)";
      x.fillRect(i, j, 1, 1);
      if (Math.random() < 0.18) {
        x.fillStyle = Math.random() < 0.5 ? "rgba(255,255,255,0.08)" : "rgba(20,40,70,0.1)";
        x.fillRect(i, j, 1, 1);
      }
    }
  return ctx.createPattern(c, "repeat");
}

export function HeroScene() {
  const bgRef = useRef<HTMLDivElement>(null);
  const edgeRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const lanyardRef = useRef<HTMLCanvasElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const backGlareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bg = bgRef.current,
      layer = layerRef.current,
      cv = lanyardRef.current,
      el = badgeRef.current;
    const ctx = cv?.getContext("2d");
    if (!bg || !layer || !cv || !el || !ctx) return;
    const sec = bg.parentElement!;
    const root = el.closest(".pf") ?? document.documentElement;
    let C = readPalette(root);
    let cloth: CanvasPattern | null = null;
    const stopTheme = onThemeChange(() => {
      C = readPalette(root);
      cloth = null;
    });

    /* ---- hero backdrop: follows the cursor, then wipes away on scroll ---- */

    const hm = { x: 0.7, y: 0.4, tx: 0.7, ty: 0.4, e: 0, te: 0 };
    const hmMove = (ev: PointerEvent) => {
      const r = sec.getBoundingClientRect();
      if (ev.clientY > r.bottom) {
        hm.te = 0;
        return;
      }
      hm.tx = (ev.clientX - r.left) / r.width;
      hm.ty = (ev.clientY - r.top) / r.height;
      hm.te = 1;
    };
    const hmLeave = () => {
      hm.te = 0;
    };
    window.addEventListener("pointermove", hmMove);
    document.addEventListener("pointerleave", hmLeave);

    const revealHero = (frame: number) => {
      const vh = window.innerHeight || 800;
      const sy = smoothScrollY(frame);
      const p = Math.max(0, Math.min(1, (sy - vh * 0.05) / (vh * 1.15)));
      const e = p * p * p * (p * (p * 6 - 15) + 10);
      // A feathered wipe rises up the viewport: hero gradient above it, page + network below.
      const edge = 160 - 220 * e,
        feather = 70;
      if (e >= 1) {
        if (bg.style.visibility !== "hidden") {
          bg.style.visibility = "hidden";
          if (edgeRef.current) edgeRef.current.style.opacity = "0";
        }
        return;
      }
      if (bg.style.visibility === "hidden") bg.style.visibility = "visible";
      const t = performance.now() / 1000;
      hm.x += (hm.tx - hm.x) * 0.08;
      hm.y += (hm.ty - hm.y) * 0.08;
      hm.e += (hm.te - hm.e) * 0.06;
      const dx = (hm.x - 0.5) * hm.e,
        dy = (hm.y - 0.5) * hm.e;
      // Blobs drift on their own and lean toward / away from the cursor at different depths.
      const blob = (bx: number, by: number, k: number, sp: number, ph: number) => [
        bx + Math.sin(t * sp + ph) * 7 + dx * k,
        by + Math.cos(t * sp * 0.8 + ph) * 6 + dy * k,
      ];
      const [ax, ay] = blob(78, 20, 26, 0.22, 0),
        [bx, by] = blob(10, 82, -18, 0.18, 2),
        [cx, cy] = blob(42, 48, 34, 0.15, 4),
        [qx, qy] = blob(95, 90, -12, 0.2, 1);
      const P = (x: number, y: number) => `${x.toFixed(1)}% ${y.toFixed(1)}%`;
      bg.style.background = [
        `radial-gradient(ellipse 48% 58% at ${P(ax, ay)}, color-mix(in srgb, var(--color-accent-600) 62%, transparent), transparent 70%)`,
        `radial-gradient(ellipse 52% 50% at ${P(bx, by)}, var(--h-coral), transparent 70%)`,
        `radial-gradient(ellipse 34% 38% at ${P(cx, cy)}, color-mix(in srgb, var(--color-accent-800) 80%, transparent), transparent 72%)`,
        `radial-gradient(ellipse 30% 34% at ${P(qx, qy)}, var(--h-amber), transparent 72%)`,
        `conic-gradient(from ${(200 + t * 6 + dx * 40).toFixed(1)}deg at 60% 40%, var(--color-neutral-800), var(--color-accent-900), var(--color-neutral-900), var(--h-warmbase), var(--color-neutral-800))`,
      ].join(", ");
      const stops: string[] = [];
      for (let k = 0; k <= 8; k++) {
        const u = k / 8,
          a = 1 - u * u * (3 - 2 * u);
        stops.push(`rgba(0,0,0,${a.toFixed(3)}) ${(edge - feather + feather * u).toFixed(1)}%`);
      }
      const m = `linear-gradient(to bottom, ${stops.join(", ")})`;
      bg.style.maskImage = m;
      bg.style.webkitMaskImage = m;
      const ed = edgeRef.current;
      if (ed) {
        const band = Math.pow(Math.sin(Math.min(1, e * 1.1) * Math.PI), 2) * 0.8;
        ed.style.transform = `translateY(${(((edge - feather * 0.5) / 100) * vh - vh * 0.23).toFixed(1)}px)`;
        ed.style.opacity = band.toFixed(3);
        ed.style.background = `radial-gradient(ellipse 70% 38% at ${(30 + hm.x * 40).toFixed(1)}% 50%, color-mix(in srgb, var(--color-accent-400) 42%, transparent), transparent 70%), radial-gradient(ellipse 120% 10% at 50% 50%, var(--h-edge), transparent 70%)`;
      }
      const px = (hm.x * 100).toFixed(2) + "%",
        py = (hm.y * 100).toFixed(2) + "%",
        vis = hm.e * (1 - e);
      const sp = spotRef.current,
        gr = gridRef.current;
      if (sp) {
        sp.style.background = `radial-gradient(circle 440px at ${px} ${py}, color-mix(in srgb, var(--color-accent-400) 34%, transparent), transparent 70%), radial-gradient(circle 120px at ${px} ${py}, var(--h-spotcore), transparent 70%)`;
        sp.style.opacity = vis.toFixed(3);
      }
      if (gr) {
        const gm = `radial-gradient(circle 280px at ${px} ${py}, #000, transparent 75%)`;
        gr.style.maskImage = gm;
        gr.style.webkitMaskImage = gm;
        gr.style.opacity = (0.15 + 0.75 * vis).toFixed(3);
        gr.style.backgroundPosition = `${(-dx * 14).toFixed(1)}px ${(-dy * 14).toFixed(1)}px`;
      }
    };

    /* ---- badge: a Verlet strap with a rigid card on the end ---- */

    const b = {
      pts: [] as Pt[],
      B: { x: 0, y: 0, px: 0, py: 0, w: 0.25 } as Pt,
      drag: null as null | {
        moved: number;
        ox: number;
        oy: number;
        tx: number;
        ty: number;
        lx: number;
        ly: number;
        id: number;
        cap: boolean;
      },
      suppress: false,
      ry: 0,
      ryV: 0,
      rx: 0,
      rxV: 0,
      tiltX: 0,
      tiltY: 0,
      flip: 0,
      glare: [50, 25],
      vx: 0,
      vy: 0,
      w: 0,
      h: 0,
      scale: 1,
      ax: 0,
      ropeLen: 0,
      seg: 0,
      d: 0,
      showFront: undefined as boolean | undefined,
    };
    const layout = () => {
      const dpr = window.devicePixelRatio || 1,
        w = layer.clientWidth,
        h = layer.clientHeight;
      b.w = w;
      b.h = h;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const narrow = w < 1000;
      b.scale = narrow ? 0.6 : Math.max(0.6, Math.min(1, (window.innerHeight - 200) / 410));
      const pad = framePad(w),
        fw = w - 2 * pad;
      b.ax = narrow ? w * 0.5 : pad + Math.max(fw * 0.76, 780);
      b.ropeLen = narrow ? 110 : Math.max(130, Math.min(300, window.innerHeight * 0.24));
      b.seg = b.ropeLen / N;
      b.d = 227 * b.scale;
      sec.style.paddingTop = narrow ? Math.round(b.ropeLen + 8 + 410 * b.scale + 32) + "px" : "";
    };
    layout();
    const a0 = 0.7;
    for (let i = 0; i <= N; i++) {
      const x = b.ax + Math.sin(a0) * b.seg * i,
        y = -14 + Math.cos(a0) * b.seg * i;
      b.pts.push({ x, y, px: x, py: y, w: i === 0 ? 0 : i === N ? 0.4 : 1 });
    }
    {
      const P = b.pts[N];
      b.B = { x: P.x + Math.sin(a0) * b.d, y: P.y + Math.cos(a0) * b.d, px: 0, py: 0, w: 0.25 };
      b.B.px = b.B.x;
      b.B.py = b.B.y;
    }
    const ro = new ResizeObserver(layout);
    ro.observe(layer);

    const loc = (e: PointerEvent) => {
      const r = layer.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const down = (e: PointerEvent) => {
      const [x, y] = loc(e);
      b.drag = {
        moved: 0,
        ox: b.B.x - x,
        oy: b.B.y - y,
        tx: b.B.x,
        ty: b.B.y,
        lx: e.clientX,
        ly: e.clientY,
        id: e.pointerId,
        cap: false,
      };
      el.style.cursor = "grabbing";
      b.tiltX = b.tiltY = 0;
    };
    // A real drag swallows the click that follows it, so links on the back don't fire.
    const swallow = (e: MouseEvent) => {
      if (b.suppress) {
        e.stopPropagation();
        e.preventDefault();
        b.suppress = false;
      }
    };
    const move = (e: PointerEvent) => {
      if (b.drag) {
        const [x, y] = loc(e);
        b.drag.moved += Math.abs(e.clientX - b.drag.lx) + Math.abs(e.clientY - b.drag.ly);
        if (!b.drag.cap && b.drag.moved > 6) {
          b.drag.cap = true;
          b.suppress = true;
          try {
            el.setPointerCapture(b.drag.id);
          } catch {}
        }
        b.drag.lx = e.clientX;
        b.drag.ly = e.clientY;
        b.drag.tx = x + b.drag.ox;
        b.drag.ty = y + b.drag.oy;
        return;
      }
      const r = el.getBoundingClientRect(),
        nx = (e.clientX - r.left) / r.width - 0.5,
        ny = (e.clientY - r.top) / r.height - 0.5;
      b.tiltY = nx * 26;
      b.tiltX = -ny * 18;
      b.glare = [50 + nx * 100, 50 + ny * 100];
    };
    const up = (e: PointerEvent) => {
      if (!b.drag) return;
      const click = b.drag.moved < 6;
      b.drag = null;
      el.style.cursor = "grab";
      const target = e.target as Element | null;
      if (click && !target?.closest?.("a")) b.flip ^= 1;
    };
    const leave = () => {
      if (!b.drag) b.tiltX = b.tiltY = 0;
    };
    const winUp = () => {
      if (b.drag && !b.drag.cap) {
        b.drag = null;
        el.style.cursor = "grab";
      }
    };
    const key = (e: KeyboardEvent) => {
      if (e.target === el && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        b.flip ^= 1;
      }
    };
    window.addEventListener("pointerup", winUp);
    el.addEventListener("click", swallow, true);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("keydown", key);

    const stepBadge = (dt: number) => {
      if (!(dt > 0) || window.scrollY > b.h + 200) return;
      const { pts, B } = b,
        P = pts[N],
        G = 2200,
        sub = 3,
        h = dt / sub,
        damp = 0.993;
      pts[0].x = pts[0].px = b.ax;
      pts[0].y = pts[0].py = -14;
      const stick = (a: Pt, c: Pt, L: number, rigid: boolean) => {
        const dx = c.x - a.x,
          dy = c.y - a.y,
          dist = Math.hypot(dx, dy) || 1e-6;
        if (!rigid && dist <= L) return;
        const wa = a.w,
          wc = c === B && b.drag ? 0 : c.w,
          ws = wa + wc;
        if (!ws) return;
        const k = (dist - L) / dist;
        a.x += (dx * k * wa) / ws;
        a.y += (dy * k * wa) / ws;
        c.x -= (dx * k * wc) / ws;
        c.y -= (dy * k * wc) / ws;
      };
      for (let s = 0; s < sub; s++) {
        for (let i = 1; i <= N; i++) {
          const p = pts[i],
            vx = (p.x - p.px) * damp,
            vy = (p.y - p.py) * damp;
          p.px = p.x;
          p.py = p.y;
          p.x += vx;
          p.y += vy + G * h * h;
        }
        if (b.drag) {
          B.px = B.x;
          B.py = B.y;
          B.x += (b.drag.tx - B.x) * 0.6;
          B.y += (b.drag.ty - B.y) * 0.6;
        } else {
          const tt = performance.now() / 1000 + s * h,
            om = Math.sqrt(G / (b.ropeLen + b.d));
          const breeze = (Math.sin(tt * om) * 70 + Math.sin(tt * om * 0.37 + 1.3) * 30) * b.scale;
          const vx = (B.x - B.px) * damp,
            vy = (B.y - B.py) * damp;
          B.px = B.x;
          B.py = B.y;
          B.x += vx + breeze * h * h;
          B.y += vy + G * h * h;
        }
        for (let it = 0; it < 10; it++) {
          for (let i = 0; i < N; i++) stick(pts[i], pts[i + 1], b.seg, false);
          stick(P, B, b.d, true);
        }
        B.y = Math.min(B.y, b.h + 300);
      }
      const vx = (B.x - B.px) / h,
        vy = (B.y - B.py) / h;
      b.vx += (vx - b.vx) * 0.2;
      b.vy += (vy - b.vy) * 0.2;
      const ang = -Math.atan2(B.x - P.x, B.y - P.y);
      const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
      const now = performance.now() / 1000,
        idle = b.drag ? 0 : 1;
      const ryT =
          b.flip * 180 + clamp(b.vx * 0.04, 40) + b.tiltY + idle * Math.sin(now * 0.8) * 9,
        rxT = clamp(-b.vy * 0.015, 14) + b.tiltX;
      b.ryV += ((ryT - b.ry) * 90 - b.ryV * 11) * dt;
      b.ry += b.ryV * dt;
      b.rxV += ((rxT - b.rx) * 90 - b.rxV * 12) * dt;
      b.rx += b.rxV * dt;
      el.style.transform = `translate3d(${P.x - 140}px, ${P.y + 22}px, 0) rotate(${ang}rad) rotateY(${b.ry}deg) rotateX(${b.rx}deg) scale(${b.scale})`;
      const showFront = Math.cos((b.ry * Math.PI) / 180) >= 0;
      if (showFront !== b.showFront) {
        b.showFront = showFront;
        if (frontRef.current) frontRef.current.style.visibility = showFront ? "visible" : "hidden";
        if (backRef.current) backRef.current.style.visibility = showFront ? "hidden" : "visible";
        frontRef.current?.toggleAttribute("inert", !showFront);
        backRef.current?.toggleAttribute("inert", showFront);
      }
      const ryr = (b.ry * Math.PI) / 180,
        shade = Math.min(0.5, Math.abs(Math.sin(ryr)) * 0.55 + Math.max(0, -b.rx) * 0.004);
      const gx = b.tiltY ? b.glare[0] : 50 - Math.sin(ryr) * 90,
        gy = b.tiltX ? b.glare[1] : 18 + b.rx;
      const sheen = 30 + Math.sin(ryr) * 60 + ang * 40;
      const light = (side: number) =>
        `radial-gradient(circle at ${side * (gx - 50) + 50}% ${gy}%, rgba(233,250,238,0.22), transparent 55%), linear-gradient(115deg, transparent ${sheen - 14}%, rgba(233,250,238,0.2) ${sheen}%, transparent ${sheen + 12}%), linear-gradient(rgba(0,0,0,${shade.toFixed(3)}), rgba(0,0,0,${shade.toFixed(3)}))`;
      if (glareRef.current) glareRef.current.style.background = light(1);
      if (backGlareRef.current) backGlareRef.current.style.background = light(-1);
      const dr = dropRef.current;
      if (dr)
        dr.style.transform = `translate3d(${P.x - 140 + 22 * b.scale}px, ${P.y + 22 + 34 * b.scale}px, 0) rotate(${ang}rad) scaleX(${Math.max(0.08, Math.abs(Math.cos(ryr))).toFixed(3)}) scale(${b.scale * 0.96})`;

      // strap
      ctx.clearRect(0, 0, b.w, b.h);
      const path = () => {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < N; i++) {
          const mx = (pts[i].x + pts[i + 1].x) / 2,
            my = (pts[i].y + pts[i + 1].y) / 2;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
        }
        ctx.lineTo(P.x, P.y);
      };
      const rw = 22 * b.scale;
      ctx.lineJoin = "round";
      ctx.lineCap = "butt";
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetX = 10 * b.scale;
      ctx.shadowOffsetY = 14 * b.scale;
      if (!cloth) cloth = makeCloth(ctx);
      path();
      ctx.strokeStyle = "#8fb8dc";
      ctx.lineWidth = rw;
      ctx.stroke();
      ctx.restore();
      path();
      ctx.strokeStyle = cloth ?? "#8fb8dc";
      ctx.lineWidth = rw;
      ctx.stroke();
      path();
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = rw * 0.35;
      ctx.stroke();
      // stitched edges
      [-1, 1].forEach((side) => {
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const a = pts[Math.max(0, i - 1)],
            c = pts[Math.min(N, i + 1)],
            tx = c.x - a.x,
            ty = c.y - a.y,
            l = Math.hypot(tx, ty) || 1;
          const x = pts[i].x - (ty / l) * side * rw * 0.36,
            y = pts[i].y + (tx / l) * side * rw * 0.36;
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = "rgba(40,70,110,0.55)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      });
      // text along the strap
      const lens = [0];
      for (let i = 1; i <= N; i++)
        lens.push(lens[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      const total = lens[N],
        txt = "ISAACK JOSHUA LUKUMAY  ·  ML ENGINEER  ·  ";
      ctx.font = `600 ${Math.round(8.5 * b.scale + 0.5)}px ${C.font}`;
      ctx.fillStyle = "#23405f";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      let s = 14,
        j = 0,
        seg = 1;
      while (s < total - 10) {
        const ch = txt[j % txt.length];
        j++;
        while (seg < N && lens[seg] < s) seg++;
        const a = pts[seg - 1],
          c = pts[seg],
          f = (s - lens[seg - 1]) / (lens[seg] - lens[seg - 1] || 1);
        ctx.save();
        ctx.translate(a.x + (c.x - a.x) * f, a.y + (c.y - a.y) * f);
        ctx.rotate(Math.atan2(c.y - a.y, c.x - a.x));
        ctx.fillText(ch, 0, 0);
        ctx.restore();
        s += ctx.measureText(ch).width + 2.2;
      }
      // metal end cap
      const e1 = pts[N - 1],
        ta = Math.atan2(P.y - e1.y, P.x - e1.x);
      ctx.save();
      ctx.translate(P.x, P.y);
      ctx.rotate(ta - Math.PI / 2);
      const mg = ctx.createLinearGradient(-rw / 2, 0, rw / 2, 0);
      mg.addColorStop(0, "#9a7a3e");
      mg.addColorStop(0.45, "#f1dca0");
      mg.addColorStop(1, "#b8924c");
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.roundRect(-rw / 2 - 1.5, -12, rw + 3, 12, 2);
      ctx.fill();
      ctx.fillStyle = rgba(C.bg, 0.5);
      ctx.fillRect(-rw / 2 - 1.5, -4, rw + 3, 1);
      ctx.restore();
    };

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.max(0, Math.min(50, now - last)) / 1000;
      last = now;
      stepBadge(dt);
      revealHero(now);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      stopTheme();
      window.removeEventListener("pointermove", hmMove);
      document.removeEventListener("pointerleave", hmLeave);
      window.removeEventListener("pointerup", winUp);
      el.removeEventListener("click", swallow, true);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("keydown", key);
      sec.style.paddingTop = "";
    };
  }, []);

  return (
    <>
      <div ref={edgeRef} className="pf-hero-edge" data-blend="1" aria-hidden="true" />
      <div ref={bgRef} className="pf-hero-bg" aria-hidden="true" />
      <div ref={gridRef} className="pf-hero-grid" aria-hidden="true" />
      <div ref={spotRef} className="pf-hero-spot" data-blend="1" aria-hidden="true" />
      <div ref={layerRef} className="pf-badge-layer">
        <div ref={dropRef} className="pf-badge-drop" aria-hidden="true" />
        <canvas ref={lanyardRef} className="pf-lanyard" aria-hidden="true" />
        <div
          ref={badgeRef}
          className="pf-badge"
          data-badge="1"
          role="button"
          tabIndex={0}
          aria-label="ID badge — press to flip for contact details"
        >
          <div className="pf-badge-ring" />
          <div className="pf-badge-clip" />
          {[1, 2, 3, 4].map((z) => (
            <div key={z} className="pf-badge-edge" style={{ transform: `translateZ(-${z}px)` }} />
          ))}

          <div ref={frontRef} className="pf-badge-face">
            <div className="pf-badge-slot" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="card-kicker" style={{ color: "oklch(0.92 0.08 150)" }}>
                ML engineer
              </span>
              <span style={{ fontSize: 10, letterSpacing: "0.1em", color: "oklch(0.88 0.04 150)" }}>
                ID · 2026
              </span>
            </div>
            <div className="pf-badge-photo">
              <Image
                src="/isaack.jpg"
                alt="Isaack Joshua Lukumay"
                fill
                sizes="236px"
                priority
                draggable={false}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 23, fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                {siteConfig.name}
              </span>
              <span style={{ fontSize: 13, color: "oklch(0.92 0.08 150)" }}>Ships systems, not demos</span>
            </div>
            <div className="pf-badge-foot">
              <span>Dar es Salaam · UTC+3</span>
              <span style={{ display: "flex", alignItems: "center", gap: 6, color: "oklch(0.94 0.07 150)" }}>
                <span
                  className="pf-dot"
                  style={{ background: "var(--warm)", boxShadow: "0 0 6px var(--warm)" }}
                />
                Remote or relocating
              </span>
            </div>
            <div ref={glareRef} className="pf-badge-glare" />
          </div>

          <div ref={backRef} className="pf-badge-face pf-badge-back" inert>
            <div className="pf-badge-slot" />
            <span
              style={{
                fontSize: 26,
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "0.02em",
                color: "var(--color-text)",
                textWrap: "balance",
              }}
            >
              IF FOUND, PING ME UP
            </span>
            <div className="pf-badge-contacts">
              <a href={siteConfig.socials.email}>
                <span>Email</span>
                {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.phoneHref}`}>
                <span>Phone</span>
                {siteConfig.phone}
              </a>
              <a href={siteConfig.socials.github}>
                <span>GitHub</span>
                github.com/Isaackjoshua
              </a>
              <a href={siteConfig.socials.linkedin}>
                <span>LinkedIn</span>
                linkedin.com/in/isaack-joshua
              </a>
            </div>
            <div className="pf-badge-foot">
              <span>isaackjoshua.com</span>
              <span>Dar es Salaam · UTC+3</span>
            </div>
            <div ref={backGlareRef} className="pf-badge-glare" />
          </div>
        </div>
      </div>
    </>
  );
}
