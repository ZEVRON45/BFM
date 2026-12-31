import { useEffect, useRef, useState } from "react";
import { gallery, type GalleryFrame } from "./content";

/**
 * Posters, stills & set — little photos constantly sliding.
 * Two film-strip rows drifting in opposite directions, non-stop,
 * looping seamlessly (each row's set is duplicated once). Hover,
 * touch or keyboard focus pauses the drift so a photo can be tapped;
 * tapping opens it full-screen with its caption.
 */
export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [touchPaused, setTouchPaused] = useState(false);
  const resumeTimer = useRef<number | undefined>(undefined);
  const count = gallery.length;
  const open = openIndex !== null ? gallery[openIndex] : undefined;

  // Split the 15 frames across the two strips, keeping posters,
  // stills and set photos mixed in both.
  const topRow = gallery.filter((_, i) => i % 2 === 0);
  const bottomRow = gallery.filter((_, i) => i % 2 === 1);

  const pauseForTouch = () => {
    window.clearTimeout(resumeTimer.current);
    setTouchPaused(true);
  };
  const resumeAfterTouch = () => {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setTouchPaused(false), 2500);
  };

  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % count));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + count) % count));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, count]);

  return (
    <>
      <div
        className={`marquee mt-8 bg-[var(--ink)] py-3 shadow-[0_18px_44px_rgb(26_23_18/0.28)] sm:py-4 ${
          touchPaused ? "is-paused" : ""
        }`}
        role="region"
        aria-label="Posters, stills and on-set photos from both films, sliding constantly. Touch or hover to pause, tap a photo to see it big."
        onPointerDown={pauseForTouch}
        onPointerUp={resumeAfterTouch}
        onPointerCancel={resumeAfterTouch}
        onPointerLeave={resumeAfterTouch}
      >
        <Strip
          frames={topRow}
          direction="left"
          duration={38}
          onOpen={(frame) => setOpenIndex(gallery.indexOf(frame))}
        />
        <div className="film-edge-horizontal mx-0 my-2.5 h-4 opacity-70" aria-hidden="true" />
        <Strip
          frames={bottomRow}
          direction="right"
          duration={44}
          onOpen={(frame) => setOpenIndex(gallery.indexOf(frame))}
        />
      </div>

      {open && openIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black p-4 pt-safe pb-safe sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={open.caption}
          onClick={() => setOpenIndex(null)}
        >
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 text-white">
            <p className="min-w-0 font-mono text-[13px] break-words text-white/85 sm:text-sm">{open.caption}</p>
            <button
              type="button"
              autoFocus
              onClick={() => setOpenIndex(null)}
              aria-label="Close image viewer"
              className="min-h-11 shrink-0 border border-white/40 px-3 py-2 font-medium whitespace-nowrap hover:bg-white hover:text-black sm:px-4"
            >
              Close ✕
            </button>
          </div>
          <div
            className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center py-4 sm:py-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => setOpenIndex((openIndex - 1 + count) % count)}
              className="absolute top-1/2 left-0 z-10 h-11 w-11 -translate-y-1/2 rounded-full border border-white/40 bg-black/60 text-xl text-white hover:bg-white hover:text-black sm:h-12 sm:w-12"
            >
              ←
            </button>
            <img
              key={open.caption}
              src={open.image}
              alt={open.alt}
              className="frame-in max-h-full max-w-[calc(100%-6.5rem)] object-contain sm:max-w-[calc(100%-8rem)]"
            />
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setOpenIndex((openIndex + 1) % count)}
              className="absolute top-1/2 right-0 z-10 h-11 w-11 -translate-y-1/2 rounded-full border border-white/40 bg-black/60 text-xl text-white hover:bg-white hover:text-black sm:h-12 sm:w-12"
            >
              →
            </button>
          </div>
          <p className="mx-auto w-full max-w-5xl px-2 text-center font-mono text-xs text-white/60">
            Use ← → keys, or tap outside to close
          </p>
        </div>
      )}
    </>
  );
}

function Strip({
  frames,
  direction,
  duration,
  onOpen,
}: {
  frames: GalleryFrame[];
  direction: "left" | "right";
  duration: number;
  onOpen: (frame: GalleryFrame) => void;
}) {
  return (
    <div className="marquee-row overflow-hidden">
      <div
        className="marquee-track"
        style={{
          animationDuration: `${duration * 2}s`,
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
      >
        {[0, 1, 2, 3].map((copy) => (
          <div
            key={copy}
            className={`flex shrink-0 gap-2.5 pr-2.5 min-[420px]:gap-3 min-[420px]:pr-3 sm:gap-4 sm:pr-4 ${copy > 0 ? "marquee-copy" : ""}`}
            aria-hidden={copy > 0}
          >
            {frames.map((frame, i) => (
              <button
                key={frame.caption}
                type="button"
                tabIndex={copy > 0 ? -1 : 0}
                onClick={() => onOpen(frame)}
                aria-label={`View larger: ${frame.caption}`}
                className={`group block shrink-0 bg-[#fffdf8] p-1.5 pb-1.5 shadow-[0_6px_18px_rgb(0_0_0/0.45)] transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.06] focus-visible:rotate-0 focus-visible:scale-[1.06] ${
                  frame.portrait
                    ? "w-[96px] min-[420px]:w-[112px] sm:w-[138px] lg:w-[164px]"
                    : "w-[176px] min-[420px]:w-[208px] sm:w-[264px] lg:w-[324px]"
                } ${i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"}`}
              >
                <img
                  src={frame.image}
                  alt={copy > 0 ? "" : frame.alt}
                  loading="lazy"
                  draggable={false}
                  className={`pointer-events-none block h-[112px] object-cover object-top select-none min-[420px]:h-[132px] sm:h-[168px] lg:h-[204px] ${
                    frame.portrait
                      ? "w-[84px] min-[420px]:w-[100px] sm:w-[126px] lg:w-[152px]"
                      : "w-[164px] min-[420px]:w-[196px] sm:w-[252px] lg:w-[312px]"
                  }`}
                />
                <span className="block max-w-full truncate px-0.5 pt-1.5 text-left font-mono text-[10px] leading-tight text-[#6d675c] sm:text-[11px]">
                  {frame.caption}
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
