import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/layout/Navbar";
import { BlogHome } from "./pages/blog/BlogHome";
import { PostPage } from "./pages/blog/PostPage";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { TrendPanel } from "./pages/admin/TrendPanel";
import { RSSPanel } from "./pages/admin/RSSPanel";
import { PostList } from "./pages/admin/PostList";
import { PostEditor } from "./pages/admin/PostEditor";
import { Footer } from "@/components/layout/Footer";

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<BlogHome />} />
          <Route path="/blog" element={<BlogHome />} />
          <Route path="/blog/:slug" element={<PostPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/trends" element={<TrendPanel />} />
          <Route path="/admin/rss" element={<RSSPanel />} />
          <Route path="/admin/posts" element={<PostList />} />
          <Route path="/admin/posts/new" element={<PostEditor />} />
          <Route path="/admin/posts/edit/:id" element={<PostEditor />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
