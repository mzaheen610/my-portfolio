/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fallbackProjects, seedDatabaseProjects } from "../lib/portfolio";
import { supabase } from "../lib/supabase";

const blankProject = { title: "", slug: "", summary: "", description: "", category: "robotics", year: "", tech_stack: "", highlights: "", github_url: "", demo_url: "", image_url: "", featured: false, published: true, sort_order: 99 };
const fields = [
  ["title", "Project title"], ["slug", "URL slug"], ["summary", "Short summary"], ["year", "Year"], ["category", "Category"], ["github_url", "GitHub URL"], ["demo_url", "Demo URL"], ["image_url", "Image URL"],
];

const databaseRecord = (project) => ({
  ...project,
  tech_stack: project.tech_stack.split(",").map((value) => value.trim()).filter(Boolean),
  highlights: project.highlights.split("\n").map((value) => value.trim()).filter(Boolean),
  sort_order: Number(project.sort_order) || 99,
});

const editorRecord = (project) => ({
  title: project.name,
  slug: project.slug,
  summary: project.description,
  description: project.longDescription,
  category: project.category,
  year: project.year || "",
  tech_stack: project.techStack.join(", "),
  highlights: project.highlights.join("\n"),
  github_url: project.github === "#" ? "" : project.github || "",
  demo_url: project.demo || "",
  image_url: project.image,
  featured: Boolean(project.featured),
  published: true,
  sort_order: 99,
});

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blankProject);
  const [saving, setSaving] = useState(false);

  const loadProjects = async () => {
    const { data, error } = await supabase.from("projects").select("*").order("sort_order", { ascending: true });
    if (error) setMessage(error.message); else setProjects(data || []);
  };

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => subscription.subscription.unsubscribe();
  }, []);
  useEffect(() => { if (session) loadProjects(); }, [session]);

  if (!supabase) return <AdminShell><div className="admin-empty"><h1>Connect your content workspace</h1><p>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to Vercel and your local <code>.env</code>, then run the supplied database script. The public site remains available with the curated starter content until then.</p><Link className="button button-dark" to="/">Back to portfolio</Link></div></AdminShell>;

  const signIn = async (event) => {
    event.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMessage(error ? error.message : "Signed in.");
  };
  if (!session) return <AdminShell><div className="admin-empty"><p className="eyebrow">Private workspace</p><h1>Sign in to edit your work.</h1><form className="login-form" onSubmit={signIn}><label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label><button className="button button-dark">Sign in</button>{message && <p>{message}</p>}</form></div></AdminShell>;
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const edit = (project) => { setEditing(project.id); setForm({ ...project, tech_stack: (project.tech_stack || []).join(", "), highlights: (project.highlights || []).join("\n") }); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const uploadImage = async (file) => {
    if (!file) return;
    setSaving(true);
    const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
    const { error } = await supabase.storage.from("portfolio-images").upload(path, file, { upsert: false });
    if (error) setMessage(error.message); else update("image_url", supabase.storage.from("portfolio-images").getPublicUrl(path).data.publicUrl);
    setSaving(false);
  };
  const save = async (event) => {
    event.preventDefault(); setSaving(true); setMessage("");
    const payload = databaseRecord(form);
    const query = editing ? supabase.from("projects").update(payload).eq("id", editing) : supabase.from("projects").insert(payload);
    const { error } = await query;
    setSaving(false);
    if (error) { setMessage(error.message); return; }
    setMessage("Project saved."); setEditing(null); setForm(blankProject); loadProjects();
  };
  const remove = async (project) => {
    if (!window.confirm(`Delete ${project.title}? This cannot be undone.`)) return;
    const { error } = await supabase.from("projects").delete().eq("id", project.id);
    setMessage(error ? error.message : "Project deleted."); loadProjects();
  };
  const importStarterProjects = async () => {
    setSaving(true);
    const { error } = await supabase.from("projects").insert(seedDatabaseProjects);
    setSaving(false);
    setMessage(error ? error.message : "Starter projects imported. You can now edit each one and replace its images.");
    if (!error) loadProjects();
  };

  return <AdminShell><div className="admin-heading"><div><p className="eyebrow">Private workspace</p><h1>Portfolio editor</h1></div><button className="text-button" type="button" onClick={() => supabase.auth.signOut()}>Sign out</button></div><form className="project-form" onSubmit={save}><h2>{editing ? "Edit project" : "New project"}</h2><div className="form-grid">{fields.map(([key, label]) => <label key={key}>{label}<input required={key === "title" || key === "slug" || key === "summary"} value={form[key] ?? ""} onChange={(event) => update(key, event.target.value)} /></label>)}</div><label>Full case-study description<textarea required value={form.description} onChange={(event) => update("description", event.target.value)} /></label><label>Highlights <small>One per line</small><textarea value={form.highlights} onChange={(event) => update("highlights", event.target.value)} /></label><label>Tools <small>Comma separated</small><input value={form.tech_stack} onChange={(event) => update("tech_stack", event.target.value)} /></label><div className="image-uploader"><label>Replace project image<input type="file" accept="image/*" onChange={(event) => uploadImage(event.target.files?.[0])} /></label>{form.image_url && <img src={form.image_url} alt="Current project cover" />}</div><div className="toggle-row"><label><input type="checkbox" checked={form.featured} onChange={(event) => update("featured", event.target.checked)} /> Feature this project</label><label><input type="checkbox" checked={form.published} onChange={(event) => update("published", event.target.checked)} /> Publish publicly</label><label>Display order<input type="number" value={form.sort_order} onChange={(event) => update("sort_order", event.target.value)} /></label></div><div className="form-actions"><button className="button button-dark" disabled={saving}>{saving ? "Saving…" : "Save project"}</button>{editing && <button className="text-button" type="button" onClick={() => { setEditing(null); setForm(blankProject); }}>Cancel</button>}<span>{message}</span></div></form><section className="admin-list"><h2>All projects</h2>{projects.length ? projects.map((project) => <article key={project.id}><img src={project.image_url || "/images/visual_results.png"} alt="" /><div><span>{project.published ? "Published" : "Draft"} · {project.category}</span><h3>{project.title}</h3></div><button type="button" onClick={() => edit(project)}>Edit</button><button type="button" className="danger" onClick={() => remove(project)}>Delete</button></article>) : <div className="seed-prompt"><p>No database projects yet. The public site is showing {fallbackProjects.length} curated starter projects.</p><button type="button" className="button button-dark" disabled={saving} onClick={importStarterProjects}>{saving ? "Importing…" : "Import starter collection"}</button><button type="button" className="text-button" onClick={() => { setForm(editorRecord(fallbackProjects[0])); setEditing(null); }}>Or start with one template</button></div>}</section></AdminShell>;
}

function AdminShell({ children }) { return <main className="admin-page"><div className="admin-bar"><Link to="/">← Public portfolio</Link></div><div className="admin-content">{children}</div></main>; }
