import SectionTab from "../SectionTab/SectionTab.jsx";
import ProjectCard from "./ProjectCard.jsx";
import projects from "../../data/projects.js";
import useReveal from "../../hooks/useReveal.js";
import "./Projects.css";

export default function Projects() {
  const revealRef = useReveal();

  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <SectionTab
          fileName="projects/"
          title="Projects"
          subtitle="A few things I've built while learning — each one taught me something new."
        />

        <div ref={revealRef} className="reveal projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
