import { useEffect, useState } from "react";
import { projects as seedProjects } from "../data/projects";
import { supabase } from "./supabase";

const featuredSlugs = new Set([
  "multimodal-sensor-fusion-autonomous-navigation",
  "shoplinky-virtual-product-placement",
  "drywall-qa-prompted-segmentation",
  "rtos-distributed-digital-twin",
  "rag-system-llamaindex-ollama",
]);

const projectYears = {
  "shoplinky-virtual-product-placement": "2024—25",
  "virtual-product-placement-scene-mapping": "2024—25",
  "multimodal-sensor-fusion-autonomous-navigation": "2026",
  "rtos-distributed-digital-twin": "2026",
  "drywall-qa-prompted-segmentation": "2026",
  "rag-system-llamaindex-ollama": "2026",
  "embedded-ml-adaptive-cruise-control": "2026",
};

export const fallbackProjects = seedProjects.map((project) => ({
  ...project,
  image: project.image === "/images/image-compression.png" ? "/images/visual_results.png" : project.image,
  featured: featuredSlugs.has(project.slug),
  year: projectYears[project.slug],
}));

export const seedDatabaseProjects = fallbackProjects.map((project, index) => ({
  title: project.name,
  slug: project.slug,
  summary: project.description,
  description: project.longDescription,
  highlights: project.highlights,
  tech_stack: project.techStack,
  category: project.category,
  year: project.year || null,
  image_url: project.image,
  github_url: project.github === "#" ? null : project.github,
  demo_url: project.demo,
  featured: project.featured,
  published: true,
  sort_order: index + 1,
}));

export const fromDatabase = (project) => ({
  id: project.id,
  slug: project.slug,
  name: project.title,
  description: project.summary,
  longDescription: project.description,
  highlights: project.highlights || [],
  techStack: project.tech_stack || [],
  github: project.github_url,
  demo: project.demo_url,
  image: project.image_url || "/images/visual_results.png",
  category: project.category,
  featured: project.featured,
  year: project.year,
  source: "Portfolio",
});

export function useProjects() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [loading, setLoading] = useState(Boolean(supabase));
  useEffect(() => {
    if (!supabase) return;
    supabase.from("projects").select("*").eq("published", true).order("sort_order", { ascending: true }).then(({ data, error }) => {
      if (!error && data?.length) setProjects(data.map(fromDatabase));
      setLoading(false);
    });
  }, []);
  return { projects, loading };
}
