import ServicesHero from "../sections/services/ServicesHero";
import ServicesOverview from "../sections/services/ServicesOverview";
import ServicesMarketing from "../sections/services/ServicesMarketing";
import ServicesTechnology from "../sections/services/ServicesTechnology";
import ServciesCreative from "../sections/services/ServicesCreative";
import ServicesWhyChooseUs from "../sections/services/ServicesWhyChooseUs";
import ServicesFAQ from "../sections/services/ServicesFAQ";
import ServicesCTA from "../sections/services/ServicesCTA";

export default function Services() {
  return (
    <main id="services">

      {/* 01. Hero Section */}
      <ServicesHero />

      {/* 02. Services Overview */}
      <ServicesOverview />

      {/* 03. Digital Marketing Services */}
      <ServicesMarketing />

      {/* 04. Web & Technology Services */}
      <ServicesTechnology />

      {/* 05. Creative & Branding Services */}
      <ServciesCreative />

      {/* 06. Our Working Process */}

      {/* 07. Industries We Serve */}

      {/* 08. Why Choose Us */}
      <ServicesWhyChooseUs />

      {/* 09. Frequently Asked Questions */}
      <ServicesFAQ />

      {/* 10. Final CTA */}
      <ServicesCTA />

    </main>
  );
}
