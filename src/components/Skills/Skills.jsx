import SectionTab from "../SectionTab/SectionTab.jsx";
import skills from "../../data/skills.js";
import useReveal from "../../hooks/useReveal.js";
import "./Skills.css";

export default function Skills() {
  const revealRef = useReveal();

  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionTab
          fileName="skills.json"
          title="Skills"
          subtitle="Technologies I use regularly, grouped the way I'd organize a real project's stack."
        />

        <div ref={revealRef} className="reveal skills-grid">
          {skills.map((group) => (
            <div className="skill-card" key={group.category}>
              <h3 className="skill-category">{group.category}</h3>
              <ul className="skill-list">
                {group.stack.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    <div className="skill-item-head">
                      <span>{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
