
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Target,
  MessageCircleMore,
  UsersRound,
  ChartNoAxesColumnIncreasing,
  Layers3,
  TrendingUp,
  ArrowRight,
  Play,
} from "lucide-react";

/* ========================================
   WHY CHOOSE US CONFIGURATION
======================================== */

const ease = [0.22, 1, 0.36, 1];

const benefits = [
  {
    id: "strategy",
    title: "Business Focused Strategies",
    description:
      "Marketing plans built to support your business goals and capture real opportunities.",
    Icon: Target,
  },
  {
    id: "communication",
    title: "Transparent Communication",
    description:
      "Clear updates and honest feedback keep you informed about your marketing progress.",
    Icon: MessageCircleMore,
  },
  {
    id: "team",
    title: "Dedicated Marketing Team",
    description:
      "A skilled team that works closely with you on campaigns and business growth.",
    Icon: UsersRound,
  },
  {
    id: "data",
    title: "Data Driven Decisions",
    description:
      "We use research and performance data to guide every important marketing decision.",
    Icon: ChartNoAxesColumnIncreasing,
  },
  {
    id: "solutions",
    title: "Customized Marketing Solutions",
    description:
      "Personalized services that fit your industry and meet your specific business needs.",
    Icon: Layers3,
  },
  {
    id: "growth",
    title: "Long Term Business Growth",
    description:
      "Focused marketing that builds visibility and supports lasting relationships with customers.",
    Icon: TrendingUp,
  },
];

/* ========================================
   HOME WHY CHOOSE US SECTION
======================================== */

