import { Link, Navigate, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ProjectMedia from "../components/ProjectMedia";
import { useProjects } from "../lib/portfolio";
export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const { projects, loading } = useProjects();
  const project = projects.find((item) => item.slug === slug);

  if (!loading && !project) return <Navigate to="/" replace />;
  if (!project) return null;

  return (
    <>
      <Navbar />
      <main className="case-study">
        <div className="content-width">
          <Link className="back-link" to="/#work">← All work</Link>
          <p className="eyebrow">{project.category} · {project.year || "Selected project"}</p>
          <h1>{project.name}</h1>
          <p className="case-lede">{project.description}</p>
          <ProjectMedia src={project.image} alt={project.name} className="case-image" controls />
          {project.video && (
            <ProjectMedia
              src={project.video}
              alt={`${project.name} demonstration`}
              className="case-image"
              controls
            />
          )}
          {project.gallery?.length > 0 && (
            <div className="case-gallery">
              {project.gallery.map((media) => (
                <ProjectMedia
                  key={media.image}
                  src={media.image}
                  alt={media.alt}
                  className="case-gallery-image"
                />
              ))}
            </div>
          )}
          <div className="case-grid">
            <section>
              <p className="eyebrow">Overview</p>
              <p className="case-description">{project.longDescription}</p>
              <h2>What I built</h2>
              <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <aside>
              <p className="eyebrow">Toolbox</p>
              <div className="tag-list">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="case-links">
                {project.github && project.github !== "#" && <a href={project.github} target="_blank" rel="noreferrer">Source ↗</a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
