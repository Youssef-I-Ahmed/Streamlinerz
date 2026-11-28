import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
// Contact is part of the home bundle anyway (the home page embeds the form).
import Contact from "@/pages/Contact";
import "./index.css";

const pages = () => import("@/pages/Pages");
const About = lazy(() => pages().then((m) => ({ default: m.About })));
const Services = lazy(() => pages().then((m) => ({ default: m.Services })));
const ServiceDetail = lazy(() => pages().then((m) => ({ default: m.ServiceDetail })));
const Blog = lazy(() => pages().then((m) => ({ default: m.Blog })));
const Post = lazy(() => pages().then((m) => ({ default: m.Post })));
const Faq = lazy(() => pages().then((m) => ({ default: m.Faq })));
const NotFound = lazy(() => pages().then((m) => ({ default: m.NotFound })));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<Post />} />
            <Route path="faq" element={<Faq />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
);
