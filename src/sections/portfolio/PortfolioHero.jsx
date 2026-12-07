
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  Asterisk,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   PORTFOLIO CATEGORY DATA
======================================== */

const categories = [
  {
    id: "01",
    title: "Web Development",
    description: "Digital experiences.",
    artwork: "website",
  },
  {
    id: "02",
    title: "Digital Marketing",
    description: "Strategy in action.",
    artwork: "marketing",
  },
  {
    id: "03",
    title: "Creative & Branding",
    description: "Ideas with their own identity.",
    artwork: "branding",
    wide: true,
  },
];

/* ========================================
   WEBSITE DEVELOPMENT ARTWORK
======================================== */

function WebsiteArtwork() {
  return (
    <svg
      viewBox="0 0 140 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Background Rings */}

      <ellipse
        cx="70"
        cy="40"
        rx="65"
        ry="29"
        opacity=".12"
      />

      <ellipse
        cx="70"
        cy="40"
        rx="51"
        ry="36"
        opacity=".12"
      />

      {/* Desktop Browser */}

      <rect
        x="23"
        y="10"
        width="91"
        height="56"
        rx="5"
        fill="var(--portfolio-art-panel)"
      />

      <path d="M23 22H114" opacity=".6" />

      {/* Browser Dots */}

      <g fill="currentColor" stroke="none">
        <circle cx="30" cy="16" r="1.2" />
        <circle cx="35" cy="16" r="1.2" />
        <circle cx="40" cy="16" r="1.2" />
      </g>

      {/* Website Content */}

      <rect
        x="32"
        y="30"
        width="73"
        height="17"
        rx="2"
        fill="currentColor"
        fillOpacity=".12"
      />

      <path d="M37 35H60M37 40H53" />

      <path
        d="M33 54H51M60 54H78M86 54H104"
        opacity=".6"
      />

      <path
        d="M33 59H47M60 59H74M86 59H100"
        opacity=".3"
      />

      {/* Mobile Browser */}

      <rect
        x="98"
        y="34"
        width="23"
        height="40"
        rx="4"
        fill="var(--portfolio-art-panel)"
      />

      <path d="M104 43H115M104 48H115" />

      <rect
        x="103"
        y="53"
        width="13"
        height="9"
        rx="1.5"
        fill="currentColor"
        fillOpacity=".1"
      />

      <path d="M106 68H113" />
    </svg>
  );
}

/* ========================================
   DIGITAL MARKETING ARTWORK
======================================== */

function MarketingArtwork() {
  return (
    <svg
      viewBox="0 0 140 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Background Rings */}

      <ellipse
        cx="70"
        cy="40"
        rx="65"
        ry="30"
        opacity=".12"
      />

      <ellipse
        cx="70"
        cy="40"
        rx="50"
        ry="36"
        opacity=".12"
      />

      {/* Analytics Dashboard */}

      <rect
        x="24"
        y="12"
        width="92"
        height="56"
        rx="6"
        fill="var(--portfolio-art-panel)"
      />

      <path d="M24 23H116" opacity=".4" />

      <g fill="currentColor" stroke="none">
        <circle cx="31" cy="18" r="1.2" />
        <circle cx="36" cy="18" r="1.2" />
        <circle cx="41" cy="18" r="1.2" />
      </g>

      {/* Chart Grid */}

      <g opacity=".2">
        <path d="M33 31H107M33 45H107M33 59H107" />
        <path d="M50 27V62M70 27V62M90 27V62" />
      </g>

      {/* Chart Fill */}

      <path
        d="M34 57L52 42L69 48L89 31L106 26V62H34Z"
        fill="currentColor"
        fillOpacity=".08"
        stroke="none"
      />

      {/* Chart Line */}

      <path
        d="M34 57L52 42L69 48L89 31L106 26"
        strokeWidth="1.8"
      />

      <circle cx="52" cy="42" r="2.3" fill="currentColor" />
      <circle cx="89" cy="31" r="2.3" fill="currentColor" />
      <circle cx="106" cy="26" r="2.3" fill="currentColor" />
    </svg>
  );
}

/* ========================================
   CREATIVE & BRANDING ARTWORK
======================================== */

