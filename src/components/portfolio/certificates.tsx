"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { certificates } from "./content";

const EASE_OUT = "cubic-bezier(.2,.8,.2,1)";

/** Locks or releases page scroll while the pop-up is open. */
function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/** The transform that lays the full-size panel exactly over `card`. */
function fromCard(panel: HTMLElement, card: HTMLElement) {
  const f = panel.getBoundingClientRect(),
    r = card.getBoundingClientRect();
  return `translate(${r.left - f.left}px, ${r.top - f.top}px) scale(${r.width / f.width}, ${r.height / f.height})`;
}

/**
 * Certificate cards that drift in and out as they cross the viewport, and a
 * pop-up that grows out of the clicked card (FLIP) and recedes back into it.
 */
export function Certificates() {
  const gridRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const cardRef = useRef<HTMLElement | null>(null);
  const state = useRef({ open: false, animating: false });
  /** `seq` changes on every open, so re-opening the same card re-runs the animation. */
  const [view, setView] = useState<{ index: number; seq: number } | null>(null);
  const index = view?.index ?? null;
  const [host, setHost] = useState<Element | null>(null);

  useEffect(() => {
    setHost(gridRef.current?.closest(".pf") ?? document.body);
  }, []);

  // Scroll in / out, replayed every time a card crosses the viewport.
  useEffect(() => {
    const cards = Array.from(
      gridRef.current?.querySelectorAll<HTMLElement>("[data-cert]") ?? [],
    );
    if (!cards.length) return;
    const setOut = (el: HTMLElement, above: boolean) => {
      el.style.opacity = "0";
      el.style.translate = above ? "0 -32px" : "0 40px";
      el.style.scale = "0.92";
      el.style.rotate = above ? "-1.5deg" : "1.5deg";
      el.style.filter = "blur(6px)";
    };
    const setIn = (el: HTMLElement) => {
      el.style.opacity = "1";
      el.style.translate = "0 0";
      el.style.scale = "1";
      el.style.rotate = "0deg";
      el.style.filter = "none";
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cards.forEach((el, i) => {
      const d = (i % 4) * 0.09;
      el.style.transition = `border-color 0.3s, box-shadow 0.3s, transform 0.3s, opacity 0.6s ease ${d}s, translate 0.85s ${EASE_OUT} ${d}s, scale 0.85s ${EASE_OUT} ${d}s, rotate 0.85s ${EASE_OUT} ${d}s, filter 0.6s ease ${d}s`;
      setOut(el, false);
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          const el = en.target as HTMLElement;
          if (en.isIntersecting) setIn(el);
          else setOut(el, en.boundingClientRect.top < 0);
        }),
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    cards.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const open = (i: number, card: HTMLElement) => {
    if (state.current.open || state.current.animating) return;
    cardRef.current = card;
    state.current.open = true;
    setView((v) => ({ index: i, seq: (v?.seq ?? 0) + 1 }));
  };

  // Runs once the panel has the chosen certificate in it.
  useEffect(() => {
    if (!view || !state.current.open) return;
    const m = modalRef.current,
      p = panelRef.current,
      card = cardRef.current,
      img = imgRef.current;
    if (!m || !p || !card) return;
    if (img) {
      img.style.opacity = "0";
      const show = () => {
        img.style.opacity = "1";
      };
      img.onload = show;
      if (img.complete && img.naturalWidth) show();
    }
    m.style.display = "flex";
    lockScroll(true);
    p.style.transition = "none";
    p.style.opacity = "0.4";
    p.style.transform = fromCard(p, card);
    card.style.visibility = "hidden";
    void p.offsetWidth;
    p.style.transition = `transform 0.6s ${EASE_OUT}, opacity 0.35s ease`;
    p.style.transform = "none";
    p.style.opacity = "1";
    m.style.background = "rgba(8,9,18,0.55)";
    m.style.backdropFilter = "blur(10px)";
    m.style.setProperty("-webkit-backdrop-filter", "blur(10px)");
    p.focus({ preventScroll: true });
  }, [view]);

  const close = useCallback(() => {
    if (!state.current.open || state.current.animating) return;
    const m = modalRef.current,
      p = panelRef.current,
      card = cardRef.current;
    if (!m || !p || !card) return;
    state.current.animating = true;
    p.style.transition = "transform 0.5s cubic-bezier(.4,0,.2,1), opacity 0.5s ease 0.1s";
    p.style.transform = fromCard(p, card);
    p.style.opacity = "0.35";
    m.style.background = "rgba(8,9,18,0)";
    m.style.backdropFilter = "blur(0px)";
    m.style.setProperty("-webkit-backdrop-filter", "blur(0px)");
    window.setTimeout(() => {
      m.style.display = "none";
      lockScroll(false);
      card.style.visibility = "";
      card.focus({ preventScroll: true });
      state.current.open = false;
      state.current.animating = false;
    }, 520);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  const cert = certificates[index ?? 0];

  return (
    <>
      <div ref={gridRef} className="pf-certs">
        {certificates.map((c, i) => (
          <div
            key={c.title}
            data-cert={i}
            role="button"
            tabIndex={0}
            aria-label={`Preview certificate: ${c.title}`}
            className="pf-panel pf-green-hover pf-cert"
            onClick={(e) => open(i, e.currentTarget)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                open(i, e.currentTarget);
              }
            }}
          >
            <span className="pf-hairline" />
            <span className="pf-eyebrow">{c.org}</span>
            <span className="pf-cert-title">{c.title}</span>
            <span className="pf-cert-foot">
              {c.date}
              <span>
                Preview <ArrowUpRightIcon size={14} aria-hidden="true" />
              </span>
            </span>
          </div>
        ))}
      </div>

      {host &&
        createPortal(
          <div ref={modalRef} className="pf-modal" onClick={close}>
            <div
              ref={panelRef}
              className="pf-modal-panel"
              role="dialog"
              aria-modal="true"
              aria-label={cert.title}
              tabIndex={-1}
            >
              <span className="pf-hairline" />
              <div className="pf-modal-head">
                <div className="pf-modal-title">
                  <span className="pf-eyebrow">
                    {cert.org} · {cert.date}
                  </span>
                  <span>{cert.title}</span>
                </div>
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener"
                  onClick={(e) => e.stopPropagation()}
                  className="btn btn-secondary"
                  style={{ fontSize: 13 }}
                >
                  Open PDF ↗
                </a>
                <span className="pf-modal-hint">Click anywhere to close</span>
              </div>
              <div className="pf-modal-body">
                <div className="pf-modal-loading">Loading certificate…</div>
                {index !== null && (
                  // eslint-disable-next-line @next/next/no-img-element -- intrinsic-size preview inside an animated panel; next/image adds nothing here
                  <img key={cert.image} ref={imgRef} src={cert.image} alt={cert.title} />
                )}
              </div>
            </div>
          </div>,
          host,
        )}
    </>
  );
}
