
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Global Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Global Components
import ScrollToTop from "./components/ui/ScrollToTop";
import FloatingButtons from "./components/ui/FloatingButtons";
import SEO from "./components/seo/SEO";

// Main Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";

// Utility Pages
import NotFound from "./pages/NotFound";
import ThankYou from "./pages/ThankYou";

function App() {
  return (
    <BrowserRouter>

      {/* Global SEO */}
      <SEO />

      {/* Scroll Management */}
      <ScrollToTop />

      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">

        {/* Global Header */}
        <Header />

        {/* Website Routes */}
        <Routes>

          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />

          {/* Utility Pages */}
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/404" element={<NotFound />} />

          {/* Invalid URL Handler */}
          <Route path="*" element={<NotFound />} />

        </Routes>

        {/* Global Footer */}
        <Footer />

        {/* Floating Contact Buttons */}
        <FloatingButtons />

      </div>
    </BrowserRouter>
  );
}

export default App;