function BrandingArtwork() {
  return (
    <svg
      viewBox="0 0 160 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Decorative Orbits */}

      <ellipse
        cx="85"
        cy="45"
        rx="68"
        ry="30"
        transform="rotate(-20 85 45)"
        opacity=".12"
      />

      <ellipse
        cx="85"
        cy="45"
        rx="68"
        ry="30"
        transform="rotate(20 85 45)"
        opacity=".12"
      />

      {/* Brand Geometry */}

      <circle
        cx="70"
        cy="40"
        r="29"
        fill="currentColor"
        fillOpacity=".04"
      />

      <circle
        cx="101"
        cy="40"
        r="29"
        fill="currentColor"
        fillOpacity=".08"
      />

      <circle
        cx="85"
        cy="63"
        r="24"
        fill="currentColor"
        fillOpacity=".12"
      />

      <circle
        cx="85"
        cy="46"
        r="9"
        fill="var(--portfolio-art-panel)"
      />

      <path
        d="M85 40V52M80 43L90 49M80 49L90 43"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ========================================
   ARTWORK SELECTOR
======================================== */

function CategoryArtwork({ type }) {
  if (type === "website") {
    return <WebsiteArtwork />;
  }

  if (type === "marketing") {
    return <MarketingArtwork />;
  }

  return <BrandingArtwork />;
}

/* ========================================
   MAIN HERO BACKGROUND
======================================== */

function HeroBackground({ reduceMotion }) {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* Golden Glow */}

      <div
        className="
          absolute inset-0
          bg-[radial-gradient(ellipse_at_bottom_right,var(--zen-gold-soft),transparent_75%)]
        "
      />

      {/* Animated Zen Watermark */}

      <motion.div
        animate={
          reduceMotion
            ? { rotate: 0 }
            : { rotate: 360 }
        }
        transition={{
          duration: reduceMotion ? 0 : 120,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="
          absolute
          -right-[75px]
          -bottom-[115px]
          text-[var(--zen-gold)]
          opacity-[0.045]
        "
      >
        <Asterisk
          strokeWidth={0.8}
          className="
            h-[280px] w-[280px]
            sm:h-[320px] sm:w-[320px]
            lg:h-[400px] lg:w-[400px]
          "
        />
      </motion.div>

      {/* Decorative Ring */}

      <div
        className="
          absolute
          -bottom-[170px]
          -right-[100px]
          h-[330px] w-[330px]
          rounded-full
          border border-[var(--zen-gold)]
          opacity-[0.08]
        "
      />
    </div>
  );
}

/* ========================================
   PORTFOLIO CATEGORY CARD
======================================== */

function CategoryCard({
  category,
  index,
  reduceMotion,
}) {
  return (
    <motion.a
      href="#portfolio-projects"
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : 0.15 + index * 0.08,
        ease,
      }}
      aria-label={`Explore ${category.title} projects`}
      className={`
        group relative isolate
        min-w-0
        overflow-hidden

        rounded-[14px] sm:rounded-[16px]
        border border-[var(--border-color)]

        bg-[#f4f1e9]
        dark:bg-[#19191f]

        [--portfolio-art-panel:#fffdf8]
        dark:[--portfolio-art-panel:#292932]

        p-3 sm:p-4 lg:p-5

        transition-colors duration-300

        hover:border-[var(--zen-gold)]

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[var(--zen-gold)]

        ${
          category.wide
            ? `
              col-span-full
              grid grid-cols-2
              items-center gap-3
            `
            : "flex flex-col"
        }
      `}
    >
      {/* Card Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_center,var(--zen-gold-soft),transparent_75%)]
        "
      />

      {category.wide ? (
        <>
          {/* Wide Branding Card Content */}

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="
                  text-[10px] sm:text-[11px]
                  font-medium tracking-widest
                  text-[var(--zen-gold)]
                "
              >
                {category.id}
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-6
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            <h2
              className="
                mt-2.5
                text-[13px]
                sm:text-[14px]
                lg:text-[15px]
                font-semibold
                leading-[1.4]
                text-[var(--foreground)]
              "
            >
              {category.title}
            </h2>

            <p
              className="
                mt-1
                text-[11px] sm:text-[12px]
                leading-[1.6]
                text-[var(--muted)]
              "
            >
              {category.description}
            </p>
          </div>

          {/* Wide Branding Card Artwork */}

          <div
            className="
              h-[85px]
              sm:h-[95px]
              lg:h-[105px]
              text-[var(--zen-gold)]

              transition-transform duration-500
              motion-safe:group-hover:-translate-y-1
            "
          >
            <CategoryArtwork
              type={category.artwork}
            />
          </div>
        </>
      ) : (
        <>
          {/* Card Number & Arrow */}

          <div
            className="
              flex items-center justify-between
              text-[var(--zen-gold)]
            "
          >
            <span
              className="
                text-[10px] sm:text-[11px]
                font-medium tracking-widest
              "
            >
              {category.id}
            </span>

            <ArrowUpRight
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-0.5
                motion-safe:group-hover:-translate-y-0.5
              "
            />
          </div>

          {/* Category Artwork */}

          <div
            className="
              my-2
              h-[75px]
              sm:h-[85px]
              lg:h-[100px]

              text-[var(--zen-gold)]

              transition-transform duration-500
              motion-safe:group-hover:-translate-y-1
            "
          >
            <CategoryArtwork
              type={category.artwork}
            />
          </div>

          {/* Category Title */}

          <h2
            className="
              text-[13px]
              sm:text-[14px]
              lg:text-[15px]
              font-semibold
              leading-[1.4]
              text-[var(--foreground)]
            "
          >
            {category.title}
          </h2>

          <p
            className="
              mt-1
              text-[11px] sm:text-[12px]
              leading-[1.6]
              text-[var(--muted)]
            "
          >
            {category.description}
          </p>
        </>
      )}
    </motion.a>
  );
}

