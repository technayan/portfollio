import { FiArrowDown, FiDownload } from "react-icons/fi";
import personal from "../../data/personal.js";
import socialLinks from "../../data/social.js";
import useTypewriter from "../../hooks/useTypewriter.js";
import "./Hero.css";

export default function Hero() {
  const typedRole = useTypewriter(personal.designations);

  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="kicker">intro.jsx</p>
          <h1 className="hero-title">
            Hi, I'm {personal.name}
            <span className="hero-role">
              <span className="hero-role-caret">&gt;</span> {typedRole}
              <span className="hero-cursor">|</span>
            </span>
          </h1>
          <p className="hero-tagline">{personal.tagline}</p>

          <div className="hero-actions">
            <a href={personal.resumeUrl} download className="btn btn-primary">
              <FiDownload /> Download Resume
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
          </div>

          <ul className="hero-social">
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                >
                  <Icon size={19} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-frame">
            <div className="window-frame-header">
              <span className="window-dot red" />
              <span className="window-dot yellow" />
              <span className="window-dot green" />
            </div>
            <img
              src="/profile.png"
              alt={`Portrait of ${personal.name}`}
              className="hero-photo"
            />
          </div>
          <div className="hero-photo-glow" aria-hidden="true" />
        </div>
      </div>

      <a
        href="#about"
        className="hero-scroll-indicator"
        aria-label="Scroll to About section"
      >
        <FiArrowDown />
      </a>
    </section>
  );
}
