import { useEffect, useRef, useState } from "react";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** Konami code anywhere on the page. */
export function useKonami(onFound: () => void) {
  const progress = useRef<string[]>([]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === SEQUENCE[progress.current.length]) {
        progress.current.push(key);
        if (progress.current.length === SEQUENCE.length) {
          progress.current = [];
          onFound();
        }
      } else {
        progress.current = key === SEQUENCE[0] ? [key] : [];
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onFound]);
}

type Drop = { left: number; delay: number; size: number; duration: number; drift: number };

/** A short fall of ink squares, drawn in DOM so it costs nothing when idle. */
export function PixelRain({ onDone }: { onDone: () => void }) {
  const [drops] = useState<Drop[]>(() =>
    Array.from({ length: 70 }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * 1.2,
      size: 2 + Math.round(Math.random() * 3),
      duration: 2.2 + Math.random() * 1.8,
      drift: (Math.random() - 0.5) * 40,
    })),
  );

  useEffect(() => {
    const timer = window.setTimeout(onDone, 4600);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="rain" aria-hidden="true">
      {drops.map((drop, index) => (
        <span
          key={index}
          style={{
            left: `${drop.left}%`,
            width: drop.size,
            height: drop.size,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${drop.duration}s`,
            ["--drift" as string]: `${drop.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
