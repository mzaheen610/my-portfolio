import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ProjectMedia from "../components/ProjectMedia";
import "./GalleryPage.css";
import { getGalleryItems } from "../data/gallery";
import { useProjects } from "../lib/portfolio";

export default function GalleryPage() {
  const { projects } = useProjects();
  const items = getGalleryItems(projects);

  return (
    <>
      <Navbar />
      <main className="gallery-page">
        <div className="content-width">
          <header className="gallery-heading">
            <p className="eyebrow">Portfolio archive</p>
            <h1>Project gallery</h1>
            <p>
              Photos, hardware setups, and video demonstrations from my projects.
            </p>
          </header>
          <div className="gallery-grid">
            {items.map((item) => (
              <figure className="gallery-card" key={item.key}>
                <ProjectMedia
                  src={item.src}
                  alt={item.alt}
                  className="gallery-card-media"
                  controls
                  loading="lazy"
                />
                <figcaption className="gallery-caption">
                  {item.projectName && item.caption !== item.projectName && (
                    <p className="gallery-project-name">{item.projectName}</p>
                  )}
                  <h2>{item.caption}</h2>
                  {item.projectSlug ? (
                    <Link to={`/projects/${item.projectSlug}`}>View project ↗</Link>
                  ) : (
                    <p className="gallery-project-name">Additional project media</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
