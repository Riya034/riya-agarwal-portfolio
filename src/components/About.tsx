import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutParagraphs, education } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const section = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !section.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".about__reveal", {
        scrollTrigger: { trigger: section.current, start: "top 75%" },
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="about" className="section about" ref={section}>
      <div className="container about__grid">
        <div>
          <p className="section-label about__reveal">About Me</p>
          <h2 className="section-title about__reveal">Building software that holds up in the real world</h2>
        </div>
        <div className="about__copy">
          {aboutParagraphs.map((p) => (
            <p key={p.slice(0, 32)} className="about__reveal">{p}</p>
          ))}
          <div className="about__card about__reveal">
            <p className="about__card-title">{education.school}</p>
            <p>{education.degree}</p>
            <p>{education.period} · CGPA {education.cgpa}</p>
            <p className="muted">{education.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