export default function HomeWhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      aria-labelledby="home-why-choose-heading"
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
          BACKGROUND DECORATIONS
      ======================================== */}

      {/* Bottom Left Golden Curves */}

      <svg
        aria-hidden="true"
        viewBox="0 0 350 350"
        className="
          pointer-events-none absolute
          -bottom-28 -left-28
          h-[300px] w-[300px]
          rotate-90 fill-none
          text-[var(--zen-gold)]
          opacity-25
          sm:h-[350px] sm:w-[350px]
        "
      >
        {[155, 205, 255, 305].map((radius) => (
          <circle
            key={radius}
            cx="0"
            cy="350"
            r={radius}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Top Right Golden Curves */}

      <svg
        aria-hidden="true"
        viewBox="0 0 350 350"
        className="
          pointer-events-none absolute
          -right-28 -top-28
          h-[300px] w-[300px]
          fill-none
          text-[var(--zen-gold)]
          opacity-25
          sm:h-[350px] sm:w-[350px]
        "
      >
        {[155, 205, 255, 305].map((radius) => (
          <circle
            key={radius}
            cx="350"
            cy="0"
            r={radius}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Subtle Golden Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-40 -left-40
          h-[350px] w-[350px]
          rounded-full
          bg-[var(--zen-gold-soft)]
          opacity-30 blur-[110px]
        "
      />

      {/* ========================================
          MAIN CONTAINER
      ======================================== */}

      <div
        className="
          relative z-10 mx-auto
          grid w-full max-w-[1350px]
          grid-cols-1 items-center
          gap-10 px-5
          sm:gap-12 sm:px-8
          lg:grid-cols-[0.85fr_1.4fr]
          lg:gap-10 lg:px-10
          xl:gap-12
        "
      >
        {/* ========================================
            LEFT SIDE — SECTION INTRODUCTION
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, x: -30 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease,
          }}
          className="
            relative flex flex-col
            items-center text-center
            lg:items-start lg:text-left
          "
        >
          {/* Eyebrow */}

          <div
            className="
              mb-5 flex w-full
              items-center justify-center
              gap-3 lg:justify-start
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-7 shrink-0
                bg-[var(--zen-gold)]
                sm:w-10
              "
            />

            <span
              className="
                text-[10px]
                font-bold uppercase
                tracking-[0.18em]
                text-[var(--zen-gold)]
                sm:text-[11px]
              "
            >
              Why Choose Zen Marketing
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-7 shrink-0
                bg-[var(--zen-gold)]
                opacity-50
                sm:w-10
                lg:flex-1
              "
            />
          </div>

          {/* Main Heading */}

          <h2
            id="home-why-choose-heading"
            className="
              max-w-[650px]
              text-[22px]
              font-semibold
              leading-[1.3]
              tracking-tight
              sm:text-[26px]
              lg:text-[30px]
            "
          >
            A Marketing Partner

            <span className="mt-1 block">
              Focused on{" "}
              <span className="text-[var(--zen-gold)]">
                Your Growth
              </span>
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              mt-5 max-w-[550px]
              text-[13px]
              leading-[1.8]
              text-[var(--muted)]
              sm:text-[14px]
              lg:text-[15px]
            "
          >
            We go beyond basic marketing to understand
            what matters to your business. Our team brings
            strategy and creativity together with clear
            communication at every step. We focus on
            building your online presence and supporting
            lasting business growth.
          </p>

          {/* ========================================
              CTA BUTTONS
          ======================================== */}

          <div
            className="
              mt-8 flex w-full
              flex-wrap items-center
              justify-center gap-3
              lg:justify-start
            "
          >
            {/* Primary Button */}

            <Link
              to="/contact"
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
                sm:px-6 sm:text-[13px]
              "
            >
              Work With Our Team

              <ArrowRight
                size={17}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-1
                "
              />
            </Link>

            {/* Secondary Button */}

            <a
              href="#process"
              className="
                group inline-flex
                min-h-12 items-center
                justify-center gap-3
                whitespace-nowrap
                rounded-full
                border border-[var(--border-color)]
                bg-transparent
                px-5 py-3
                text-[12px]
                font-semibold
                text-[var(--foreground)]
                transition-all duration-300
                motion-safe:hover:-translate-y-1
                hover:border-[var(--zen-gold)]
                hover:bg-[var(--zen-gold-soft)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[var(--zen-gold)]
                sm:px-6 sm:text-[13px]
              "
            >
              <span
                className="
                  flex h-6 w-6 shrink-0
                  items-center justify-center
                  rounded-full
                  bg-[var(--zen-gold-soft)]
                  text-[var(--zen-gold)]
                "
              >
                <Play
                  size={11}
                  fill="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>

              See How We Work
            </a>
          </div>
        </motion.div>

        {/* ========================================
            RIGHT SIDE — SIX CORE BENEFITS
        ======================================== */}

        <div
          className="
            relative
            lg:border-l
            lg:border-[var(--zen-gold-soft)]
            lg:pl-10
            xl:pl-12
          "
        >
          <div
            className="
              grid grid-cols-1
              gap-3
              sm:grid-cols-2 sm:gap-4
              lg:gap-4
            "
          >
            {benefits.map((benefit, index) => {
              const { id, title, description, Icon } =
                benefit;

              return (
                <motion.article
                  key={id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 25 }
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
                    duration: reduceMotion ? 0 : 0.6,
                    delay: reduceMotion
                      ? 0
                      : index * 0.07,
                    ease,
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4 }
                  }
                  className="
                    group relative isolate
                    flex h-full
                    items-start gap-4
                    overflow-hidden
                    rounded-[18px]
                    border border-[var(--border-color)]
                    bg-[var(--surface)]
                    p-4
                    transition-[border-color,box-shadow]
                    duration-300
                    hover:border-[var(--zen-gold)]
                    hover:shadow-[0_10px_30px_rgba(169,135,67,0.08)]
                    sm:p-5
                    lg:gap-3 lg:p-4
                    xl:gap-4 xl:p-5
                    dark:hover:shadow-[0_10px_30px_rgba(0,0,0,0.15)]
                  "
                >
                  {/* Subtle Hover Accent */}

                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute -right-16 -bottom-16
                      h-32 w-32
                      rounded-full
                      bg-[var(--zen-gold-soft)]
                      opacity-0 blur-[40px]
                      transition-opacity duration-500
                      group-hover:opacity-70
                    "
                  />

                  {/* Benefit Icon */}

                  <div
                    className="
                      relative z-10
                      flex h-[48px] w-[48px]
                      shrink-0 items-center
                      justify-center
                      rounded-[14px]
                      border border-transparent
                      bg-[var(--zen-gold-soft)]
                      text-[var(--zen-gold)]
                      transition-colors duration-300
                      group-hover:border-[var(--zen-gold)]
                      sm:h-[52px] sm:w-[52px]
                      xl:h-[58px] xl:w-[58px]
                    "
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="
                        transition-transform duration-300
                        motion-safe:group-hover:scale-110
                      "
                    />
                  </div>

                  {/* Benefit Content */}

                  <div
                    className="
                      relative z-10
                      min-w-0 flex-1
                      text-left
                    "
                  >
                    <h3
                      className="
                        text-[14px]
                        font-semibold
                        leading-[1.4]
                        text-[var(--foreground)]
                        sm:text-[15px]
                        xl:text-[16px]
                      "
                    >
                      {title}
                    </h3>

                    <p
                      className="
                        mt-1.5
                        text-[12px]
                        leading-[1.65]
                        text-[var(--muted)]
                        sm:text-[13px]
                      "
                    >
                      {description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}