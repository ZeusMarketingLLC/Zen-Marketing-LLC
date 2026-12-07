
import PortfolioHero from "../sections/portfolio/PortfolioHero";
import PortfolioProjects from "../sections/portfolio/PortfolioProjects";
import PortfolioIndustries from "../sections/portfolio/PortfolioIndustries";
import PortfolioCTA from "../sections/portfolio/PortfolioCTA";

export default function Portfolio() {
  return (
    <main id="portfolio" className="portfolio-page">

      {/* 01. Hero Section */}
      <PortfolioHero />

      {/* 02. Our Portfolio */}
      <PortfolioProjects />

      {/* 03. Industries We Serve */}
      <PortfolioIndustries />

      {/* 04. Final CTA */}
      <PortfolioCTA />

    </main>
  );
}
