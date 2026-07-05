import SectionTab from "../SectionTab/SectionTab.jsx";
import education from "../../data/education.js";
import useReveal from "../../hooks/useReveal.js";
import "./Education.css";

export default function Education() {
  const revealRef = useReveal();

  return (
    <section className="section" id="education">
      <div className="container">
        <SectionTab
          fileName="education.log"
          title="Education"
          subtitle="My academic background, most recent first."
        />

        <div ref={revealRef} className="reveal education-timeline">
          {education.map((item, index) => (
            <div className="education-entry" key={item.degree}>
              <div className="education-marker">
                <span className="education-marker-dot" />
                {index !== education.length - 1 && <span className="education-marker-line" />}
              </div>
              <div className="education-content">
                <span className="education-duration">{item.duration}</span>
                <h3>{item.degree}</h3>
                <p className="education-institute">{item.institute}</p>
                <p className="education-details">{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
