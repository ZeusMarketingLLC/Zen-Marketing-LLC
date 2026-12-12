import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/ui/ScrollToTop";
import FloatingButtons from "./components/ui/FloatingButtons";
import SEO from "./components/seo/SEO";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ThankYou from "./pages/ThankYou";
import Areas from "./pages/Areas";
import SearchEngineOptimization from "./pages/services/SearchEngineOptimization";

function App() {
  return (
    <BrowserRouter>

      <SEO />

      <ScrollToTop />

      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">

        <Header />

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/areas" element={<Areas />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/services/search-engine-optimization" element={<SearchEngineOptimization />} />

        </Routes>

        <Footer />

        <FloatingButtons />

      </div>
    </BrowserRouter>
  );
}

export default App;
