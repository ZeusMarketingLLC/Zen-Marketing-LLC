
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  ChevronRight,
  ArrowUpRight,
  ArrowDown,
  Target,
  CodeXml,
  Sparkles,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   BLOG TOPICS
======================================== */

const topics = [
  {
    title: "Strategy",
    icon: Asterisk,
  },
  {
    title: "Marketing",
    icon: Target,
  },
  {
    title: "Technology",
    icon: CodeXml,
  },
  {
    title: "Creativity",
    icon: Sparkles,
  },
];

/* ========================================
   DECORATIVE HERO BACKGROUND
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
          -right-[90px] -top-[130px]
          sm:-right-[70px] sm:-top-[160px]
          text-[var(--zen-gold)]
          opacity-[0.055]
        "
      >
        <Asterisk
          strokeWidth={0.8}
          className="
            h-[300px] w-[300px]
            sm:h-[390px] sm:w-[390px]
            lg:h-[450px] lg:w-[450px]
          "
        />
      </motion.div>

      {/* Decorative Ring */}

      <div
        className="
          absolute
          -left-[120px] -bottom-[175px]
          h-[280px] w-[280px]
          rounded-full
          border border-[var(--zen-gold)]
          opacity-[0.1]
        "
      />

      <div
        className="
          absolute
          -left-[140px] -bottom-[195px]
          h-[320px] w-[320px]
          rounded-full
          border border-[var(--zen-gold)]
          opacity-[0.05]
        "
      />
    </div>
  );
}

/* ========================================
   MAIN BLOG HERO SECTION
======================================== */

export default function BlogHero() {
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
      id="blog-hero"
      aria-labelledby="blog-hero-heading"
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
        {/* =====================================
            BREADCRUMBS
        ===================================== */}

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
            Blog
          </span>
        </motion.nav>

        {/* =====================================
            MAIN HERO PANEL
        ===================================== */}

        <motion.div
          {...reveal(0.05)}
          className="
            relative isolate
            overflow-hidden
            rounded-[18px]
            sm:rounded-[22px]
            border border-[var(--border-color)]
            bg-[var(--surface)]
            px-4 pt-6 pb-3
            sm:px-6 sm:pt-7 sm:pb-4
            lg:px-8 lg:pt-8
            text-center
          "
        >

          {/* Decorative Background */}

          <HeroBackground
            reduceMotion={reduceMotion}
          />

          {/* =====================================
              HERO CONTENT
          ===================================== */}

          <div
            className="
              relative mx-auto
              max-w-[700px]
            "
          >

            {/* Hero Eyebrow */}

            <motion.div
              {...reveal(0.1)}
              className="
                flex items-center
                justify-center gap-2.5
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-px w-5 sm:w-8
                  shrink-0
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
                The Zen Marketing Journal
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-5 sm:w-8
                  shrink-0
                  bg-[var(--zen-gold)]
                "
              />
            </motion.div>

            {/* Main H1 Heading */}

            <motion.h1
              id="blog-hero-heading"
              {...reveal(0.15)}
              className="
                mt-3
                text-[28px]
                sm:text-[34px]
                lg:text-[40px]
                font-semibold
                leading-[1.15]
                tracking-[-0.035em]
                text-[var(--foreground)]
              "
            >
              Ideas. Insights.

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                Fresh Perspectives.
              </span>
            </motion.h1>

            {/* Hero Description */}

            <motion.p
              {...reveal(0.2)}
              className="
                mx-auto mt-3
                max-w-[490px]
                text-[13px]
                lg:text-[14px]
                leading-[1.75]
                text-[var(--muted)]
              "
            >
              Stay informed with practical marketing
              knowledge and creative ideas. Find useful
              perspectives to support your next
              business decision.
            </motion.p>

            {/* =====================================
                HERO ACTION BUTTONS
            ===================================== */}

            <motion.div
              {...reveal(0.25)}
              className="
                mt-5
                flex flex-wrap
                items-center justify-center
                gap-2 sm:gap-3
              "
            >

              {/* Primary Button */}

              <a
                href="#blog-featured"
                className="
                  group inline-flex
                  min-h-10
                  items-center justify-center
                  gap-2
                  rounded-full
                  bg-[var(--zen-gold)]
                  px-4 py-2.5 sm:px-5
                  text-[11px] sm:text-[12px]
                  font-semibold
                  text-[var(--background)]
                  transition-colors duration-300
                  hover:bg-[#b9974f]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >
                Read Featured Articles

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </a>

              {/* Secondary Button */}

              <a
                href="#blog-categories"
                className="
                  group inline-flex
                  min-h-10
                  items-center justify-center
                  gap-2
                  rounded-full
                  border border-[var(--zen-gold)]/60
                  px-4 py-2.5 sm:px-5
                  text-[11px] sm:text-[12px]
                  font-medium
                  text-[var(--zen-gold)]
                  transition-colors duration-300
                  hover:bg-[var(--zen-gold-soft)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >
                View All Articles

                <ArrowDown
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-y-0.5
                  "
                />
              </a>

            </motion.div>
          </div>

          {/* =====================================
              BOTTOM BLOG TOPICS
          ===================================== */}

          <motion.div
            {...reveal(0.3)}
            className="
              relative mt-5 sm:mt-6
              border-t
              border-[var(--border-color)]
              pt-3 sm:pt-3.5
            "
          >
            <ul
              aria-label="Blog topics"
              className="
                flex flex-wrap
                items-center justify-center
                gap-x-5 gap-y-3
                sm:gap-x-8
                lg:gap-x-10
              "
            >
              {topics.map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.title}
                    className="
                      flex items-center gap-1.5
                      text-[9px]
                      sm:text-[10px]
                      lg:text-[11px]
                      font-medium uppercase
                      tracking-[0.12em]
                      text-[var(--zen-gold)]
                    "
                  >
                    <Icon
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="shrink-0"
                    />

                    <span>{item.title}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
