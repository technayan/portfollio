import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import projects from "../data/projects.js";
import "./ProjectDetails.css";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <section className="section container project-not-found">
        <h2 className="section-heading">Project not found</h2>
        <p className="section-sub">The project you're looking for doesn't exist or was moved.</p>
        <Link to="/#projects" className="btn btn-outline">
          <FiArrowLeft /> Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <section className="section project-details">
      <div className="container">
        <Link to="/#projects" className="project-details-back">
          <FiArrowLeft /> Back to Projects
        </Link>

        <div className="file-tab">
          <span className="dot" />
          {project.id}.details.jsx
        </div>

        <div className="project-details-window">
          <img src={project.image} alt={`${project.name} preview`} className="project-details-image" />

          <div className="project-details-body">
            <h1>{project.name}</h1>
            <p className="project-details-tagline">{project.tagline}</p>

            <ul className="project-details-stack">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="project-details-links">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <FiExternalLink /> Live Project
              </a>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <FiGithub /> GitHub Repo
              </a>
            </div>

            <div className="project-details-section">
              <h2>Description</h2>
              <p>{project.description}</p>
            </div>

            <div className="project-details-section">
              <h2>Challenges Faced</h2>
              <p>{project.challenges}</p>
            </div>

            <div className="project-details-section">
              <h2>Future Improvements</h2>
              <p>{project.improvements}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