/* ========================================
   MAIN PORTFOLIO HERO SECTION
======================================== */

export default function PortfolioHero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 12,
    },
    animate: {
      opacity: 1,
      y: 0,
    },
    transition: {
      duration: reduceMotion ? 0 : 0.5,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="portfolio-hero"
      aria-labelledby="portfolio-hero-heading"
      className="
        zen-section relative
        w-full overflow-hidden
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
            BREADCRUMBS
        ================================== */}

        <motion.nav
          aria-label="Breadcrumb"
          {...reveal()}
          className="
            mb-4 sm:mb-5
            flex items-center gap-2
            text-[11px] sm:text-[12px]
          "
        >
          <Link
            to="/"
            className="
              text-[var(--muted)]
              transition-colors duration-300
              hover:text-[var(--zen-gold)]
              focus-visible:outline-2
              focus-visible:outline-[var(--zen-gold)]
            "
          >
            Home
          </Link>

          <ChevronRight
            size={13}
            aria-hidden="true"
            className="text-[var(--muted)]"
          />

          <span
            aria-current="page"
            className="
              font-medium
              text-[var(--zen-gold)]
            "
          >
            Portfolio
          </span>
        </motion.nav>

        {/* ==================================
            HERO BENTO GRID
        ================================== */}

        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-3 sm:gap-4
            md:grid-cols-[1.2fr_0.8fr]
            lg:gap-5
          "
        >
          {/* ==================================
              LEFT SIDE — MAIN HERO PANEL
          ================================== */}

          <motion.div
            {...reveal(0.05)}
            className="
              relative isolate
              flex min-w-0
              flex-col
              items-start justify-center

              overflow-hidden

              rounded-[18px]
              sm:rounded-[22px]

              border border-[var(--border-color)]
              bg-[var(--surface)]

              p-5 sm:p-6 lg:p-8

              transition-colors duration-300
            "
          >
            <HeroBackground
              reduceMotion={reduceMotion}
            />

            {/* Hero Eyebrow */}

            <motion.div
              {...reveal(0.1)}
              className="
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
                Creativity With Purpose
              </span>
            </motion.div>

            {/* Main H1 Heading */}

            <motion.h1
              id="portfolio-hero-heading"
              {...reveal(0.15)}
              className="
                mt-4
                text-[28px]
                sm:text-[34px]
                lg:text-[40px]
                font-semibold
                leading-[1.15]
                tracking-[-0.035em]
                text-[var(--foreground)]
              "
            >
              Different Ideas.

              <span className="block">
                Different Businesses.
              </span>

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                One Creative Vision.
              </span>
            </motion.h1>

            {/* Hero Description */}

            <motion.p
              {...reveal(0.2)}
              className="
                mt-3
                max-w-[490px]
                text-[13px] lg:text-[14px]
                leading-[1.75]
                text-[var(--muted)]
              "
            >
              From digital experiences to marketing
              campaigns, see how we turn business
              ideas into meaningful work.
            </motion.p>

            {/* Main CTA Button */}

            <motion.div {...reveal(0.25)}>
              <a
                href="#portfolio-projects"
                className="
                  group mt-5
                  inline-flex min-h-10
                  items-center justify-center
                  gap-2

                  rounded-full
                  bg-[var(--zen-gold)]

                  px-4 py-2.5 sm:px-5

                  text-[11px] sm:text-[12px]
                  font-semibold
                  text-[#19191f]

                  transition-colors duration-300
                  hover:bg-[#b9974f]
                  dark:hover:bg-[#e6ca85]

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >
                Discover Our Portfolio

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </a>
            </motion.div>

            {/* Bottom Brand Signature */}

            <motion.div
              {...reveal(0.3)}
              className="
                mt-6 w-full
                flex items-center gap-2

                border-t
                border-[var(--border-color)]

                pt-3

                text-[var(--zen-gold)]
              "
            >
              <Asterisk
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span
                className="
                  text-[9px] sm:text-[10px]
                  font-medium uppercase
                  tracking-[0.14em]
                "
              >
                Zen Marketing LLC
              </span>
            </motion.div>
          </motion.div>

          {/* ==================================
              RIGHT SIDE — CATEGORY CARDS
          ================================== */}

          <div
            className="
              grid min-w-0
              grid-cols-2
              grid-rows-[1fr_auto]
              gap-2.5 sm:gap-3
              lg:gap-4
            "
          >
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
