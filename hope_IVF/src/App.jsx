import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsApp from "./components/WhatsApp";
import MobileActionBar from "./components/MobileActionBar";
import { trackContactClicks } from "./lib/track";

import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import Doctors from "./pages/Doctors";
import Contact from "./pages/Contact";

// The blog pulls in the Markdown tooling, so it loads only when visited.
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  useEffect(() => trackContactClicks(), []);

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <Navbar />

        <main>
          <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/contact" element={<Contact />} />
              <Route
                path="*"
                element={
                  <section className="container page-header">
                    <h1>Page not found</h1>
                    <p>The page you're looking for doesn't exist or has moved.</p>
                  </section>
                }
              />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <WhatsApp />
        <MobileActionBar />
      </MotionConfig>
    </BrowserRouter>
  );
}
