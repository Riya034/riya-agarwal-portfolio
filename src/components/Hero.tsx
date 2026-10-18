import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { lazy, Suspense, useEffect, useRef } from "react";
import gsap from "gsap";
import { site } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const HeroScene = lazy(() => import("./HeroScene").then((m) => ({ default: m.HeroScene })));

const rotatingRoles = [
  "Full-Stack Developer",
  "Backend Engineering Enthusiast",
  "Problem Solver",
  "Product-Minded Builder",
];

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero__line", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
      });
      gsap.from(".hero__cta", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.65,
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    const el = roleRef.current;
    if (reduced || !el) return;

    let index = 0;
    const cycle = () => {
      const next = rotatingRoles[(index + 1) % rotatingRoles.length];
      gsap.to(el, {
        y: -12,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          index = (index + 1) % rotatingRoles.length;
          el.textContent = next;
          gsap.fromTo(el, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" });
        },
      });
    };

    const id = window.setInterval(cycle, 3200);
    return () => window.clearInterval(id);
  }, [reduced]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="hero section" ref={root}>
      <Suspense fallback={<div className="hero__fallback" aria-hidden="true" />}>
        <HeroScene />
      </Suspense>
      <div className="hero__content container">
        <p className="hero__eyebrow hero__line">Software Developer · Full-Stack · Backend</p>
        <h1 className="hero__title hero__line">
          <span className="hero__title-main">{site.title}</span>
        </h1>
        <p className="hero__subtitle hero__line">
          Software Developer &{" "}
          <span className="hero__role" ref={roleRef}>{rotatingRoles[0]}</span>
        </p>
        <p className="hero__tagline hero__line">{site.tagline}</p>

        <div className="hero__actions">
          <button type="button" className="btn btn--primary hero__cta" onClick={() => scrollTo("projects")}>
            View Projects
          </button>
          <a className="btn btn--outline hero__cta" href={site.resumePath} download>
            Download Resume
          </a>
          <button type="button" className="btn btn--ghost hero__cta" onClick={() => scrollTo("contact")}>
            Contact
          </button>
        </div>

        <div className="hero__social">
          <a href={site.github} target="_blank" rel="noreferrer" className="icon-link hero__cta" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="icon-link hero__cta" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href={`mailto:${site.email}`} className="icon-link hero__cta" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>
      </div>

      <button type="button" className="hero__scroll" onClick={() => scrollTo("about")} aria-label="Scroll to about">
        <ArrowDown size={18} />
      </button>
    </section>
  );
}
