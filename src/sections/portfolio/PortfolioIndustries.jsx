
import { motion, useReducedMotion } from "motion/react";

import {
  Hotel,
  House,
  Building2,
  ShoppingBag,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   INDUSTRY DATA
======================================== */

const industries = [
  {
    id: "02",
    title: "Hospitality & Tourism",
    description:
      "Hotels, resorts and travel businesses.",
    icon: Hotel,
  },
  {
    id: "03",
    title: "Home Services",
    description:
      "Plumbing, roofing, cleaning and property maintenance.",
    icon: House,
  },
  {
    id: "04",
    title: "Real Estate",
    description:
      "Property businesses, real estate agents and developers.",
    icon: Building2,
  },
  {
    id: "05",
    title: "Retail & Ecommerce",
    description:
      "Online stores, retail businesses and consumer brands.",
    icon: ShoppingBag,
  },
];

/* ========================================
   TRANSPORTATION SVG ARTWORK
======================================== */

function TransportationArtwork() {
  return (
    <svg
      viewBox="0 0 170 105"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Decorative Background Orbits */}

      <ellipse
        cx="85"
        cy="53"
        rx="76"
        ry="36"
        opacity=".15"
      />

      <ellipse
        cx="85"
        cy="53"
        rx="63"
        ry="45"
        opacity=".12"
      />

      <ellipse
        cx="85"
        cy="53"
        rx="76"
        ry="29"
        transform="rotate(-25 85 53)"
        opacity=".1"
      />

      {/* Vehicle Body */}

      <path
        d="M20 68L29 51L47 46L63 25H113L137 49L151 56V76H20Z"
        fill="currentColor"
        fillOpacity=".1"
      />

      {/* Vehicle Windows */}

      <path
        d="M52 46L68 30H91V46Z"
        fill="var(--industry-art-panel)"
      />

      <path
        d="M98 30H110L130 46H98Z"
        fill="var(--industry-art-panel)"
      />

      {/* Vehicle Details */}

      <path d="M32 59H43M126 59H145" />
      <path d="M20 68H151M85 49V68" />
      <path d="M92 55H103M63 55H73" />

      {/* Wheels */}

      <circle
        cx="48"
        cy="76"
        r="13"
        fill="var(--industry-art-panel)"
      />

      <circle
        cx="126"
        cy="76"
        r="13"
        fill="var(--industry-art-panel)"
      />

      <circle cx="48" cy="76" r="6" />
      <circle cx="126" cy="76" r="6" />

      <circle
        cx="48"
        cy="76"
        r="2"
        fill="currentColor"
      />

      <circle
        cx="126"
        cy="76"
        r="2"
        fill="currentColor"
      />

      {/* Ground Line */}

      <path
        d="M14 92H156"
        strokeOpacity=".2"
        strokeDasharray="4 5"
      />

      {/* Decorative Points */}

      <circle
        cx="9"
        cy="53"
        r="2"
        fill="currentColor"
      />

      <circle
        cx="161"
        cy="53"
        r="2"
        fill="currentColor"
      />
    </svg>
  );
}

/* ========================================
   REUSABLE REVEAL ANIMATION
======================================== */

function getReveal(reduceMotion, delay = 0) {
  return {
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 12,
    },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
      amount: 0.15,
    },
    transition: {
      duration: reduceMotion ? 0 : 0.5,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  };
}

/* ========================================
   FEATURED TRANSPORTATION CARD
======================================== */

