import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MousePointer2,
  Code2,
} from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "../assets/hero.webp";

/* ========================================
   HOME PAGE CONFIGURATION
======================================== */

const ease = [0.22, 1, 0.36, 1];

const heroServices = [
  {
    label: "SEO",
    Icon: Search,
  },
  {
    label: "Google Ads",
    Icon: MousePointer2,
  },
  {
    label: "Web Development",
    Icon: Code2,
  },
];

export default function Home() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : {
          opacity: 0,
          y: 32,
        },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: 0.8,
      delay,
      ease,
    },
  });

  return (
    <main
      id="home"
      className="
        min-h-screen
        bg-[var(--background)]
        text-[var(--foreground)]
        transition-colors duration-300
      "
    >
      {/* ========================================
          01. HERO SECTION
      ======================================== */}

      <section
        aria-labelledby="zen-hero-heading"
        className="
          relative isolate
          w-full overflow-hidden
          bg-[var(--background)]
        "
      >
        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute -left-40 top-0
            h-[500px] w-[500px]
            rounded-full
            bg-[var(--zen-gold-soft)]
            opacity-50 blur-[140px]
          "
        />

        {/* Main Hero Container */}
        <div
          className="
            relative mx-auto
            grid w-full
            max-w-[1350px]
            grid-cols-1
            items-center
            gap-10
            px-5
            pb-20 pt-12
            sm:px-8
            md:pt-16
            lg:min-h-[680px]
            lg:grid-cols-[1.05fr_1fr]
            lg:gap-6
            lg:px-10
            lg:pb-20
            xl:gap-8
          "
        >
          {/* ========================================
              HERO LEFT SIDE
          ======================================== */}

          <div
            className="
              relative z-20
              mx-auto w-full
              max-w-[650px]
              text-center
              lg:mx-0 lg:text-left
              order-last lg:order-first
            "
          >
            {/* Hero Eyebrow */}
            <motion.div
              {...fadeUp(0.08)}
              className="
                mb-7 flex
                items-center
                justify-center gap-4
                lg:justify-start
              "
            >
              <span
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.24em]
                  text-[var(--zen-gold)]
                  sm:text-[11px]
                "
              >
                Creative Digital Marketing Agency
              </span>

              <span
                aria-hidden="true"
                className="
                  hidden h-px w-12
                  bg-[var(--zen-gold)]
                  sm:block
                "
              />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              id="zen-hero-heading"
              {...fadeUp(0.17)}
              className="
                font-semibold
                tracking-[-0.045em]
                leading-[1.08]
                text-[40px]
                sm:text-[50px]
                md:text-[60px]
                lg:text-[54px]
                xl:text-[65px]
              "
            >
              <span className="block">Your Growth.</span>

              <span
                className="
                  mt-2 block
                  text-[var(--zen-gold)]
                "
              >
                Our Creative Edge.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              {...fadeUp(0.27)}
              className="
                mx-auto mt-7
                max-w-[510px]
                text-[14px]
                leading-[1.8]
                text-[var(--muted)]
                sm:text-[16px]
                lg:mx-0
              "
            >
              SEO, paid advertising, and websites that help businesses grow.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              {...fadeUp(0.37)}
              className="
                mt-9 flex
                w-full flex-nowrap
                items-center
                justify-center
                gap-2
                sm:gap-4
                lg:justify-start
              "
            >
              {/* Primary Button */}
              <Link
                to="/contact"
                className="
                whitespace-nowrap
                  group inline-flex
                  min-h-12 items-center
                  justify-center gap-5
                  rounded-full
                  bg-[#171717]
                  px-7 py-3
                  text-[14px]
                  font-semibold
                  text-white
                  shadow-[0_12px_30px_rgba(0,0,0,0.12)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                  dark:bg-[var(--zen-gold)]
                  dark:text-[#111111]
                  min-w-0 flex-1
                  gap-2 px-3
                  text-[11px]
                  sm:flex-none
                  sm:gap-5
                  sm:px-7
                  sm:text-[14px]
                "
              >
                Start Your Project
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </Link>

              {/* Secondary Button */}
              <Link
                to="/services"
                className="
                whitespace-nowrap
                  group inline-flex
                  min-h-12 items-center
                  justify-center gap-4
                  rounded-full
                  border border-[var(--zen-gold)]
                  bg-transparent
                  px-7 py-3
                  text-[14px]
                  font-semibold
                  text-[var(--foreground)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[var(--zen-gold-soft)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                  min-w-0 flex-1
                  gap-2 px-3
                  text-[11px]
                  sm:flex-none
                  sm:gap-5
                  sm:px-7
                  sm:text-[14px]
                "
              >
                Explore Services
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />
              </Link>
            </motion.div>

            {/* Service Badges */}
            <motion.div
              {...fadeUp(0.47)}
              className="
                mt-10 grid
                w-full grid-cols-3
                items-center
                gap-1.5
                sm:mt-12
                sm:flex
                sm:flex-wrap
                sm:justify-center
                sm:gap-3
                lg:justify-start
              "
            >
              {heroServices.map(({ label, Icon }) => (
                <span
                  key={label}
                  className="
                    inline-flex
                    min-w-0 items-center
                    justify-center
                    gap-1
                    whitespace-nowrap
                    rounded-full
                    border border-[var(--border-color)]
                    bg-[var(--surface)]
                    px-1.5 py-2
                    text-[9px]
                    font-medium
                    text-[var(--foreground)]
                    transition-colors duration-300
                    hover:border-[var(--zen-gold)]
                    hover:bg-[var(--zen-gold-soft)]
                    sm:gap-2.5
                    sm:px-4
                    sm:py-2.5
                    sm:text-[13px]
                  "
                >
                  <Icon
                    size={14}
                    aria-hidden="true"
                    className="
                    shrink-0
                    text-[var(--zen-gold)]
                    sm:h-[17px]
                    sm:w-[17px]
                    "
                  />

                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ========================================
              HERO RIGHT SIDE
          ======================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    x: 35,
                  }
            }
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.25,
              ease,
            }}
            className="
              relative mx-auto
              w-full max-w-[610px]
              px-3 py-9
              sm:px-5
              lg:px-0
              order-first lg:order-last
            "
          >
            {/* ========================================
                CUSTOM SVG IMAGE MASK
            ======================================== */}

            <svg width="0" height="0" aria-hidden="true" className="absolute">
              <defs>
                <clipPath
                  id="zen-hero-image-shape"
                  clipPathUnits="objectBoundingBox"
                >
                  <path
                    d="
                      M 0.36 0
                      H 0.89
                      C 0.96 0 1 0.05 1 0.12
                      V 0.88
                      C 1 0.96 0.96 1 0.88 1
                      H 0.12
                      C 0.05 1 0 0.95 0 0.87
                      V 0.40
                      C 0 0.33 0.05 0.29 0.12 0.29
                      H 0.19
                      C 0.26 0.29 0.29 0.24 0.29 0.17
                      V 0.12
                      C 0.29 0.05 0.32 0 0.36 0
                      Z
                    "
                  />
                </clipPath>
              </defs>
            </svg>

            {/* Golden Background Glow */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute bottom-5 left-0
                h-[48%] w-[68%]
                rounded-[60px]
                bg-[var(--zen-gold-soft)]
                blur-[20px]
              "
            />

            {/* ========================================
                PREMIUM GOLD DECORATIVE LINE
            ======================================== */}

            <svg
              aria-hidden="true"
              viewBox="0 0 640 640"
              preserveAspectRatio="none"
              className="
              pointer-events-none
              absolute
              -right-[60px]
              -top-[22px]
              z-0
              h-[calc(100%+44px)]
              w-[calc(100%+26px)]
              overflow-visible
              text-[var(--zen-gold)]
              // hidden lg:block
            "
            >
              {/* Top Curve */}
              <path
                d="
                  M 380 20
                  H 535
                  C 585 20 612 50 612 105
                  V 160
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Bottom Curve */}
              <path
                d="
                M 612 485
                V 535
                C 612 588 590 610 535 610
                H 455
                C 425 610 420 600 420 575
              "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* ========================================
    MOBILE GOLD DECORATIVE CURVES
======================================== */}

            <svg
              aria-hidden="true"
              viewBox="0 0 400 440"
              preserveAspectRatio="none"
              className="
    pointer-events-none
    absolute
    inset-0
    translate-x-1
    translate-y-2
    z-0
    h-full w-full
    overflow-visible
    text-[var(--zen-gold)]
    lg:hidden
  "
            >
              {/* Mobile Top Curve */}
              <path
                d="
    M 210 15
    H 325
    Q 385 15 385 75
    V 75
  "
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Mobile Bottom Curve */}
              <path
                d="
    M 385 375
    V 385
    Q 385 405 345 405
    H 260
    Q 245 405 245 385
  "
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Additional Soft Gold Panel */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute bottom-5 left-0
                h-[45%] w-[65%]
                rounded-[65px]
                bg-gradient-to-tr
                from-[var(--zen-gold-soft)]
                to-transparent
              "
            />

            {/* ========================================
                PREMIUM TEAM PHOTOGRAPHY
            ======================================== */}

            <motion.div
              className="
                relative z-10 w-full
  -translate-x-5
  lg:translate-x-0
              "
            >
              <div
                style={{
                  clipPath: "url(#zen-hero-image-shape)",
                  WebkitClipPath: "url(#zen-hero-image-shape)",
                }}
                className="
                  relative
                  aspect-[1/1.05]
                  w-full
                  overflow-hidden
                  sm:aspect-[1/0.95]
                  lg:aspect-[1/1.03]
                  xl:aspect-[1/0.96]
                "
              >
                {/* Image */}
                <img
                  src={heroImage}
                  alt="Zen Marketing creative team collaborating on a digital marketing project"
                  fetchPriority="high"
                  decoding="async"
                  className="
                    absolute inset-0
                    h-full w-full
                    object-cover
                    object-center
                    transition-transform
                    duration-700
                    hover:scale-[1.035]
                  "
                />

                {/* Warm Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute inset-0
                    bg-gradient-to-t
                    from-[#6f4518]/10
                    via-transparent
                    to-transparent
                  "
                />
              </div>
            </motion.div>

            {/* ========================================
                VERTICAL DECORATIVE TEXT
            ======================================== */}

            {/* ========================================
    VERTICAL DECORATIVE TEXT
======================================== */}

            <div
              aria-hidden="true"
              className="
    pointer-events-none
  absolute
  right-0
  lg:-right-8
  top-[100px]
  z-30
  block
  whitespace-nowrap
  text-[10px]
  lg:text-[10px]
  font-semibold
  uppercase
  tracking-[0.15em]
  lg:tracking-[0.28em]
  text-[var(--zen-gold)]
  [writing-mode:vertical-rl]
  "
            >
              Strategy / Creative / Performance
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          02. TRUSTED BRANDS / CLIENT LOGOS
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          03. ABOUT ZEN MARKETING
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          04. OUR SERVICES
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          05. WHY CHOOSE ZEN MARKETING
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          06. OUR WORK / PORTFOLIO
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          07. OUR PROCESS
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          08. RESULTS / CASE STUDIES
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          09. CLIENT TESTIMONIALS
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          10. FAQ SECTION
      ======================================== */}

      {/* Future Section */}

      {/* ========================================
          11. FINAL CALL TO ACTION
      ======================================== */}

      {/* Future Section */}
    </main>
  );
}
