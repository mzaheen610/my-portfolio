import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = ["Work", "About", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toSection = (section) => {
    setOpen(false);
    if (location.pathname === "/") {
      document.querySelector(`#${section.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.location.assign(`/#${section.toLowerCase()}`);
  };
  return <header className="nav-wrap"><nav className="nav content-width" aria-label="Primary navigation"><Link className="wordmark" to="/" onClick={() => setOpen(false)}>MZ<span>.</span></Link><button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>{open ? "Close" : "Menu"}</button><div className={`nav-links ${open ? "is-open" : ""}`}>{links.map((link) => <button key={link} type="button" onClick={() => toSection(link)}>{link}</button>)}<Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link><a className="nav-cta" href="mailto:mzaheen610@gmail.com">Let&apos;s talk ↗</a></div></nav></header>;
}
