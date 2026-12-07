
import ContactHero from "../sections/contact/ContactHero";
import ContactInfo from "../sections/contact/ContactInfo";
import ContactForm from "../sections/contact/ContactForm";
import ContactConnect from "../sections/contact/ContactConnect";

export default function Contact() {
  return (
    <main id="contact" className="contact-page">

      {/* 01. Hero Section */}
      <ContactHero />

      {/* 02. Contact Information */}
      <ContactInfo />

      {/* 03. Project Inquiry Form */}
      <ContactForm />

      {/* 04. Connect With Us */}
      <ContactConnect />

      {/* 05. Google Map */}

    </main>
  );
}
