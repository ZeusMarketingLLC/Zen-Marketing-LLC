import { useState } from "react";
import GoogleMap from "../ui/GoogleMap";
// import GoogleReviews from "../ui/GoogleReviews";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
} from "lucide-react";

import { Link } from "react-router-dom";

/* =====================================================
   CONFIGURATION
===================================================== */

const contactInfo = {
  phone: "+1234567890",
  email: "mail@exmaple.com",
  address: "United States of America",
};

const socialLinks = [
  { name: "Facebook", url: "", icon: "facebook" },
  { name: "Instagram", url: "", icon: "instagram" },
  { name: "LinkedIn", url: "", icon: "linkedin" },
  { name: "YouTube", url: "", icon: "youtube" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  {
    label: "Search Engine Optimization",
    href: "/services",
  },
  {
    label: "Google Ads Management",
    href: "/services",
  },
  {
    label: "Social Media Marketing",
    href: "/services",
  },
  {
    label: "Website Development",
    href: "/services",
  },
  {
    label: "Local SEO",
    href: "/services",
  },
  {
    label: "Digital Strategy",
    href: "/services",
  },
];

/* =====================================================
   SOCIAL SVG ICONS
===================================================== */

function SocialIcon({ name, size = 18 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "facebook":
      return (
        <svg {...props}>
          <path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5v4h3v7h4v-7h3l.5-4H12V7.5c0-.4.2-.5.5-.5H15V3Z" />
        </svg>
      );

    case "instagram":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="0.8"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );

    case "linkedin":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7.5 10v7" />
          <path d="M7.5 7h.01" />
          <path d="M11 17v-7" />
          <path d="M11 13a3 3 0 0 1 6 0v4" />
        </svg>
      );

    case "youtube":
      return (
        <svg {...props}>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="m10 9 5 3-5 3V9Z" />
        </svg>
      );

    default:
      return null;
  }
}

/* =====================================================
   FOOTER LINK
===================================================== */

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="
        group inline-flex
        min-h-8 items-center
        justify-between gap-3

        rounded-full
        px-3 py-1.5

        text-[13px] font-medium
        leading-5
        text-[var(--muted)]

        transition-all duration-300

        hover:bg-[#171717]
        hover:text-white

        dark:hover:bg-[var(--zen-gold)]
        dark:hover:text-[#171717]

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[var(--zen-gold)]
      "
    >
      <span>{children}</span>

      <ArrowUpRight
        size={13}
        aria-hidden="true"
        className="
          shrink-0
          -translate-x-1
          opacity-0

          transition-all duration-300

          group-hover:translate-x-0
          group-hover:-translate-y-0.5
          group-hover:opacity-100

          group-focus-visible:opacity-100
        "
      />
    </Link>
  );
}

/* =====================================================
   SOCIAL BUTTON
===================================================== */

