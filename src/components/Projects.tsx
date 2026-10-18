import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { projects } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function ProjectVisual({ gradient, accent, name }: { gradient: [string, string]; accent: string; name: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3);
  return (
    <div
      className="project-card__visual"
      style={{
        background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
        boxShadow: `0 24px 60px -20px ${accent}55`,
      }}
    >
      <div className="project-card__orb" style={{ borderColor: accent }} />
      <span className="project-card__glyph">{initials}</span>
    </div>
  );
}

/** Scroll position that aligns a card to the snap edge of the carousel viewport. */
function scrollLeftForCard(viewport: HTMLElement, card: HTMLElement): number {
  const viewportRect = viewport.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  return viewport.scrollLeft + (cardRect.left - viewportRect.left);
}

function measureActiveIndex(viewport: HTMLElement, cards: HTMLElement[]): number {
  if (!cards.length) return 0;

  const viewportRect = viewport.getBoundingClientRect();
  const viewportCenter = viewportRect.left + viewportRect.width / 2;

  let closest = 0;
  let minDist = Infinity;

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const rect = card.getBoundingClientRect();
    const cardCenter = rect.left + rect.width / 2;
    const dist = Math.abs(cardCenter - viewportCenter);
    if (dist < minDist) {
      minDist = dist;
      closest = i;
    }
  }

  return closest;
}

export function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollRaf = useRef<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const count = projects.length;

  const getCards = useCallback((): HTMLElement[] => {
    return cardRefs.current.filter((el): el is HTMLElement => el !== null);
  }, []);

  const syncActiveFromScroll = useCallback(() => {
    const vp = viewport.current;
    const cards = getCards();
    if (!vp || !cards.length) return;
    setActiveIndex(measureActiveIndex(vp, cards));
  }, [getCards]);

  const goToIndex = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(count - 1, index));
      const vp = viewport.current;
      const card = cardRefs.current[next];
      if (!vp || !card) return;

      vp.scrollTo({
        left: scrollLeftForCard(vp, card),
        behavior: reduced ? "auto" : "smooth",
      });
      setActiveIndex(next);
    },
    [count, reduced],
  );

  const onPrev = () => goToIndex(activeIndex - 1);
  const onNext = () => goToIndex(activeIndex + 1);

  const onArrowKey = (e: KeyboardEvent<HTMLButtonElement>, action: () => void) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  useEffect(() => {
    const vp = viewport.current;
    if (!vp) return;

    vp.scrollLeft = 0;
    setActiveIndex(0);

    const onScroll = () => {
      if (scrollRaf.current !== null) cancelAnimationFrame(scrollRaf.current);
      scrollRaf.current = requestAnimationFrame(() => {
        syncActiveFromScroll();
        scrollRaf.current = null;
      });
    };

    vp.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      vp.removeEventListener("scroll", onScroll);
      if (scrollRaf.current !== null) cancelAnimationFrame(scrollRaf.current);
    };
  }, [syncActiveFromScroll]);

  useEffect(() => {
    const vp = viewport.current;
    const sectionEl = section.current;
    if (!vp || !sectionEl) return;

    const onWheel = (e: WheelEvent) => {
      if (vp.scrollWidth <= vp.clientWidth + 1) return;
      if (!sectionEl.contains(e.target as Node)) return;

      const rect = sectionEl.getBoundingClientRect();
      const inSection = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inSection) return;

      const vpRect = vp.getBoundingClientRect();
      const pointerInCarousel =
        e.clientX >= vpRect.left &&
        e.clientX <= vpRect.right &&
        e.clientY >= vpRect.top &&
        e.clientY <= vpRect.bottom;

      if (!pointerInCarousel) return;

      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

      const atStart = vp.scrollLeft <= 1;
      const atEnd = vp.scrollLeft >= vp.scrollWidth - vp.clientWidth - 1;
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      if ((scrollingDown && atEnd) || (scrollingUp && atStart)) return;

      e.preventDefault();
      vp.scrollLeft += e.deltaY;
    };

    vp.addEventListener("wheel", onWheel, { passive: false });
    return () => vp.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    const onResize = () => {
      const vp = viewport.current;
      const card = cardRefs.current[activeIndex];
      if (!vp || !card) {
        syncActiveFromScroll();
        return;
      }
      vp.scrollLeft = scrollLeftForCard(vp, card);
      syncActiveFromScroll();
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex, syncActiveFromScroll]);

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const el = section.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      if (!inView) return;

      e.preventDefault();
      if (e.key === "ArrowLeft") goToIndex(activeIndex - 1);
      else goToIndex(activeIndex + 1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, goToIndex]);

  const counter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
  const progressPercent = count <= 1 ? 100 : (activeIndex / (count - 1)) * 100;

  return (
    <section id="projects" className="section projects" ref={section}>
      <div className="container projects__header">
        <div className="projects__header-top">
          <div>
            <p className="section-label">Selected Work</p>
            <h2 className="section-title">Projects that reflect how I build</h2>
            <p className="section-desc">
              Use the arrows, scroll wheel over the carousel, or swipe — every project stays reachable.
            </p>
          </div>

          <div className="projects__controls" aria-label="Project carousel navigation">
            <div className="projects__arrows">
              <button
                type="button"
                className="projects__arrow"
                onClick={onPrev}
                onKeyDown={(e) => onArrowKey(e, onPrev)}
                disabled={activeIndex === 0}
                aria-label="Previous project"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <span className="projects__counter" aria-live="polite" aria-atomic="true">
                {counter}
              </span>
              <button
                type="button"
                className="projects__arrow"
                onClick={onNext}
                onKeyDown={(e) => onArrowKey(e, onNext)}
                disabled={activeIndex >= count - 1}
                aria-label="Next project"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
            <div
              className="projects__progress"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={count}
              aria-valuenow={activeIndex + 1}
              aria-label="Project carousel progress"
            >
              <div className="projects__progress-track">
                <div
                  className="projects__progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="projects__viewport" ref={viewport}>
        <div className="projects__track" ref={track}>
          {projects.map((project, index) => (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="project-card"
              data-cursor="hover"
              data-active={index === activeIndex ? "true" : undefined}
              aria-current={index === activeIndex ? "true" : undefined}
              style={{ "--accent": project.accent } as CSSProperties}
            >
              <div className="project-card__index">0{index + 1}</div>
              <ProjectVisual gradient={project.gradient} accent={project.accent} name={project.name} />
              <div className="project-card__body">
                <p className="project-card__tag">{project.tagline}</p>
                <h3>{project.name}</h3>
                <p className="project-card__desc">{project.description}</p>
                <ul className="project-card__highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="project-card__tech">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-card__links">
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
                    <Github size={16} /> GitHub
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                </div>
                {project.liveNote && <p className="project-card__note">{project.liveNote}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
