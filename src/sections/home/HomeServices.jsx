
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Search,
  MousePointerClick,
  Share2,
  Monitor,
  MapPin,
  Target,
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
} from "lucide-react";

/* ========================================
   HOME SERVICES CONFIGURATION
======================================== */

const ease = [0.22, 1, 0.36, 1];

const services = [
  {
    id: "seo",
    title: "Search Engine Optimization",
    description:
      "Build stronger organic visibility and reach customers searching for your products and services.",
    Icon: Search,
    href: "/services#seo",
  },
  {
    id: "google-ads",
    title: "Google Ads Management",
    description:
      "Reach potential customers with focused advertising campaigns that turn clicks into business opportunities.",
    Icon: MousePointerClick,
    href: "/services#google-ads",
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    description:
      "Build meaningful connections with your audience through creative content and targeted social media campaigns.",
    Icon: Share2,
    href: "/services#social-media",
  },
  {
    id: "web-development",
    title: "Website Development",
    description:
      "Build a fast and responsive website that reflects your brand and turns visitors into customers.",
    Icon: Monitor,
    href: "/services#web-development",
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description:
      "Strengthen your local search presence and connect with customers across your business service areas.",
    Icon: MapPin,
    href: "/services#local-seo",
  },
  {
    id: "strategy",
    title: "Digital Strategy",
    description:
      "Bring your marketing channels together with a clear plan focused on your business goals.",
    Icon: Target,
    href: "/services#strategy",
  },
];

/* ========================================
   HOME SERVICES SECTION
======================================== */

