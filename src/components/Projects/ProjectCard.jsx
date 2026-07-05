import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-image-wrap">
        <img src={project.image} alt={`${project.name} preview`} loading="lazy" />
      </div>
      <div className="project-card-body">
        <h3>{project.name}</h3>
        <p>{project.tagline}</p>
        <ul className="project-card-tags">
          {project.stack.slice(0, 3).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <Link to={`/projects/${project.id}`} className="project-card-link">
          View Details <FiArrowUpRight />
        </Link>
      </div>
    </article>
  );
}
