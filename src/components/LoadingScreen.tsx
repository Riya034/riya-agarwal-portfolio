import { useEffect, useState } from "react";
import { site } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type Props = {
  onComplete: () => void;
};

export function LoadingScreen({ onComplete }: Props) {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(reduced ? 100 : 0);

  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(onComplete, 300);
      return () => window.clearTimeout(t);
    }

    let frame = 0;
    const id = window.setInterval(() => {
      frame += 4 + Math.random() * 8;
      const next = Math.min(100, frame);
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(id);
        window.setTimeout(onComplete, 400);
      }
    }, 60);

    return () => window.clearInterval(id);
  }, [onComplete, reduced]);

  return (
    <div className="loader" role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="loader__inner">
        <p className="loader__eyebrow">Portfolio</p>
        <h1 className="loader__name">{site.name}</h1>
        <div className="loader__bar" aria-hidden="true">
          <span className="loader__fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="loader__pct">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
