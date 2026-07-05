import useReveal from "../../hooks/useReveal.js";
import SectionTab from "../SectionTab/SectionTab.jsx";
import "./About.css";

const HOBBIES = [
  "Football",
  "Sketching",
  "Watching Movies",
  "Photography",
  "Chess",
];

export default function About() {
  const revealRef = useReveal();

  return (
    <section className="section" id="about">
      <div className="container">
        <SectionTab
          fileName="about.md"
          title="About Me"
          subtitle="A short, honest read on how I got here and what I'm looking for next."
        />

        <div ref={revealRef} className="reveal about-grid">
          <div className="about-card">
            <h3>My journey so far</h3>
            <p>
              I started learning web development out of curiosity — I wanted to
              know how the websites I used every day were actually put together.
              That curiosity turned into hours of building small, sometimes
              messy, projects: a to-do list, a landing page clone, a weather app
              that broke every time I refreshed it too fast. Each one taught me
              something the last one didn't.
            </p>
            <p>
              I'm a fresher, and I say that with confidence rather than
              hesitation — it means I'm early in my career, still forming
              habits, and genuinely excited to learn from real codebases and
              real teammates rather than just tutorials.
            </p>
          </div>

          <div className="about-card">
            <h3>What I enjoy building</h3>
            <p>
              I enjoy frontend work the most — turning a design or an idea into
              something people can actually click through and use. I like the
              small details: a button that feels right when you press it, a
              layout that doesn't break at 400px, a loading state that doesn't
              feel like waiting. I'm also comfortable picking up backend basics
              when a project needs an API or a database behind it.
            </p>
          </div>

          <div className="about-card about-card-wide">
            <h3>Outside the editor</h3>
            <p>
              When I'm not coding, you'll usually find me playing football with
              friends, sketching in a notebook, or watching movies. I think good
              developers stay curious about things outside their screen too —
              it's usually where the best problem-solving habits come from.
            </p>
            <ul className="about-hobbies">
              {HOBBIES.map((hobby) => (
                <li key={hobby}>{hobby}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
