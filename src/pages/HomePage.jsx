import { useEffect } from "react";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import { useProjects } from "../lib/portfolio";
export default function HomePage() { const { projects } = useProjects(); useEffect(() => { if (window.location.hash) setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 50); }, []); return <><Navbar /><main><Hero /><Projects projects={projects} /><About /><Contact /></main><Footer /></>; }
