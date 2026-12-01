
import HomeHero from "../sections/home/HomeHero";
import HomeImpact from "../sections/home/HomeImpact";
import HomeAbout from "../sections/home/HomeAbout";
import HomeServices from "../sections/home/HomeServices";
import HomeIndustries from "../sections/home/HomeIndustries";
import HomeWhyChooseUs from "../sections/home/HomeWhyChooseUs";
import HomePortfolio from "../sections/home/HomePortfolio";
import HomeProcess from "../sections/home/HomeProcess";
import HomeBlog from "../sections/home/HomeBlogs";
import HomeFAQ from "../sections/home/HomeFAQ";
import HomeCTA from "../sections/home/HomeCTA";

export default function Home() {
  return (
    <main
      id="home"
      className="
        min-h-screen
        bg-[var(--background)]
        text-[var(--foreground)]

        transition-colors duration-300
      "
    >
      {/* 01. HERO */}
      <HomeHero />

      {/* 02. AGENCY IMPACT */}
      <HomeImpact />

      {/* 03. ABOUT US */}
      <HomeAbout />

      {/* 04. OUR SERVICES */}
      <HomeServices />

      {/* 05. INDUSTRIES WE SERVE */}
      <HomeIndustries />

      {/* 06. WHY CHOOSE US */}
      <HomeWhyChooseUs />

      {/* 07. PORTFOLIO */}
      <HomePortfolio />

      {/* 08. OUR PROCESS */}
      <HomeProcess />

      {/* 09. LATEST BLOGS — PENDING */}
      <HomeBlog />

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <HomeFAQ />

      {/* 11. FINAL CTA */}
      <HomeCTA />

    </main>
  );
}
