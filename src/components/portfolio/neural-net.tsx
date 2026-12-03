"use client";

import { useEffect, useRef, useState } from "react";
import { sections } from "./content";
import {
  framePad,
  onThemeChange,
  readPalette,
  rgba,
  rng,
  smoothScrollY,
  type Palette,
} from "./canvas-utils";

const cfg = {
  layers: [6, 9, 11, 11, 9, 6],
  p: 0.36,
  pulse: 8,
  yaws: [-0.85, -0.2, 0.45, 1.05, 1.7, 2.4],
  pitches: [0.22, 0.38, 0.12, 0.32, 0.18, 0.3],
  /** Which layer each section's neuron lives in: About→1, Projects→3, … */
  secLayers: [1, 3, 0, 4, 2, 5],
};

type Node = {
  x: number;
  y: number;
  z: number;
  l: number;
  flash: number;
  sec?: boolean;
  sx: number;
  sy: number;
  s: number;
  z2: number;
  a: number;
};
type Edge = { a: number; b: number };
type Pulse = { e: number; t: number; sp: number; chain: boolean; warm?: boolean };
type Target = { node: number; yaw: number; pitch: number; id: string };
type Cam = { yaw: number; pitch: number; cx: number; cy: number };

function rel(x: number, y: number, z: number, yaw: number, pitch: number, f: number) {
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw),
    cp = Math.cos(pitch),
    sp = Math.sin(pitch);
  const x1 = x * cy + z * sy,
    z1 = -x * sy + z * cy,
    y1 = y * cp - z1 * sp,
    z2 = y * sp + z1 * cp;
  const s = f / (6 + z2);
  return { x: x1 * s, y: y1 * s, s: 6 / (6 + z2), z: z2 };
}

function buildGraph() {
  const r = rng(18);
  const L = cfg.layers.length,
    gap = 1.05,
    R = 1.3;
  const nodes: Node[] = [];
  const byLayer: number[][] = [];
  cfg.layers.forEach((n, l) => {
    byLayer[l] = [];
    for (let i = 0; i < n; i++) {
      const rad = R * Math.sqrt((i + 0.5) / n),
        th = i * 2.39996 + l * 0.9 + r() * 0.3;
      byLayer[l].push(nodes.length);
      nodes.push({
        x: (l - (L - 1) / 2) * gap,
        y: rad * Math.cos(th),
        z: rad * Math.sin(th),
        l,
        flash: 0,
        sx: 0,
        sy: 0,
        s: 1,
        z2: 0,
        a: 0,
      });
    }
  });

  // Each section owns one neuron: the front-most node of its layer at that
  // section's camera angle.
  const used = new Set<number>();
  const targets: Target[] = sections.map(({ id }, i) => {
    const yaw = cfg.yaws[i],
      pitch = cfg.pitches[i];
    let best = -1,
      bz = Infinity;
    byLayer[cfg.secLayers[i]].forEach((ni) => {
      if (used.has(ni)) return;
      const n = nodes[ni];
      const q = rel(n.x, n.y, n.z, yaw, pitch, 1);
      if (q.z < bz) {
        bz = q.z;
        best = ni;
      }
    });
    used.add(best);
    nodes[best].sec = true;
    return { node: best, yaw, pitch, id };
  });

  const re = rng(48);
  const edges: Edge[] = [];
  const out: number[][] = nodes.map(() => []);
  const inn: number[][] = nodes.map(() => []);
  const add = (a: number, b: number) => {
    out[a].push(edges.length);
    inn[b].push(edges.length);
    edges.push({ a, b });
  };
  for (let l = 0; l < L - 1; l++) {
    const A = byLayer[l],
      B = byLayer[l + 1];
    A.forEach((a) => {
      let made = 0;
      B.forEach((b) => {
        if (re() < cfg.p) {
          add(a, b);
          made++;
        }
      });
      while (made < 2) {
        add(a, B[Math.floor(re() * B.length)]);
        made++;
      }
    });
  }
  return { nodes, byLayer, targets, edges, out, inn };
}