function TransportationCard({ reduceMotion }) {
  return (
    <motion.article
      {...getReveal(reduceMotion, 0.05)}
      className="
        group relative isolate
        grid min-w-0
        grid-cols-[1.15fr_0.85fr]
        items-center
        gap-3 sm:gap-4

        col-span-full
        md:col-span-2

        overflow-hidden
        rounded-[16px]
        sm:rounded-[18px]

        border border-[var(--border-color)]

        bg-[#f4f1e9]
        dark:bg-[#19191f]

        [--industry-art-panel:#fffdf8]
        dark:[--industry-art-panel:#292932]

        p-3 sm:p-4 lg:p-5

        transition-colors duration-300
        hover:border-[var(--zen-gold)]
      "
    >
      {/* Adaptive Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_right,var(--zen-gold-soft),transparent_75%)]
        "
      />

      {/* Transportation Information */}

      <div className="relative min-w-0">

        <div
          className="
            flex items-center gap-2
            text-[var(--zen-gold)]
          "
        >
          <span
            className="
              text-[10px] sm:text-[11px]
              font-medium tracking-widest
            "
          >
            01
          </span>

          <span
            aria-hidden="true"
            className="
              h-px w-7
              bg-[var(--zen-gold)]
            "
          />
        </div>

        <h3
          className="
            mt-3
            text-[15px]
            sm:text-[16px]
            lg:text-[17px]
            font-semibold
            leading-[1.4]
            text-[var(--foreground)]
          "
        >
          Transportation
        </h3>

        <p
          className="
            mt-2
            max-w-[320px]
            text-[13px]
            lg:text-[14px]
            leading-[1.75]
            text-[var(--muted)]
          "
        >
          Limousine companies, airport transfers
          and private transportation.
        </p>
      </div>

      {/* Transportation Artwork */}

      <div
        className="
          relative min-w-0
          h-[105px]
          sm:h-[125px]
          lg:h-[145px]

          text-[var(--zen-gold)]

          transition-transform duration-500
          motion-safe:group-hover:-translate-y-1
          motion-safe:group-hover:scale-[1.04]
        "
      >
        <TransportationArtwork />
      </div>
    </motion.article>
  );
}

/* ========================================
   STANDARD INDUSTRY CARD
======================================== */

function IndustryCard({
  industry,
  index,
  reduceMotion,
}) {
  const Icon = industry.icon;

  return (
    <motion.article
      {...getReveal(
        reduceMotion,
        0.1 + index * 0.06
      )}
      className="
        group relative isolate
        flex min-w-0
        flex-col

        overflow-hidden
        rounded-[16px]
        sm:rounded-[18px]

        border border-[var(--border-color)]
        bg-[var(--surface)]

        p-3 sm:p-4 lg:p-5

        transition-colors duration-300
        hover:border-[var(--zen-gold)]
      "
    >
      {/* Subtle Hover Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10

          bg-[radial-gradient(ellipse_at_top_right,var(--zen-gold-soft),transparent_75%)]

          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* Industry Number & Icon */}

      <div
        className="
          flex items-start
          justify-between gap-3
        "
      >
        <span
          className="
            text-[10px] sm:text-[11px]
            font-medium tracking-widest
            text-[var(--zen-gold)]
          "
        >
          {industry.id}
        </span>

        <div
          className="
            flex h-9 w-9
            sm:h-10 sm:w-10

            shrink-0
            items-center justify-center

            rounded-xl

            bg-[var(--zen-gold-soft)]
            text-[var(--zen-gold)]

            transition-transform duration-500
            motion-safe:group-hover:-translate-y-1
            motion-safe:group-hover:rotate-3
          "
        >
          <Icon
            size={22}
            strokeWidth={1.4}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Industry Title */}

      <h3
        className="
          mt-3
          text-[15px]
          sm:text-[16px]
          lg:text-[17px]
          font-semibold
          leading-[1.4]
          text-[var(--foreground)]
        "
      >
        {industry.title}
      </h3>

      {/* Industry Description */}

      <p
        className="
          mt-2
          text-[13px]
          lg:text-[14px]
          leading-[1.75]
          text-[var(--muted)]
        "
      >
        {industry.description}
      </p>
    </motion.article>
  );
}

/* ========================================
   PROFESSIONAL SERVICES WIDE CARD
======================================== */

function ProfessionalCard({ reduceMotion }) {
  return (
    <motion.article
      {...getReveal(reduceMotion, 0.25)}
      className="
        group relative isolate
        col-span-full

        overflow-hidden
        rounded-[16px]
        sm:rounded-[18px]

        border border-[var(--border-color)]

        bg-[#f4f1e9]
        dark:bg-[#19191f]

        p-3 sm:p-4 lg:p-5

        transition-colors duration-300
        hover:border-[var(--zen-gold)]
      "
    >
      {/* Adaptive Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10

          bg-[radial-gradient(ellipse_at_right,var(--zen-gold-soft),transparent_75%)]
        "
      />

      <div
        className="
          relative flex items-center
          gap-3 sm:gap-4 lg:gap-5
        "
      >
        {/* Industry Icon */}

        <div
          className="
            flex h-11 w-11
            sm:h-12 sm:w-12
            lg:h-14 lg:w-14

            shrink-0
            items-center justify-center

            rounded-xl

            border border-[var(--zen-gold)]/20
            bg-[var(--zen-gold-soft)]
            text-[var(--zen-gold)]

            transition-transform duration-500
            motion-safe:group-hover:-translate-y-1
          "
        >
          <BriefcaseBusiness
            size={25}
            strokeWidth={1.4}
            aria-hidden="true"
          />
        </div>

        {/* Professional Services Content */}

        <div className="min-w-0 flex-1">

          <span
            className="
              text-[9px] sm:text-[10px]
              lg:text-[11px]

              font-medium uppercase
              tracking-[0.12em]
              text-[var(--zen-gold)]
            "
          >
            06 — Professional Expertise
          </span>

          <h3
            className="
              mt-1
              text-[15px]
              sm:text-[16px]
              lg:text-[17px]
              font-semibold
              leading-[1.4]
              text-[var(--foreground)]
            "
          >
            Professional Services
          </h3>

          <p
            className="
              mt-1.5
              text-[13px]
              lg:text-[14px]
              leading-[1.75]
              text-[var(--muted)]
            "
          >
            Consultants, agencies and professional
            businesses.
          </p>
        </div>

        {/* Decorative Arrow */}

        <div
          aria-hidden="true"
          className="
            hidden sm:flex
            h-9 w-9 shrink-0

            items-center justify-center
            rounded-full

            border border-[var(--zen-gold)]/30
            text-[var(--zen-gold)]

            transition-colors duration-300
            group-hover:bg-[var(--zen-gold-soft)]
          "
        >
          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
            className="
              transition-transform duration-300
              motion-safe:group-hover:translate-x-0.5
              motion-safe:group-hover:-translate-y-0.5
            "
          />
        </div>
      </div>
    </motion.article>
  );
}

/* ========================================
   MAIN PORTFOLIO INDUSTRIES SECTION
======================================== */

export default function PortfolioIndustries() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="portfolio-industries"
      aria-labelledby="portfolio-industries-heading"
      className="
        zen-section relative
        w-full overflow-hidden
        scroll-mt-28

        bg-[var(--background)]
        text-[var(--foreground)]

        py-6! sm:py-7! lg:py-8!
      "
    >
      <div
        className="
          mx-auto w-full
          max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        {/* ==================================
            SECTION HEADER
        ================================== */}

        <motion.header
          {...getReveal(reduceMotion)}
          className="
            mb-4 sm:mb-5

            flex flex-col gap-2
            sm:flex-row
            sm:items-end
            sm:justify-between
            sm:gap-6
          "
        >
          <div>

            {/* Eyebrow */}

            <div
              className="
                mb-2.5
                flex items-center gap-2.5
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-2 w-2 shrink-0
                  rounded-full
                  bg-[var(--zen-gold)]
                "
              />

              <span
                className="
                  text-[10px] sm:text-[11px]
                  font-medium uppercase
                  tracking-[0.16em]
                  text-[var(--zen-gold)]
                "
              >
                Expertise Across Industries
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Main Section Heading */}

            <h2
              id="portfolio-industries-heading"
              className="
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]

                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
              "
            >
              Different Industries.

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                One Creative Approach.
              </span>
            </h2>
          </div>

          {/* Section Description */}

          <p
            className="
              max-w-[350px]

              text-[13px]
              lg:text-[14px]
              leading-[1.75]
              text-[var(--muted)]

              sm:text-right
            "
          >
            Every industry brings different
            challenges and opportunities.
          </p>
        </motion.header>

        {/* ==================================
            INDUSTRY BENTO GRID
        ================================== */}

        <div
          className="
            grid grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3

            items-stretch
            gap-3 sm:gap-4
          "
        >
          {/* 01. Featured Transportation */}

          <TransportationCard
            reduceMotion={reduceMotion}
          />

          {/* 02–05. Standard Industries */}

          {industries.map((industry, index) => (
            <IndustryCard
              key={industry.id}
              industry={industry}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}

          {/* 06. Professional Services */}

          <ProfessionalCard
            reduceMotion={reduceMotion}
          />
        </div>
      </div>
    </section>
  );
}
