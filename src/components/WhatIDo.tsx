import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatIDo } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function WhatIDo() {
  const section = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !section.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".work-card", {
        scrollTrigger: { trigger: section.current, start: "top 70%" },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="work" className="section work" ref={section}>
      <div className="container">
        <p className="section-label">What I Do</p>
        <h2 className="section-title">Where I focus my engineering energy</h2>
        <div className="work__grid">
          {whatIDo.map((item) => (
            <article
              key={item.title}
              className="work-card"
              style={{ "--accent": item.accent } as CSSProperties}
              data-cursor="hover"
            >
              <span className="work-card__bar" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
