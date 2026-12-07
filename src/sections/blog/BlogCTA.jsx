
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Asterisk, ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   ADAPTIVE ARROW ARTWORK
======================================== */

function ArrowArtwork({ reduceMotion }) {
  return (
    <motion.div
      animate={
        reduceMotion
          ? { y: 0 }
          : { y: [0, -4, 0] }
      }
      transition={{
        duration: 5,
        repeat: reduceMotion ? 0 : Infinity,
        ease: "easeInOut",
      }}
      aria-hidden="true"
      className="
        hidden sm:flex
        w-full items-center justify-center
        text-[var(--zen-gold)]
      "
    >
      <svg
        viewBox="0 0 160 95"
        fill="none"
        className="h-[85px] lg:h-[95px] w-full"
      >
        <g stroke="currentColor">
          {/* Decorative Orbits */}

          <ellipse
            cx="80"
            cy="48"
            rx="70"
            ry="27"
            transform="rotate(-20 80 48)"
            opacity=".25"
          />

          <ellipse
            cx="80"
            cy="48"
            rx="70"
            ry="27"
            transform="rotate(20 80 48)"
            opacity=".25"
          />

          {/* Adaptive Center Circle */}

          <circle
            cx="80"
            cy="48"
            r="32"
            fill="var(--blog-cta-art)"
            strokeOpacity=".7"
          />

          <circle
            cx="80"
            cy="48"
            r="25"
            strokeOpacity=".15"
          />

          {/* Main Arrow */}

          <path
            d="M65 63L95 33M71 33H95V57"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Golden Decorative Points */}

          <circle
            cx="20"
            cy="48"
            r="3"
            fill="currentColor"
          />

          <circle
            cx="140"
            cy="48"
            r="3"
            fill="currentColor"
          />
        </g>
      </svg>
    </motion.div>
  );
}

/* ========================================
   ADAPTIVE CTA BACKGROUND
======================================== */

function CTABackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* Subtle Zen Watermark */}

      <div
        className="
          absolute
          -right-[70px] -top-[130px]
          text-[var(--zen-gold)]
          opacity-[0.045]
        "
      >
        <Asterisk
          strokeWidth={0.8}
          className="
            h-[300px] w-[300px]
            sm:h-[340px] sm:w-[340px]
            lg:h-[400px] lg:w-[400px]
          "
        />
      </div>

      {/* Adaptive Golden Glow */}

      <div
        className="
          absolute
          -right-16 top-0
          h-full w-[55%]
          bg-[radial-gradient(ellipse_at_right,var(--zen-gold-soft),transparent_75%)]
        "
      />
    </div>
  );
}

/* ========================================
   MAIN BLOG CTA SECTION
======================================== */

export default function BlogCTA() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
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
    },
    transition: {
      duration: reduceMotion ? 0 : 0.5,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="blog-cta"
      aria-labelledby="blog-cta-heading"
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
            MAIN ADAPTIVE CTA PANEL
        ================================== */}

        <motion.div
          {...reveal()}
          className="
            relative isolate
            grid grid-cols-1
            items-center
            gap-4 sm:gap-5
            md:grid-cols-[1.3fr_0.7fr]
            lg:gap-8

            overflow-hidden
            rounded-[18px]
            sm:rounded-[22px]

            border border-[var(--border-color)]
            bg-[var(--surface)]

            [--blog-cta-art:#fffdf8]
            dark:[--blog-cta-art:#292932]

            p-4 sm:p-5 lg:p-6

            transition-colors duration-300
          "
        >
          {/* Adaptive Background */}

          <CTABackground />

          {/* ==================================
              LEFT SIDE — CTA CONTENT
          ================================== */}

          <motion.div
            {...reveal(0.1)}
            className="relative min-w-0"
          >
            {/* Eyebrow */}

            <div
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
                From Insight to Impact
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Main CTA Heading */}

            <h2
              id="blog-cta-heading"
              className="
                mt-3
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
                text-[var(--foreground)]
              "
            >
              Good Ideas Mean More

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                When You Act on Them.
              </span>
            </h2>

            {/* CTA Description */}

            <p
              className="
                mt-3
                max-w-[450px]
                text-[13px] lg:text-[14px]
                leading-[1.75]
                text-[var(--muted)]
              "
            >
              Put your knowledge into practice with
              a digital marketing team that understands
              your business goals.
            </p>
          </motion.div>

          {/* ==================================
              RIGHT SIDE — ARTWORK & BUTTONS
          ================================== */}

          <motion.div
            {...reveal(0.2)}
            className="
              relative flex w-full
              flex-col gap-2.5
              md:max-w-[260px]
              lg:max-w-[280px]
              md:justify-self-end
            "
          >
            {/* Animated Arrow Artwork */}

            <ArrowArtwork
              reduceMotion={reduceMotion}
            />

            {/* Primary CTA Button */}

            <Link
              to="/contact"
              className="
                group flex min-h-10
                w-full items-center
                justify-between gap-3

                rounded-full
                border border-[var(--zen-gold)]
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
              <span>Discuss Your Project</span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </Link>

            {/* Secondary CTA Button */}

            <Link
              to="/services"
              className="
                group flex min-h-10
                w-full items-center
                justify-between gap-3

                rounded-full
                border border-[var(--zen-gold)]/60

                px-4 py-2.5 sm:px-5

                text-[11px] sm:text-[12px]
                font-medium
                text-[var(--zen-gold)]

                transition-colors duration-300
                hover:border-[var(--zen-gold)]
                hover:bg-[var(--zen-gold-soft)]

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[var(--zen-gold)]
              "
            >
              <span>Discover Our Services</span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </Link>
          </motion.div>

          {/* ==================================
              BOTTOM BRAND SIGNATURE
          ================================== */}

          <div
            className="
              relative col-span-full
              flex flex-wrap
              items-center justify-between
              gap-x-3 gap-y-2

              border-t
              border-[var(--border-color)]
              pt-3
            "
          >
            <div className="flex items-center gap-2">
              <Asterisk
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
                className="
                  shrink-0
                  text-[var(--zen-gold)]
                "
              />

              <span
                className="
                  text-[9px] sm:text-[10px]
                  font-medium uppercase
                  tracking-[0.12em]
                  text-[var(--zen-gold)]
                "
              >
                Zen Marketing LLC
              </span>
            </div>

            <span
              className="
                text-[9px] sm:text-[10px]
                uppercase
                tracking-[0.1em]
                text-[var(--muted)]
              "
            >
              Knowledge Into Action.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
