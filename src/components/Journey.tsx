import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { achievements, certifications, education } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const section = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !section.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".timeline__item", {
        scrollTrigger: { trigger: ".timeline", start: "top 75%" },
        x: -24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
      });
      gsap.from(".cert-card", {
        scrollTrigger: { trigger: ".certs", start: "top 80%" },
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="journey" className="section journey" ref={section}>
      <div className="container">
        <p className="section-label">Education & Highlights</p>
        <h2 className="section-title">Academic foundation and milestones</h2>

        <div className="edu-card">
          <div>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
          </div>
          <div className="edu-card__meta">
            <span>{education.period}</span>
            <span>CGPA {education.cgpa}</span>
            <span className="muted">{education.location}</span>
          </div>
        </div>

        <div className="timeline">
          {achievements.map((item) => (
            <article key={item.title} className="timeline__item">
              <span className="timeline__year">{item.year}</span>
              <div>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="journey__subhead">Certifications</h3>
        <div className="certs">
          {certifications.map((c) => (
            <article key={c.name} className="cert-card" data-cursor="hover">
              <p className="cert-card__name">{c.name}</p>
              <p className="muted">{c.issuer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