function SocialButton({ social, reduceMotion }) {
  const hasLink = Boolean(social.url?.trim());

  const buttonClass = `
    group relative inline-flex
    h-11 w-11 shrink-0

    items-center justify-center
    rounded-full

    border border-[var(--border-color)]
    bg-[var(--surface)]
    text-[var(--foreground)]

    transition-all duration-300

    hover:border-[#171717]
    hover:bg-[#171717]
    hover:text-white

    dark:hover:border-[var(--zen-gold)]
    dark:hover:bg-[var(--zen-gold)]
    dark:hover:text-[#171717]

    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[var(--zen-gold)]
  `;

  const animation = {
    whileHover: reduceMotion
      ? undefined
      : { scale: 1.08, y: -3 },

    whileTap: reduceMotion
      ? undefined
      : { scale: 0.94 },
  };

  if (!hasLink) {
    return (
      <motion.span
        title={`${social.name} coming soon`}
        aria-label={`${social.name} coming soon`}
        className={buttonClass}
        {...animation}
      >
        <SocialIcon name={social.icon} />
      </motion.span>
    );
  }

  return (
    <motion.a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit Zen Marketing LLC on ${social.name}`}
      className={`${buttonClass} cursor-pointer`}
      {...animation}
    >
      <SocialIcon name={social.icon} />
    </motion.a>
  );
}

/* =====================================================
   FOOTER HEADING
===================================================== */

function FooterHeading({ children }) {
  return (
    <h3
      className="
        mb-4 text-[14px]
        font-bold tracking-tight
        text-[var(--foreground)]
      "
    >
      {children}
    </h3>
  );
}

/* =====================================================
   CONTACT ITEM
===================================================== */

function ContactItem({
  href,
  icon: Icon,
  label,
  value,
  external = false,
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="
        group flex items-center gap-3

        rounded-2xl
        px-3 py-2

        transition-all duration-300

        hover:bg-[#171717]
        hover:text-white

        dark:hover:bg-[var(--zen-gold)]
        dark:hover:text-[#171717]

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[var(--zen-gold)]
      "
    >
      <span
        className="
          flex h-9 w-9 shrink-0
          items-center justify-center

          rounded-full
          border border-[var(--border-color)]

          bg-[var(--surface)]
          text-[var(--zen-gold)]

          transition-all duration-300

          group-hover:border-white/20
          group-hover:bg-white/10
          group-hover:text-white

          dark:group-hover:border-black/10
          dark:group-hover:bg-black/10
          dark:group-hover:text-[#171717]
        "
      >
        <Icon size={16} aria-hidden="true" />
      </span>

      <span className="min-w-0">
        <span
          className="
            block text-[11px]
            text-[var(--muted)]

            transition-colors duration-300

            group-hover:text-white/70
            dark:group-hover:text-[#171717]/70
          "
        >
          {label}
        </span>

        <span
          className="
            block break-words

            text-[13px] font-medium
            leading-5

            text-[var(--foreground)]

            transition-colors duration-300

            group-hover:text-white
            dark:group-hover:text-[#171717]
          "
        >
          {value}
        </span>
      </span>
    </a>
  );
}

/* =====================================================
   MOBILE ANIMATED ACCORDION
===================================================== */

function MobileFooterAccordion({
  title,
  id,
  activeAccordion,
  setActiveAccordion,
  children,
}) {
  const reduceMotion = useReducedMotion();

  const isOpen = activeAccordion === id;

  const toggleAccordion = () => {
    setActiveAccordion((current) =>
      current === id ? null : id
    );
  };

  return (
    <div
      className={`
        overflow-hidden rounded-[17px]

        border border-[var(--border-color)]
        bg-[var(--surface)]

        transition-all duration-300

        ${
          isOpen
            ? "shadow-[0_8px_30px_rgba(169,135,67,0.06)]"
            : ""
        }
      `}
    >
      {/* ACCORDION TRIGGER */}
      <button
        type="button"
        onClick={toggleAccordion}
        aria-expanded={isOpen}
        aria-controls={`footer-panel-${id}`}
        id={`footer-trigger-${id}`}
        className="
          flex w-full cursor-pointer
          items-center justify-between

          px-4 py-4

          text-left
          text-[14px] font-bold

          text-[var(--foreground)]

          focus-visible:outline-2
          focus-visible:outline-offset-[-3px]
          focus-visible:outline-[var(--zen-gold)]
        "
      >
        <span>{title}</span>

        <motion.span
          animate={{
            rotate: isOpen ? 180 : 0,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className="
            flex h-6 w-6
            items-center justify-center

            text-[var(--zen-gold)]
          "
        >
          <ChevronDown
            size={17}
            strokeWidth={2}
            aria-hidden="true"
          />
        </motion.span>
      </button>

      {/* ANIMATED CONTENT */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key={`footer-accordion-${id}`}
            id={`footer-panel-${id}`}
            role="region"
            aria-labelledby={`footer-trigger-${id}`}
            initial={
              reduceMotion
                ? false
                : {
                    height: 0,
                    opacity: 0,
                  }
            }
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={
              reduceMotion
                ? {
                    height: 0,
                    opacity: 0,
                    transition: { duration: 0 },
                  }
                : {
                    height: 0,
                    opacity: 0,
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    height: {
                      duration: 0.48,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: {
                      duration: 0.28,
                    },
                  }
            }
            className="overflow-hidden"
          >
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                      y: -12,
                      opacity: 0,
                    }
              }
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={
                reduceMotion
                  ? {
                      opacity: 0,
                      transition: { duration: 0 },
                    }
                  : {
                      y: -8,
                      opacity: 0,
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="px-3 pb-3"
            >
              {children}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* =====================================================
   FOOTER COMPONENT
===================================================== */

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const [activeAccordion, setActiveAccordion] =
    useState("quick");

  const currentYear = new Date().getFullYear();

  const phoneHref = `tel:${contactInfo.phone.replace(
    /[^\d+]/g,
    ""
  )}`;

  const emailHref = `mailto:${contactInfo.email}`;

  const mapsHref =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      contactInfo.address
    )}`;

  return (
    <footer
      className="
        relative isolate
        w-full overflow-hidden

        bg-[var(--background)]
        text-[var(--foreground)]

        transition-colors duration-300
      "
    >
      {/* GOOGLE REVIEWS — PENDING */}
      {/* <GoogleReviews /> */}

      {/* GOOGLE MAP */}
      <GoogleMap />

      {/* BACKGROUND GLOW */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -left-24 top-0

          h-[350px] w-[350px]
          rounded-full

          bg-[var(--zen-gold-soft)]

          opacity-50 blur-[110px]
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative mx-auto
          w-full max-w-[1350px]

          px-5 pt-4 pb-5

          sm:px-8 sm:pt-5 sm:pb-6

          lg:px-12 lg:pt-6 lg:pb-7
        "
      >
        {/* =====================================
            DESKTOP FOOTER NAVIGATION
        ===================================== */}

        <div
          className="
            hidden gap-10

            md:grid md:grid-cols-2

            lg:grid-cols-4
            lg:gap-8
          "
        >
          {/* BRAND */}
          <div>
            <Link
              to="/"
              className="
                inline-flex items-center
                rounded-lg

                focus-visible:outline-2
                focus-visible:outline-[var(--zen-gold)]
              "
            >
              <span
                className="
                  text-[20px] font-bold
                  tracking-tight
                  text-[var(--foreground)]
                "
              >
                ZEN{" "}

                <span className="text-[var(--zen-gold)]">
                  MARKETING
                </span>
              </span>
            </Link>

            <p
              className="
                mt-4 max-w-[290px]

                text-[13px] leading-6
                text-[var(--muted)]
              "
            >
              Creative thinking. Digital strategy.
              Marketing solutions that help
              businesses connect with their
              customers.
            </p>

            <Link
              to="/contact"
              className="
                group mt-5 inline-flex
                items-center gap-2

                text-[13px] font-semibold
                text-[var(--zen-gold)]

                transition-all duration-300
                hover:gap-3
              "
            >
              Let's Talk

              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* QUICK LINKS */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>

            <nav aria-label="Footer quick links">
              <ul className="flex flex-col items-start gap-0.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <FooterLink to={link.href}>
                      {link.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* SERVICES */}
          <div>
            <FooterHeading>Our Services</FooterHeading>

            <nav aria-label="Footer services">
              <ul className="flex flex-col items-start gap-0.5">
                {serviceLinks.map((service) => (
                  <li key={service.label}>
                    <FooterLink to={service.href}>
                      {service.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              to="/services"
              className="
                group mt-3 inline-flex
                items-center gap-2

                text-[12px] font-semibold
                text-[var(--zen-gold)]

                transition-all duration-300
                hover:gap-3
              "
            >
              View All Services

              <ArrowRight
                size={15}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* CONTACT */}
          <div>
            <FooterHeading>Get in Touch</FooterHeading>

            <div className="flex flex-col gap-2">
              <ContactItem
                href={phoneHref}
                icon={Phone}
                label="Phone"
                value={contactInfo.phone}
              />

              <ContactItem
                href={emailHref}
                icon={Mail}
                label="Email"
                value={contactInfo.email}
              />

              <ContactItem
                href={mapsHref}
                icon={MapPin}
                label="Office Address"
                value={contactInfo.address}
                external
              />
            </div>

            {/* DESKTOP SOCIAL */}
            <div className="mt-6">
              <h4
                className="
                  mb-4 text-[13px]
                  font-bold
                  text-[var(--foreground)]
                "
              >
                Follow Us
              </h4>

              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <SocialButton
                    key={social.name}
                    social={social}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =====================================
            MOBILE FOOTER ACCORDIONS
        ===================================== */}

        <div className="md:hidden">

          <div className="flex flex-col gap-3">

            {/* QUICK LINKS */}
            <MobileFooterAccordion
              id="quick"
              title="Quick Links"
              activeAccordion={activeAccordion}
              setActiveAccordion={setActiveAccordion}
            >
              <nav aria-label="Mobile footer quick links">
                <div className="grid grid-cols-2 gap-1">
                  {quickLinks.map((link) => (
                    <FooterLink
                      key={link.href}
                      to={link.href}
                    >
                      {link.label}
                    </FooterLink>
                  ))}
                </div>
              </nav>
            </MobileFooterAccordion>

            {/* SERVICES */}
            <MobileFooterAccordion
              id="services"
              title="Our Services"
              activeAccordion={activeAccordion}
              setActiveAccordion={setActiveAccordion}
            >
              <nav aria-label="Mobile footer services">

                <div className="flex flex-col gap-1">
                  {serviceLinks.map((service) => (
                    <FooterLink
                      key={service.label}
                      to={service.href}
                    >
                      {service.label}
                    </FooterLink>
                  ))}

                  <Link
                    to="/services"
                    className="
                      group mt-2 inline-flex
                      items-center gap-2

                      rounded-full px-3 py-2

                      text-[12px] font-semibold
                      text-[var(--zen-gold)]

                      transition-all duration-300
                      hover:gap-3
                    "
                  >
                    View All Services

                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                    />
                  </Link>
                </div>

              </nav>
            </MobileFooterAccordion>

            {/* GET IN TOUCH */}
            <MobileFooterAccordion
              id="contact"
              title="Get in Touch"
              activeAccordion={activeAccordion}
              setActiveAccordion={setActiveAccordion}
            >
              <div className="flex flex-col gap-1">

                <ContactItem
                  href={phoneHref}
                  icon={Phone}
                  label="Phone"
                  value={contactInfo.phone}
                />

                <ContactItem
                  href={emailHref}
                  icon={Mail}
                  label="Email"
                  value={contactInfo.email}
                />

                <ContactItem
                  href={mapsHref}
                  icon={MapPin}
                  label="Office Address"
                  value={contactInfo.address}
                  external
                />

              </div>
            </MobileFooterAccordion>

          </div>

          {/* MOBILE SOCIAL ICONS */}
          <div className="mt-8 text-center">
            <h4
              className="
                mb-4 text-[13px]
                font-bold
                text-[var(--foreground)]
              "
            >
              Follow Us
            </h4>

            <div className="flex flex-wrap justify-center gap-3">
              {socialLinks.map((social) => (
                <SocialButton
                  key={social.name}
                  social={social}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          </div>

        </div>

        {/* =====================================
            BOTTOM COPYRIGHT BAR
        ===================================== */}

        <div
          className="
            mt-10 flex flex-col
            items-center justify-between

            gap-4

            border-t border-[var(--border-color)]
            pt-5

            text-center

            sm:flex-row
            sm:text-left

            lg:mt-12
          "
        >
          <p className="text-[12px] text-[var(--muted)]">
            © {currentYear}{" "}

            <span
              className="
                font-bold
                text-[#171717]

                dark:text-[var(--zen-gold)]

                transition-colors duration-300
              "
            >
              Zen Marketing LLC
            </span>

            . All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <span className="text-[12px] text-[var(--muted)]">
              Privacy Policy
            </span>

            <span className="text-[12px] text-[var(--muted)]">
              Terms & Conditions
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}