
import { motion, useReducedMotion } from "motion/react";

import {
  CarFront,
  Hotel,
  Wrench,
  Building2,
  ShoppingBag,
  BriefcaseBusiness,
} from "lucide-react";

/* ========================================
   INDUSTRIES DATA
======================================== */

const industries = [
  {
    id: "transportation",
    title: "Transportation",
    icon: CarFront,
  },
  {
    id: "hospitality",
    title: "Hospitality & Tourism",
    icon: Hotel,
  },
  {
    id: "home-services",
    title: "Home Services",
    icon: Wrench,
  },
  {
    id: "real-estate",
    title: "Real Estate",
    icon: Building2,
  },
  {
    id: "ecommerce",
    title: "Retail & Ecommerce",
    icon: ShoppingBag,
  },
  {
    id: "professional-services",
    title: "Professional Services",
    icon: BriefcaseBusiness,
  },
];

/* ========================================
   ANIMATION CONFIGURATION
======================================== */

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   INDUSTRY CARD
======================================== */

function IndustryCard({
  industry,
  index,
  reduceMotion,
}) {
  const Icon = industry.icon;

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 20 }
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
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : index * 0.07,
        ease,
      }}
      className="
        group relative isolate
        flex h-full min-w-0
        flex-col items-center
        justify-center

        overflow-hidden
        rounded-[16px]

        border border-[var(--border-color)]
        bg-[var(--surface)]

        px-3 py-5
        sm:px-5 sm:py-6
        lg:py-7

        text-center

        transition-all duration-300

        hover:border-[var(--zen-gold)]/60
        hover:bg-[var(--background)]

        motion-safe:hover:-translate-y-1
      "
    >
      {/* SUBTLE HOVER BACKGROUND */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10

          bg-[var(--zen-gold-soft)]
          opacity-0

          transition-opacity duration-300
          group-hover:opacity-40
        "
      />

      {/* INDUSTRY ICON */}

      <div
        className="
          relative
          mb-3 flex

          h-[48px] w-[48px]
          min-h-[48px] min-w-[48px]

          shrink-0
          items-center justify-center

          rounded-[13px]

          bg-[var(--zen-gold-soft)]
          text-[var(--zen-gold)]

          transition-all duration-300

          sm:mb-4
          sm:h-[56px] sm:w-[56px]

          group-hover:bg-[var(--zen-gold)]
          group-hover:text-white

          dark:group-hover:text-[#171717]

          motion-safe:group-hover:scale-105
        "
      >
        <Icon
          size={26}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </div>

      {/* INDUSTRY TITLE */}

      <h3
        className="
          text-[13px]
          font-semibold
          leading-[1.5]

          text-[var(--foreground)]

          sm:text-[14px]
          lg:text-[16px]

          transition-colors duration-300
          group-hover:text-[var(--zen-gold)]
        "
      >
        {industry.title}
      </h3>

      {/* ANIMATED BOTTOM LINE */}

      <span
        aria-hidden="true"
        className="
          absolute bottom-0
          left-1/2

          h-[2px] w-0
          -translate-x-1/2

          rounded-full
          bg-[var(--zen-gold)]

          opacity-0

          transition-all duration-500

          group-hover:w-[45%]
          group-hover:opacity-100
        "
      />
    </motion.div>
  );
}

/* ========================================
   HOME INDUSTRIES SECTION
======================================== */

export default function HomeIndustries() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="industries"
      aria-labelledby="home-industries-heading"
      className="
        zen-section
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
          relative z-10
          mx-auto w-full
          max-w-[1350px]

          px-5 sm:px-8 lg:px-10
        "
      >
        {/* ========================================
            SECTION HEADER
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease,
          }}
          className="
            mx-auto mb-6
            max-w-[800px]
            text-center

            sm:mb-8
            lg:mb-9
          "
        >
          {/* EYEBROW */}

          <div
            className="
              mb-3 flex
              items-center justify-center
              gap-2.5
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-5
                bg-[var(--zen-gold)]
                sm:w-7
              "
            />

            <span
              className="
                text-[10px]
                font-semibold
                uppercase tracking-[0.18em]

                text-[var(--zen-gold)]

                sm:text-[11px]
              "
            >
              Industries We Serve
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-5
                bg-[var(--zen-gold)]
                sm:w-7
              "
            />
          </div>

          {/* MAIN HEADING */}

          <h2
            id="home-industries-heading"
            className="
              text-[22px]
              font-semibold
              leading-[1.3]
              tracking-tight

              sm:text-[26px]
              lg:text-[30px]
            "
          >
            Different Industries.{" "}

            <span className="text-[var(--zen-gold)]">
              One Creative Partner.
            </span>
          </h2>

          {/* SECTION DESCRIPTION */}

          <p
            className="
              mx-auto mt-3
              max-w-[650px]

              text-[13px]
              leading-relaxed

              text-[var(--muted)]

              sm:text-[14px]
              lg:text-[15px]
            "
          >
            Digital marketing strategies that connect
            with your industry and customers.
          </p>
        </motion.div>

        {/* ========================================
            RESPONSIVE INDUSTRIES GRID
        ======================================== */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(140px, 100%), 1fr))",
          }}
          className="
            w-full min-w-0
            items-stretch

            gap-3
            sm:gap-4
            lg:gap-5
          "
        >
          {industries.map((industry, index) => (
            <IndustryCard
              key={industry.id}
              industry={industry}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
