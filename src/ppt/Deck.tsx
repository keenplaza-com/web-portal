import { useCallback, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import "./deck.css";

// The /ppt slide deck. Deck.tsx, demos.tsx and deck.css are the same files in the KeenVector and
// KeenPlaza web-portal repos: change both together. Each site's own slides are in slides.tsx.
// Nothing here calls an API; every demo runs in the page on sample data.

export type SlideProps = { go: (id: string) => void; active: boolean };
export type Slide = { id: string; name: string; tone?: "light" | "dark" | "brand"; body: (p: SlideProps) => ReactNode };

export function Deck({ slides, brand, action }: { slides: Slide[]; brand: ReactNode; action: ReactNode }) {
  const [at, setAt] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const last = slides.length - 1;

  const show = useCallback((i: number) => {
    const n = Math.min(Math.max(i, 0), last);
    setAt(n);
    window.history.replaceState(window.history.state, "", n ? `#${slides[n].id}` : window.location.pathname);
  }, [last, slides]);
  const go = (id: string) => show(slides.findIndex((s) => s.id === id));

  // A shared link such as /ppt#agent opens on that slide.
  useEffect(() => {
    const i = slides.findIndex((s) => `#${s.id}` === window.location.hash);
    if (i > 0) setAt(i);
    // only on arrival
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, select")) return;
      const to = { ArrowRight: at + 1, PageDown: at + 1, ArrowLeft: at - 1, PageUp: at - 1, Home: 0, End: last }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      show(to);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [at, last, show]);

  useEffect(() => {
    root.current?.querySelector(".dk-slide:not([hidden])")?.scrollTo(0, 0);
  }, [at]);

  const onTouchStart = (e: TouchEvent) => {
    const skip = (e.target as Element).closest("input, textarea, .dk-scroll-x");
    touch.current = skip ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) show(at + (dx < 0 ? 1 : -1));
  };
  const fullScreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.();
  };

  return (
    <div ref={root} className="dk" data-tone={slides[at].tone ?? "light"} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <header className="dk-top">
        {brand}
        <span className="dk-grow" />
        <button type="button" className="dk-btn dk-quiet dk-wide" onClick={fullScreen}>Full screen</button>
        {action}
      </header>
      <main id="main" className="dk-main">
        {slides.map((s, i) => (
          <section key={s.id} className="dk-slide" data-slide={s.id} hidden={i !== at} aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}: ${s.name}`}>
            <div className="dk-in">{s.body({ go, active: i === at })}</div>
          </section>
        ))}
      </main>
      <nav className="dk-nav" aria-label="Slides">
        <button type="button" className="dk-btn dk-quiet" onClick={() => show(at - 1)} disabled={at === 0}>Back</button>
        <button type="button" className="dk-btn" onClick={() => show(at + 1)} disabled={at === last}>Next</button>
        <span className="dk-count" aria-live="polite">{at + 1} / {slides.length}<span className="dk-wide"> {slides[at].name}</span></span>
        <span className="dk-dots">
          {slides.map((s, i) => (
            <button key={s.id} type="button" title={s.name} aria-label={`Go to slide ${i + 1}, ${s.name}`} aria-current={i === at ? "step" : undefined} data-done={i <= at || undefined} onClick={() => show(i)} />
          ))}
        </span>
      </nav>
    </div>
  );
}
