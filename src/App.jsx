import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/layout/Header";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ui/ScrollToTop";
import Footer from "./components/layout/Footer";
import FloatingButtons from "./components/ui/FloatingButtons";
import SEO from "./components/seo/SEO";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">

        <SEO />

        
        {/* Global Header */}
        <Header />

        {/* Website Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Global Footer */}
        <Footer />
        <FloatingButtons />
      </div>
    </BrowserRouter>
  );
}

export default App;
