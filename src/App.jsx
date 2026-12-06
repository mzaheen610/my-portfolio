import { Analytics } from "@vercel/analytics/react";
import { Navigate, Route, Routes } from "react-router-dom";
import GalleryPage from "./pages/GalleryPage";
import AdminPage from "./pages/AdminPage";
import HomePage from "./pages/HomePage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";

function App() {
  return <div className="site-shell"><Routes><Route path="/" element={<HomePage />} /><Route path="/projects/:slug" element={<ProjectDetailsPage />} /><Route path="/gallery" element={<GalleryPage />} /><Route path="/admin" element={<AdminPage />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes><Analytics /></div>;
}

export default App;
