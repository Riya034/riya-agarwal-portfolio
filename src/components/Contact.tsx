import { Download, Github, Linkedin, Mail } from "lucide-react";
import { site } from "../data/content";

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact__panel" data-cursor="hover">
        <p className="section-label">Let&apos;s Connect</p>
        <h2 className="section-title">Open to SDE, full-stack, and backend opportunities</h2>
        <p className="section-desc">
          Whether it&apos;s an internship, new grad role, or a challenging product team — I&apos;d love to hear from you.
        </p>

        <div className="contact__actions">
          <a className="btn btn--primary" href={`mailto:${site.email}`}>
            <Mail size={18} /> {site.email}
          </a>
          <a className="btn btn--outline" href={site.resumePath} download>
            <Download size={18} /> Download Resume
          </a>
        </div>

        <div className="contact__social">
          <a href={site.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub">
            <Github size={22} />
            <span>GitHub</span>
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="icon-link" aria-label="LinkedIn">
            <Linkedin size={22} />
            <span>LinkedIn</span>
          </a>
        </div>

        <p className="contact__phone muted">{site.phone}</p>
      </div>
    </section>
  );
}