export function NeuralNet() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const root = canvas.closest(".pf") ?? document.documentElement;

    const g = buildGraph();
    let pulses: Pulse[] = [];
    let w = 1,
      h = 1;
    let zm: number | null = null;
    let cam: Cam | null = null;
    let focus = -1;
    let lastBurst = 0;
    let acc = 0;
    let shownFocusIdx = 0;
    let active: string | null = null;

    let C: Palette = readPalette(root);
    let glowOp: GlobalCompositeOperation = C.light ? "source-over" : "lighter";
    const stopTheme = onThemeChange(() => {
      C = readPalette(root);
      glowOp = C.light ? "source-over" : "lighter";
    });

    const resize = () => {
      // Capped at 2x: past that the extra pixels cost frames on phones and
      // nothing visible is gained.
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = canvas.clientWidth,
        ch = canvas.clientHeight;
      if (cw === w && ch === h && canvas.width === Math.round(cw * dpr)) return;
      w = cw;
      h = ch;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const burstTo = (target: number) => {
      g.inn[target].forEach((ei) =>
        pulses.push({ e: ei, t: 0, sp: 1.5, chain: false, warm: true }),
      );
      g.out[target].forEach((ei) =>
        pulses.push({ e: ei, t: -0.6, sp: 1.2, chain: true, warm: true }),
      );
    };

    const step = (dt: number, t: number, frame: number) => {
      const vh = window.innerHeight || h,
        sy = window.scrollY || 0;

      // Layout. With room beside the 760px text column the net sits in that
      // space, full strength; otherwise it moves behind the text, faint, and
      // drops the floating label. The size follows the room it has, so the
      // net never overflows a mid-size window or crowds a phone.
      const pad = framePad(w);
      const colRight = pad + Math.min(760, w - pad * 2);
      const free = w - pad - colRight;
      const side = free >= 380;
      const narrow = !side;
      // Phones: rather than shrinking the whole net to fit, it goes
      // immersive. The net is drawn larger than the screen, the focused
      // neuron glows in the top-right corner above the section heading, and
      // the rest fans out behind the page, fading towards the text.
      const compact = narrow && w < 700;

      // Where the scroll sits between section anchors: hold on a neuron, then
      // travel to the next. Every hand-off uses the same scroll distance,
      // centred on the boundary, so long and short sections travel at the
      // same speed.
      const probe = sy + vh * 0.45;
      const tops = sections.map(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + sy : Infinity;
      });
      let minH = Infinity;
      for (let j = 1; j < tops.length; j++) minH = Math.min(minH, tops[j] - tops[j - 1]);
      const D = Math.max(200, Math.min(vh * 0.8, minH * 0.7));
      let pos = 0;
      for (let j = 1; j < tops.length; j++) {
        const u = Math.max(0, Math.min(1, (probe - (tops[j] - D / 2)) / D));
        pos += u * u * (3 - 2 * u);
      }
      let i = Math.min(tops.length - 2, Math.floor(pos)),
        k = pos - i;
      if (pos >= tops.length - 1) {
        i = tops.length - 2;
        k = 1;
      }
      const TA = g.targets[i],
        TB = g.targets[Math.min(i + 1, g.targets.length - 1)];
      // Settled on a section = hold 1; mid-travel = 0. Zoom in while held.
      const hold = Math.pow(Math.abs(1 - 2 * k), 1.5);
      zm =
        zm == null
          ? 1
          : zm + (1 + (compact ? 0.22 : narrow ? 0.15 : 0.34) * hold - zm) * Math.min(1, dt * 4);
      const base = Math.min(w * 0.95, h * 1.7);
      const f = side
        ? base * 1.12 * Math.max(0.7, Math.min(1, free / 552)) * zm
        : compact
          ? Math.max(w * 1.9, Math.min(h, w * 2.6) * 0.95) * zm
          : base * 0.95 * zm;
      const cr = side ? colRight : 0;
      const Fx = side ? cr + free * 0.45 : w * (compact ? 0.74 : 0.62),
        Fy = side ? h * 0.5 : compact ? Math.min(h * 0.2, 170) : h * (w > h ? 0.42 : 0.3);
      const lerp = (a: number, b: number) => a + (b - a) * k;
      const nA = g.nodes[TA.node],
        nB = g.nodes[TB.node];
      const qA = rel(nA.x, nA.y, nA.z, TA.yaw, TA.pitch, f),
        qB = rel(nB.x, nB.y, nB.z, TB.yaw, TB.pitch, f);
      const tgt: Cam = {
        yaw: lerp(TA.yaw, TB.yaw),
        pitch: lerp(TA.pitch, TB.pitch),
        cx: lerp(Fx - qA.x, Fx - qB.x),
        cy: lerp(Fy - qA.y, Fy - qB.y),
      };
      if (!cam) cam = { ...tgt };
      const sm = Math.min(1, dt * 4);
      cam.yaw += (tgt.yaw - cam.yaw) * sm;
      cam.pitch += (tgt.pitch - cam.pitch) * sm;
      cam.cx += (tgt.cx - cam.cx) * sm;
      cam.cy += (tgt.cy - cam.cy) * sm;

      const fIdx = k < 0.5 ? i : Math.min(i + 1, g.targets.length - 1);
      const nextActive = sy > vh * 0.5 ? g.targets[fIdx].id : null;
      if (nextActive !== active) {
        active = nextActive;
        window.dispatchEvent(new CustomEvent("pf:active", { detail: active }));
      }

      // The net arrives after the hero.
      const ssy = smoothScrollY(frame),
        p = Math.max(0, Math.min(1, (ssy - vh * 0.35) / (vh * 0.8))),
        e = p * p * (3 - 2 * p);
      const op = e * (side ? 1 : compact ? 0.7 : 0.35);
      canvas.style.opacity = op.toFixed(3);
      if (op < 0.01) {
        if (labelRef.current) {
          labelRef.current.style.opacity = "0";
          labelRef.current.style.display = "none";
        }
        return;
      }

      if (fIdx !== shownFocusIdx) {
        shownFocusIdx = fIdx;
        setFocusIdx(fIdx);
      }
      const focusNode = g.targets[fIdx].node;
      if (focusNode !== focus) {
        focus = focusNode;
        burstTo(focus);
        lastBurst = t;
      }
      if (t - lastBurst > 2.4) {
        burstTo(focus);
        lastBurst = t;
      }
      const labelOp = narrow ? 0 : e * hold;
      // Idle drift: the whole net sways and bobs, each neuron on its own phase.
      const wy = Math.sin(t * 0.31) * 0.07,
        wp = Math.sin(t * 0.23) * 0.045;
      const bx = Math.sin(t * 0.45) * 6,
        by = Math.sin(t * 0.7) * 9;

      const fade = (x: number, y: number) => {
        if (compact) {
          // Strongest around the focused neuron at the top, thinning out
          // over the text below it.
          const v = Math.max(0, Math.min(1, (y - h * 0.24) / (h * 0.36)));
          return 1 - 0.88 * v * v * (3 - 2 * v);
        }
        if (narrow) return 1;
        const u = Math.max(0, Math.min(1, (x - (cr - 160)) / 280));
        return 0.22 + 0.78 * u * u * (3 - 2 * u);
      };
      g.nodes.forEach((n, j) => {
        const ph = j * 1.73,
          fl = n.sec ? 0.6 : 1;
        const q = rel(
          n.x + Math.cos(t * 0.7 + ph) * 0.025 * fl,
          n.y + Math.sin(t * 0.9 + ph) * 0.045 * fl,
          n.z,
          cam!.yaw + wy,
          cam!.pitch + wp,
          f,
        );
        n.sx = cam!.cx + bx + q.x;
        n.sy = cam!.cy + by + q.y;
        n.s = q.s;
        n.z2 = q.z;
        n.a = Math.max(0.18, Math.min(1, 0.62 - q.z * 0.28)) * fade(n.sx, n.sy);
        n.flash = Math.max(0, n.flash - dt * 1.6);
      });

      const lab = labelRef.current,
        fn = g.nodes[focus];
      if (lab) {
        const ls = 0.78 + 0.32 * hold,
          off = 13 * (1 + 0.5 * hold) * fn.s + 22;
        // Keep the label on screen: flip it to the node's left when the right
        // edge would cut it off.
        const lw = lab.offsetWidth * ls;
        const right = fn.sx + off + lw <= w - pad;
        lab.style.display = labelOp > 0.01 ? "" : "none";
        lab.style.left = (right ? fn.sx + off : fn.sx - off - lw) + "px";
        lab.style.top = fn.sy + "px";
        lab.style.opacity = labelOp.toFixed(3);
        lab.style.transform = "translateY(-50%) scale(" + ls.toFixed(3) + ")";
      }

      acc += dt * cfg.pulse * (side ? 1 : 0.6);
      while (acc > 1) {
        acc -= 1;
        const src = g.byLayer[0][Math.floor(Math.random() * g.byLayer[0].length)],
          outs = g.out[src];
        if (outs.length)
          pulses.push({
            e: outs[Math.floor(Math.random() * outs.length)],
            t: 0,
            sp: 0.6 + Math.random() * 0.4,
            chain: true,
          });
      }

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      g.edges.forEach((ed) => {
        const a = g.nodes[ed.a],
          b = g.nodes[ed.b],
          al = (a.a + b.a) / 2,
          hot = ed.b === focus || ed.a === focus;
        ctx.strokeStyle = hot
          ? rgba(C.warm, 0.42 * al + 0.1)
          : rgba(C.accent, 0.04 + 0.15 * al);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      });

      ctx.globalCompositeOperation = glowOp;
      pulses = pulses.filter((pl) => {
        pl.t += dt * pl.sp;
        const ed = g.edges[pl.e];
        if (!ed) return false;
        if (pl.t < 0) return true;
        if (pl.t >= 1) {
          g.nodes[ed.b].flash = 1;
          const outs = g.out[ed.b];
          if (pl.chain && outs.length && Math.random() < 0.75) {
            pl.e = outs[Math.floor(Math.random() * outs.length)];
            pl.t = 0;
            pl.warm = pl.warm && Math.random() < 0.5;
            return true;
          }
          return false;
        }
        const a = g.nodes[ed.a],
          b = g.nodes[ed.b],
          x = a.sx + (b.sx - a.sx) * pl.t,
          y = a.sy + (b.sy - a.sy) * pl.t;
        const al = a.a + (b.a - a.a) * pl.t,
          rad = 12 * (a.s + (b.s - a.s) * pl.t);
        const gr = ctx.createRadialGradient(x, y, 0, x, y, rad);
        gr.addColorStop(0, rgba(pl.warm ? C.warm : C.a300, 0.9 * al));
        gr.addColorStop(1, rgba(pl.warm ? C.coral : C.accent, 0));
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
        const q = Math.max(0, pl.t - 0.16);
        ctx.strokeStyle = rgba(pl.warm ? C.warm : C.a400, 0.5 * al);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(a.sx + (b.sx - a.sx) * q, a.sy + (b.sy - a.sy) * q);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.lineWidth = 1;
        return true;
      });
      ctx.globalCompositeOperation = "source-over";

      g.nodes
        .map((_, j) => j)
        .sort((x, y) => g.nodes[y].z2 - g.nodes[x].z2)
        .forEach((j) => {
          const n = g.nodes[j],
            isF = j === focus;
          const act = Math.max(n.flash * 0.9, isF ? 1 : 0),
            rad = (isF ? 13 * (1 + 0.5 * hold) : n.sec ? 9.5 : 7.5) * n.s;
          if (act > 0.05) {
            ctx.globalCompositeOperation = glowOp;
            const gr = ctx.createRadialGradient(n.sx, n.sy, 0, n.sx, n.sy, rad * 4.5);
            gr.addColorStop(0, rgba(isF ? C.warm : C.accent, 0.55 * act * n.a));
            gr.addColorStop(1, rgba(isF ? C.coral : C.accent, 0));
            ctx.fillStyle = gr;
            ctx.beginPath();
            ctx.arc(n.sx, n.sy, rad * 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalCompositeOperation = "source-over";
          }
          ctx.fillStyle =
            act > 0.05 ? rgba(isF ? C.warm : C.a300, 0.2 + 0.8 * act * n.a) : C.bg;
          ctx.strokeStyle = rgba(C.accent, 0.3 + 0.7 * n.a);
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(n.sx, n.sy, rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          if (isF && labelOp > 0.02) {
            ctx.strokeStyle = rgba(C.warm, 0.55 * labelOp);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(n.sx, n.sy, rad + 8 + Math.sin(t * 2.2) * 3, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = rgba(
              C.accent,
              0.22 * labelOp * (0.5 + 0.5 * Math.sin(t * 2.2 + 1.5)),
            );
            ctx.beginPath();
            ctx.arc(n.sx, n.sy, rad + 20 + Math.sin(t * 2.2 + 1.5) * 5, 0, Math.PI * 2);
            ctx.stroke();
          }
        });
    };

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.max(0, Math.min(50, now - last)) / 1000;
      last = now;
      step(dt, now / 1000, now);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      stopTheme();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="pf-net" aria-hidden="true" />
      <div ref={labelRef} className="pf-focus" aria-hidden="true">
        <span className="pf-focus-num">0{focusIdx + 1}</span>
        <span className="pf-focus-label">{sections[focusIdx].label}</span>
      </div>
    </>
  );
}
