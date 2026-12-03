
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   MAIN ABOUT CTA SECTION
========================================= */

export default function AboutCTA() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-heading"
      className="
        zen-section
        relative w-full overflow-hidden
        scroll-mt-28
        bg-[var(--background)]
        text-[var(--foreground)]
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
            MAIN PREMIUM CTA CONTAINER
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="
            group relative isolate
            overflow-hidden
            rounded-[20px]
            sm:rounded-[26px]
            lg:rounded-[30px]
            border border-[var(--zen-gold)]/40
            bg-[var(--surface)]
            p-5 sm:p-8 lg:p-10
          "
        >

          {/* =====================================
              DECORATIVE BACKGROUND
          ===================================== */}

          {/* Soft Gold Glow */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -z-10
              left-1/2 top-1/2
              h-[300px] w-[300px]
              sm:h-[450px] sm:w-[450px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[var(--zen-gold-soft)]
              blur-[100px]
              opacity-60
            "
          />

          {/* Top Right Decorative Circles */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-28 -top-28
              -z-10 h-[280px] w-[280px]
              sm:h-[340px] sm:w-[340px]
              rounded-full
            "
          >
            {[0, 1, 2, 3, 4].map((ring) => (
              <span
                key={ring}
                style={{
                  inset: `${ring * 22}px`,
                }}
                className="
                  absolute rounded-full
                  border
                  border-[var(--zen-gold)]/10
                "
              />
            ))}
          </div>

          {/* Bottom Left Decorative Circles */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -bottom-28 -left-28
              -z-10 h-[260px] w-[260px]
              sm:h-[320px] sm:w-[320px]
              rounded-full
            "
          >
            {[0, 1, 2, 3].map((ring) => (
              <span
                key={ring}
                style={{
                  inset: `${ring * 24}px`,
                }}
                className="
                  absolute rounded-full
                  border
                  border-[var(--zen-gold)]/10
                "
              />
            ))}
          </div>

          {/* =====================================
              TOP BRAND HEADER
          ===================================== */}

          <motion.div
            variants={itemVariants}
            className="
              flex items-center
              justify-between gap-3
              border-b
              border-[var(--border-color)]
              pb-4 sm:pb-5
            "
          >

            {/* Brand Label */}

            <div
              className="
                flex items-center
                gap-2 sm:gap-3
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
                  text-[9px] sm:text-[11px]
                  lg:text-xs
                  font-medium uppercase
                  tracking-[0.13em]
                  sm:tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                Zen Marketing LLC

                <span
                  aria-hidden="true"
                  className="mx-1.5 sm:mx-2 opacity-50"
                >
                  /
                </span>

                Your Next Step
              </span>
            </div>

            {/* Brand Symbol */}

            <Asterisk
              aria-hidden="true"
              strokeWidth={1.3}
              className="
                h-6 w-6 shrink-0
                sm:h-8 sm:w-8
                lg:h-9 lg:w-9
                text-[var(--zen-gold)]
                transition-transform duration-700
                motion-safe:group-hover:rotate-90
              "
            />

          </motion.div>

          {/* =====================================
              CENTER CTA CONTENT
          ===================================== */}

          <div
            className="
              relative z-10
              mx-auto max-w-[780px]
              py-8 sm:py-12 lg:py-14
              text-center
            "
          >

            {/* Section Eyebrow */}

            <motion.div
              variants={itemVariants}
              className="
                mb-4 sm:mb-5
                flex items-center
                justify-center gap-3
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-px w-6
                  sm:w-9
                  bg-[var(--zen-gold)]
                "
              />

              <span
                className="
                  text-[10px] sm:text-[11px]
                  lg:text-xs
                  font-medium uppercase
                  tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                The Future Is Yours
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-6
                  sm:w-9
                  bg-[var(--zen-gold)]
                "
              />
            </motion.div>

            {/* Main CTA Heading */}

            <motion.h2
              id="about-cta-heading"
              variants={itemVariants}
              className="
                text-[22px]
                sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
                text-[var(--foreground)]
              "
            >
              Ready to Write

              <span
                className="
                  block mt-1
                  text-[var(--zen-gold)]
                "
              >
                Your Next Chapter?
              </span>
            </motion.h2>

            {/* CTA Description */}

            <motion.p
              variants={itemVariants}
              className="
                mx-auto mt-4 sm:mt-5
                max-w-[540px]
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              Bring your ambitions to the table.
              We will bring the creative thinking and
              digital expertise. Together we can turn
              your business ideas into meaningful
              digital experiences.
            </motion.p>

            {/* =====================================
                CTA BUTTONS
            ===================================== */}

            <motion.div
              variants={itemVariants}
              className="
                mt-6 sm:mt-8
                flex flex-wrap
                items-center justify-center
                gap-3 sm:gap-4
              "
            >

              {/* Primary Contact Button */}

              <Link
                to="/contact"
                className="
                  group/primary
                  inline-flex items-center
                  justify-center gap-2.5 sm:gap-3
                  rounded-full
                  border border-transparent
                  bg-[#19191f]
                  dark:bg-[#d8b96c]
                  px-4 py-3
                  sm:px-6 sm:py-3.5
                  text-[12px] sm:text-[14px]
                  font-medium
                  text-white dark:text-[#19191f]
                  transition-all duration-300
                  hover:bg-[#a98743]
                  hover:text-white
                  dark:hover:bg-[#e3c77f]
                  dark:hover:text-[#19191f]
                  hover:shadow-lg
                  motion-safe:hover:-translate-y-1
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >
                Start Your Project

                <ArrowUpRight
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.6}
                  className="
                    shrink-0
                    text-[#d8b96c]
                    dark:text-[#19191f]
                    transition-all duration-300
                    group-hover/primary:text-white
                    dark:group-hover/primary:text-[#19191f]
                    motion-safe:group-hover/primary:translate-x-0.5
                    motion-safe:group-hover/primary:-translate-y-0.5
                  "
                />

              </Link>

              {/* Secondary Portfolio Button */}

              <Link
                to="/portfolio"
                className="
                  group/secondary
                  inline-flex items-center
                  justify-center gap-2.5 sm:gap-3
                  rounded-full
                  border border-[var(--zen-gold)]/60
                  bg-transparent
                  px-4 py-3
                  sm:px-6 sm:py-3.5
                  text-[12px] sm:text-[14px]
                  font-medium
                  text-[var(--foreground)]
                  transition-all duration-300
                  hover:border-[var(--zen-gold)]
                  hover:bg-[var(--zen-gold-soft)]
                  motion-safe:hover:-translate-y-1
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >
                View Our Work

                <ArrowRight
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.6}
                  className="
                    shrink-0
                    text-[var(--zen-gold)]
                    transition-transform duration-300
                    motion-safe:group-hover/secondary:translate-x-1
                  "
                />

              </Link>

            </motion.div>

          </div>

          {/* =====================================
              BOTTOM BRAND SIGNATURE
          ===================================== */}

          <motion.div
            variants={itemVariants}
            className="
              flex items-center
              justify-center gap-2.5
              sm:gap-4
              border-t
              border-[var(--border-color)]
              pt-4 sm:pt-5
            "
          >
            <Asterisk
              aria-hidden="true"
              strokeWidth={1.5}
              className="
                h-4 w-4 shrink-0
                sm:h-5 sm:w-5
                text-[var(--zen-gold)]
              "
            />

            <span
              className="
                text-center
                text-[9px] sm:text-[11px]
                lg:text-xs
                font-medium uppercase
                tracking-[0.13em]
                sm:tracking-[0.2em]
                text-[var(--zen-gold)]
              "
            >
              Good Ideas Start Somewhere.
            </span>

            <Asterisk
              aria-hidden="true"
              strokeWidth={1.5}
              className="
                h-4 w-4 shrink-0
                sm:h-5 sm:w-5
                text-[var(--zen-gold)]
              "
            />

          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