export default function HomeServices() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="home-services-heading"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[var(--background)]
        py-16 sm:py-20 lg:py-24
        text-[var(--foreground)]
        transition-colors duration-300
      "
    >
      {/* ========================================
          SUBTLE BACKGROUND DECORATION
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -left-40 -top-40
          h-[380px] w-[380px]
          rounded-full
          bg-[var(--zen-gold-soft)]
          opacity-35 blur-[120px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-40 -right-40
          h-[380px] w-[380px]
          rounded-full
          bg-[var(--zen-gold-soft)]
          opacity-35 blur-[120px]
        "
      />

      {/* Top Left Decorative Curves */}

      <svg
        aria-hidden="true"
        viewBox="0 0 300 300"
        className="
          pointer-events-none absolute
          -left-24 -top-24
          h-[300px] w-[300px]
          fill-none
          text-[var(--zen-gold)]
          opacity-20
        "
      >
        {[150, 190, 230].map((radius) => (
          <circle
            key={radius}
            cx="0"
            cy="0"
            r={radius}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Bottom Right Decorative Curves */}

      <svg
        aria-hidden="true"
        viewBox="0 0 300 300"
        className="
          pointer-events-none absolute
          -bottom-24 -right-24
          h-[300px] w-[300px]
          rotate-180 fill-none
          text-[var(--zen-gold)]
          opacity-20
        "
      >
        {[150, 190, 230].map((radius) => (
          <circle
            key={radius}
            cx="0"
            cy="0"
            r={radius}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* ========================================
          MAIN CONTAINER
      ======================================== */}

      <div
        className="
          relative z-10 mx-auto
          w-full max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        {/* ========================================
            SECTION HEADING
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.75,
            ease,
          }}
          className="
            mx-auto mb-10
            max-w-[800px]
            text-center
            sm:mb-14
          "
        >
          {/* Eyebrow */}

          <div
            className="
              mb-5 flex items-center
              justify-center gap-4
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-8
                bg-[var(--zen-gold)]
                sm:w-12
              "
            />

            <span
              className="
                text-[10px]
                font-bold uppercase
                tracking-[0.28em]
                text-[var(--zen-gold)]
                sm:text-[11px]
              "
            >
              Our Services
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-8
                bg-[var(--zen-gold)]
                sm:w-12
              "
            />
          </div>

          {/* Main Heading */}

          <h2
            id="home-services-heading"
            className="
              text-[22px]
              font-semibold
              leading-[1.3]
              tracking-tight
              sm:text-[26px]
              lg:text-[30px]
            "
          >
            Complete{" "}
            <span className="text-[var(--zen-gold)]">
              Digital Marketing
            </span>{" "}
            Solutions
          </h2>

          {/* Section Description */}

          <p
            className="
              mx-auto mt-4
              max-w-[620px]
              text-[13px]
              leading-[1.8]
              text-[var(--muted)]
              sm:text-[14px]
              lg:text-[15px]
            "
          >
            Reach the right audience and build a stronger
            online presence with marketing services focused
            on your business growth.
          </p>
        </motion.div>

        {/* ========================================
            SERVICES GRID
        ======================================== */}

        <div
          className="
            grid grid-cols-1
            gap-4
            sm:grid-cols-2 sm:gap-5
            lg:grid-cols-3 lg:gap-6
          "
        >
          {services.map((service, index) => {
            const { id, title, description, Icon, href } =
              service;

            return (
              <motion.article
                key={id}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 30,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.65,
                  delay: reduceMotion ? 0 : index * 0.07,
                  ease,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="
                  group relative isolate
                  flex h-full flex-col
                  overflow-hidden
                  rounded-[22px]
                  border border-[var(--border-color)]
                  bg-[var(--surface)]
                  p-5
                  shadow-[0_8px_30px_rgba(0,0,0,0.025)]
                  transition-[border-color,box-shadow]
                  duration-300
                  hover:border-[var(--zen-gold)]
                  hover:shadow-[0_12px_35px_rgba(169,135,67,0.09)]
                  sm:p-6
                  lg:p-7
                  dark:shadow-none
                  dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.2)]
                "
              >
                {/* Subtle Card Accent */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -right-20 -top-20
                    h-44 w-44
                    rounded-full
                    bg-[var(--zen-gold-soft)]
                    opacity-0 blur-[50px]
                    transition-opacity duration-500
                    group-hover:opacity-60
                  "
                />

                {/* Card Content */}

                <div
                  className="
                    relative z-10
                    flex items-start gap-4
                  "
                >
                  {/* Service Icon */}

                  <div
                    className="
                      flex h-[54px] w-[54px]
                      shrink-0 items-center
                      justify-center
                      rounded-[15px]
                      border border-transparent
                      bg-[var(--zen-gold-soft)]
                      text-[var(--zen-gold)]
                      transition-[background-color,border-color]
                      duration-300
                      group-hover:border-[var(--zen-gold)]
                      sm:h-[60px] sm:w-[60px]
                    "
                  >
                    <Icon
                      size={27}
                      strokeWidth={1.65}
                      aria-hidden="true"
                      className="
                        transition-transform duration-300
                        motion-safe:group-hover:scale-110
                      "
                    />
                  </div>

                  {/* Service Text */}

                  <div className="min-w-0 flex-1 text-left">
                    <h3
                      className="
                        text-[16px]
                        font-semibold
                        leading-[1.4]
                        text-[var(--foreground)]
                        sm:text-[17px]
                        lg:text-[18px]
                      "
                    >
                      {title}
                    </h3>

                    <p
                      className="
                        mt-2
                        text-[12px]
                        leading-[1.75]
                        text-[var(--muted)]
                        sm:text-[13px]
                        lg:text-[14px]
                      "
                    >
                      {description}
                    </p>
                  </div>
                </div>

                {/* ========================================
                    CARD FOOTER
                ======================================== */}

                <div
                  className="
                    relative z-10
                    mt-auto flex
                    items-center justify-end
                    pt-6
                  "
                >
                  <Link
                    to={href}
                    aria-label={`Learn more about ${title}`}
                    className="
                      group/link
                      inline-flex items-center
                      gap-3
                      rounded-full
                      text-[12px]
                      font-semibold
                      text-[var(--foreground)]
                      transition-colors duration-300
                      hover:text-[var(--zen-gold)]
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-[var(--zen-gold)]
                      sm:text-[13px]
                    "
                  >
                    <span>Learn More</span>

                    <span
                      className="
                        flex h-9 w-9
                        shrink-0 items-center
                        justify-center
                        rounded-full
                        border border-[var(--border-color)]
                        bg-[var(--background)]
                        text-[var(--zen-gold)]
                        transition-colors duration-300
                        group-hover/link:border-[var(--zen-gold)]
                        group-hover/link:bg-[var(--zen-gold)]
                        group-hover/link:text-[#111111]
                        sm:h-10 sm:w-10
                      "
                    >
                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="
                          transition-transform duration-300
                          motion-safe:group-hover/link:translate-x-0.5
                          motion-safe:group-hover/link:-translate-y-0.5
                        "
                      />
                    </span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ========================================
            SERVICES CTA BUTTONS
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease,
          }}
          className="
            mt-10 flex
            flex-wrap items-center
            justify-center gap-3
            sm:mt-12 sm:gap-4
          "
        >
          {/* Primary CTA */}

          <Link
            to="/services"
            className="
              group inline-flex
              min-h-12 items-center
              justify-center gap-3
              whitespace-nowrap
              rounded-full
              bg-[#171717]
              px-5 py-3
              text-[12px]
              font-semibold text-white
              shadow-[0_10px_25px_rgba(0,0,0,0.1)]
              transition-all duration-300
              motion-safe:hover:-translate-y-1
              hover:shadow-[0_15px_35px_rgba(0,0,0,0.15)]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[var(--zen-gold)]
              dark:bg-[var(--zen-gold)]
              dark:text-[#111111]
              sm:gap-5 sm:px-7 sm:text-[14px]
            "
          >
            View All Services

            <ArrowRight
              size={17}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-1
              "
            />
          </Link>

          {/* Secondary CTA */}

          <Link
            to="/contact"
            className="
              group inline-flex
              min-h-12 items-center
              justify-center gap-3
              whitespace-nowrap
              rounded-full
              border border-[var(--zen-gold)]
              bg-transparent
              px-5 py-3
              text-[12px]
              font-semibold
              text-[var(--foreground)]
              transition-all duration-300
              motion-safe:hover:-translate-y-1
              hover:bg-[var(--zen-gold-soft)]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[var(--zen-gold)]
              sm:px-7 sm:text-[14px]
            "
          >
            <CalendarDays
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="text-[var(--zen-gold)]"
            />

            Get a Free Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
