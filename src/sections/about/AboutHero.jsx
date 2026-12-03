
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  House,
} from "lucide-react";

import { Link } from "react-router-dom";

/* ========================================
   HERO CONFIGURATION
======================================== */

const heroImage = "/images/about/about-hero.png";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   ABOUT HERO SECTION
======================================== */

export default function AboutHero() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
        delayChildren: reduceMotion ? 0 : 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 22,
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
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="
        relative isolate
        w-full overflow-hidden

        bg-[var(--background)]
        text-[var(--foreground)]

        transition-colors duration-300
      "
    >
      {/* GLOBAL WIDTH CONTAINER */}

      <div
        className="
          mx-auto w-full max-w-[1350px]

          px-5 pt-4 pb-3
          sm:px-8 sm:pt-5
          lg:px-10 lg:pt-6
        "
      >
        {/* ========================================
            MAIN HERO BANNER
        ======================================== */}

        <div
          className="
            relative isolate
            w-full overflow-hidden

            rounded-[20px]
            border border-[var(--border-color)]

            bg-[#faf9f6]
            dark:bg-[#09090f]

            sm:rounded-[24px]
            lg:rounded-[28px]

            transition-colors duration-500
          "
        >
          {/* ========================================
              BACKGROUND IMAGE
          ======================================== */}

          <motion.img
            src={heroImage}
            alt="Creative digital marketing professionals working together"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            initial={
              reduceMotion
                ? false
                : { scale: 1.08, opacity: 0 }
            }
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.5,
              ease,
            }}
            className="
              pointer-events-none
  absolute inset-0 -z-30
  h-full w-full
  object-cover
  object-[70%_top]
  sm:object-[75%_center]
            "
          />

          {/* ========================================
              LIGHT MODE GRADIENT
          ======================================== */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
  absolute inset-0 -z-20
  bg-[linear-gradient(to_bottom,transparent_0%,rgba(250,249,246,0.15)_15%,rgba(250,249,246,0.96)_45%,#faf9f6_65%)]
  sm:bg-[linear-gradient(90deg,#faf9f6_0%,rgba(250,249,246,0.97)_22%,rgba(250,249,246,0.88)_38%,rgba(250,249,246,0.20)_75%,transparent_100%)]
  opacity-100 dark:opacity-0
  transition-opacity duration-500
            "
          />

          {/* ========================================
              DARK MODE GRADIENT
          ======================================== */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
  absolute inset-0 -z-20
  bg-[linear-gradient(to_bottom,transparent_0%,rgba(9,9,15,0.15)_15%,rgba(9,9,15,0.96)_45%,#09090f_65%)]
  sm:bg-[linear-gradient(90deg,#09090f_0%,rgba(9,9,15,0.97)_22%,rgba(9,9,15,0.82)_42%,rgba(9,9,15,0.25)_77%,rgba(9,9,15,0.10)_100%)]
  opacity-0 dark:opacity-100
  transition-opacity duration-500
            "
          />

          {/* ========================================
              HERO CONTENT CONTAINER
          ======================================== */}

          <div
            className="
              relative z-10
  flex w-full flex-col
  justify-end

  min-h-[480px]
  px-5 pt-[180px] pb-8

  sm:min-h-[440px]
  sm:justify-center
  sm:px-10 sm:pt-10 sm:pb-16

  lg:min-h-[600px]
  lg:px-16 lg:py-12
  xl:px-20
            "
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="
                w-full
                max-w-[540px]
              "
            >
              {/* ========================================
                  BREADCRUMB NAVIGATION
              ======================================== */}

              {/* <motion.nav
                variants={itemVariants}
                aria-label="Breadcrumb"
                className="
                  absolute left-5 top-5

                  inline-flex
                  items-center gap-2

                  rounded-full
                  bg-black/40
                  px-3 py-2

                  text-[11px]
                  text-white

                  backdrop-blur-md

                  sm:static
                  sm:mb-7
                  sm:bg-transparent
                  sm:p-0

                  sm:text-[var(--muted)]
                  sm:backdrop-blur-none
                "
              >
                <Link
                  to="/"
                  className="
                    inline-flex
                    items-center gap-1.5

                    transition-colors duration-300
                    hover:text-[var(--zen-gold)]
                  "
                >
                  <House
                    size={13}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  Home
                </Link>

                <ChevronRight
                  size={13}
                  aria-hidden="true"
                />

                <span
                  aria-current="page"
                  className="
                    font-medium
                    text-[#e4c987]
                    sm:text-[var(--zen-gold)]
                  "
                >
                  About Us
                </span>
              </motion.nav> */}

              {/* ========================================
                  EYEBROW
              ======================================== */}

              <motion.div
                variants={itemVariants}
                className="
                  mb-4 flex
                  items-center gap-2.5
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    h-2 w-2
                    shrink-0 rounded-full

                    bg-[var(--zen-gold)]
                  "
                />

                <span
                  className="
                    text-[10px]
                    font-semibold
                    uppercase tracking-[0.18em]

                    text-[var(--zen-gold)]

                    sm:text-[11px]
                    lg:text-[12px]
                  "
                >
                  Behind The Brand
                </span>

                <span
                  aria-hidden="true"
                  className="
                    h-px w-8
                    bg-[var(--zen-gold)]/50
                  "
                />
              </motion.div>

              {/* ========================================
                  MAIN HERO HEADING
              ======================================== */}

              <motion.h1
                id="about-hero-heading"
                variants={itemVariants}
                className="
                  text-[34px]
                  font-semibold
                  leading-[1.12]
                  tracking-[-0.04em]

                  text-[var(--foreground)]

                  sm:text-[42px]
                  lg:text-[54px]
                  xl:text-[60px]
                "
              >
                <span className="block">
                  Driven by Ideas.
                </span>

                <span className="block">
                  Defined by
                </span>

                <span
                  className="
                    block
                    text-[var(--zen-gold)]
                  "
                >
                  Impact.
                </span>
              </motion.h1>

              {/* ========================================
                  HERO DESCRIPTION
              ======================================== */}

              <motion.p
                variants={itemVariants}
                className="
                  mt-4 max-w-[410px]

                  text-[13px]
                  leading-[1.85]

                  text-[#52525b]
                  dark:text-[#d4d4d8]

                  sm:mt-5
                  sm:text-[14px]

                  lg:text-[15px]
                "
              >
                Great marketing starts with understanding
                what makes your business different.
                We bring the right people and ideas
                together to make that difference count.
              </motion.p>

              {/* ========================================
                  HERO CTA BUTTONS
              ======================================== */}

              <motion.div
                variants={itemVariants}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
                className="
                  mt-6 w-full
                  gap-2.5

                  sm:mt-7 sm:gap-3
                "
              >
                {/* PRIMARY BUTTON */}

                <a
                  href="#our-story"
                  className="
                    group inline-flex
                    shrink-0

                    items-center justify-center
                    gap-2

                    whitespace-nowrap
                    rounded-full

                    border border-[#171717]
                    bg-[#171717]

                    px-4 py-3
                    text-[11px]
                    font-semibold
                    text-white

                    dark:border-[var(--zen-gold)]
                    dark:bg-[var(--zen-gold)]
                    dark:text-[#171717]

                    transition-all duration-300

                    hover:opacity-90

                    motion-safe:hover:-translate-y-1

                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[var(--zen-gold)]

                    sm:px-5
                    sm:py-3.5
                    sm:text-[13px]
                    sm:gap-3
                  "
                >
                  Discover Our Story

                  <ArrowDownRight
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="
                      shrink-0
                      transition-transform duration-300

                      motion-safe:group-hover:translate-x-0.5
                      motion-safe:group-hover:translate-y-0.5
                    "
                  />
                </a>

                {/* SECONDARY BUTTON */}

                <a
                  href="#our-team"
                  className="
                    group inline-flex
                    shrink-0

                    items-center justify-center
                    gap-2

                    whitespace-nowrap
                    rounded-full

                    border border-[var(--zen-gold)]/60
                    bg-white/20

                    px-4 py-3
                    text-[11px]
                    font-semibold

                    text-[var(--foreground)]

                    backdrop-blur-sm
                    dark:bg-white/5

                    transition-all duration-300

                    hover:bg-[var(--zen-gold-soft)]
                    hover:border-[var(--zen-gold)]

                    motion-safe:hover:-translate-y-1

                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[var(--zen-gold)]

                    sm:px-5
                    sm:py-3.5
                    sm:text-[13px]
                    sm:gap-3
                  "
                >
                  Meet Our Team

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="
                      shrink-0
                      text-[var(--zen-gold)]

                      transition-transform duration-300

                      motion-safe:group-hover:translate-x-0.5
                      motion-safe:group-hover:-translate-y-0.5
                    "
                  />
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* ========================================
              BOTTOM LEFT SIGNATURE
          ======================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -15 }
            }
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.9,
            }}
            className="
              absolute bottom-5
              left-5 z-10

              hidden sm:flex items-center gap-2.5

              sm:left-10
              lg:left-16 lg:bottom-6
              xl:left-20
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-7
                bg-[var(--zen-gold)]

                sm:w-10
              "
            />

            <span
              className="
                text-[8px]
                font-medium
                uppercase tracking-[0.18em]

                text-[var(--muted)]

                sm:text-[9px]
                lg:text-[10px]
              "
            >
              The Zen Marketing Story
            </span>
          </motion.div>

          {/* ========================================
              BOTTOM RIGHT GLASS LABEL
          ======================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 15,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.9,
              ease,
            }}
            className="
              absolute bottom-6
              right-6 z-10

              hidden flex-col
              gap-1

              rounded-[14px]
              border border-white/30
              bg-black/35

              px-5 py-4

              text-white
              backdrop-blur-xl

              shadow-[0_8px_30px_rgba(0,0,0,0.12)]

              lg:flex
              xl:right-8 xl:bottom-8
            "
          >
            <span
              className="
                text-[9px]
                font-medium
                uppercase tracking-[0.16em]

                text-white/80
              "
            >
              Creativity Meets
            </span>

            <span
              className="
                text-[15px]
                font-semibold
                tracking-tight

                text-[#e4c987]
              "
            >
              Digital Expertise.
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
