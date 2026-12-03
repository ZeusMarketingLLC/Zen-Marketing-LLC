import AboutHero from "../sections/about/AboutHero";
import AboutStory from "../sections/about/AboutStory";
import AboutMissionVision from "../sections/about/AboutMissionVision";
import AboutValues from "../sections/about/AboutValues";
import AboutJourney from "../sections/about/AboutJourney";
import AboutTeam from "../sections/about/AboutTeam";
import AboutPhilosophy from "../sections/about/AboutPhilosophy";
import AboutWhyChooseUs from "../sections/about/AboutWhyChooseUs";
import AboutFAQ from "../sections/about/AboutFAQ";
import AboutCTA from "../sections/about/AboutCTA";

export default function About() {
  return (
    <main
      id="about"
      className="
        min-h-screen
        w-full
        bg-[var(--background)]
        text-[var(--foreground)]
        transition-colors duration-300
      "
    >
      {/* 01. ABOUT HERO */}
      <AboutHero />

      {/* 02. COMPANY STORY */}
      <AboutStory />

      {/* 03. MISSION & VISION */}
      <AboutMissionVision />

      {/* 04. CORE VALUES */}
      <AboutValues />

      {/* 05. OUR JOURNEY */}
      <AboutJourney />

      {/* 06. MEET OUR TEAM */}
      <AboutTeam />

      {/* 07. MARKETING PHILOSOPHY */}
      <AboutPhilosophy />

      {/* 08. WHY PARTNER WITH US */}
      <AboutWhyChooseUs />

      {/* 09. FREQUENTLY ASKED QUESTIONS */}
      <AboutFAQ />

      {/* 10. FINAL CTA */}
      <AboutCTA />

    </main>
  );
}
