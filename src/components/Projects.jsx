/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProjectMedia from "./ProjectMedia";

const labelFor = (category) => ({ robotics: "Robotics", cv: "Computer vision", embedded: "Embedded", ai: "AI systems", ml: "Machine learning", fullstack: "Full stack" }[category] || category);

export default function Projects({ projects }) {
  const [selected, setSelected] = useState("all");
  const categories = useMemo(() => ["all", ...new Set(projects.map((project) => project.category))], [projects]);
  const visible = selected === "all" ? projects : projects.filter((project) => project.category === selected);
  const ordered = visible.filter((project) => project.featured).concat(visible.filter((project) => !project.featured));
  return <section className="work-section" id="work"><div className="content-width"><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Systems, not just screens.</h2></div><p>Projects spanning autonomous navigation, visual intelligence, embedded control, and practical AI.</p></div><div className="filter-row" aria-label="Filter projects">{categories.map((category) => <button key={category} type="button" className={selected === category ? "active" : ""} onClick={() => setSelected(category)}>{category === "all" ? "All work" : labelFor(category)}</button>)}</div><div className="project-grid">{ordered.map((project, index) => <motion.article className={`project-card ${project.featured ? "featured" : ""}`} key={project.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: Math.min(index * 0.04, 0.2) }}><Link className="project-image" to={`/projects/${project.slug}`} aria-label={`Read ${project.name}`}><ProjectMedia src={project.image} alt={project.name} /><span>{String(index + 1).padStart(2, "0")}</span></Link><div className="project-body"><p className="project-meta">{labelFor(project.category)} <i /> {project.year || "Selected project"}</p><h3><Link to={`/projects/${project.slug}`}>{project.name}</Link></h3><p>{project.description}</p><Link className="text-link" to={`/projects/${project.slug}`}>View case study <span>↗</span></Link></div></motion.article>)}</div></div></section>;
}
