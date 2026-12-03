
import { motion, useReducedMotion } from "motion/react";

import {
  Lightbulb,
  Layers,
  TrendingUp,
  Asterisk,
  ArrowUpRight,
} from "lucide-react";

/* =========================================
   JOURNEY CHAPTERS DATA
========================================= */

const chapters = [
  {
    number: "01",
    title: "Where It Begins",
    description:
      "A belief that creative ideas can solve real business challenges and bring meaningful opportunities to life.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Building the Foundation",
    description:
      "Connecting marketing knowledge with creative thinking and technical skills to create purposeful digital experiences.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Growing Together",
    description:
      "Working with businesses across industries and learning from every project to build stronger professional relationships.",
    icon: TrendingUp,
  },
  {
    number: "04",
    title: "The Next Chapter",
    description:
      "New ideas and stronger partnerships guide our ambition to create more meaningful digital experiences.",
    icon: Asterisk,
    featured: true,
  },
];

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   INDIVIDUAL TIMELINE CHAPTER
========================================= */

function JourneyChapter({
  chapter,
  index,
  reduceMotion,
}) {
  const Icon = chapter.icon;

  return (
    <motion.li
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : index * 0.12,
        ease,
      }}
      className="
        group relative min-w-0
        grid grid-cols-[48px_minmax(0,1fr)]
        gap-x-4 gap-y-3
        md:flex md:flex-col
        md:items-center md:gap-5
      "
    >

      {/* ==============================
          CHAPTER NUMBER
      ============================== */}

      <span
        className="
          col-start-2 row-start-1
          text-[10px] sm:text-[11px]
          font-medium uppercase
          tracking-[0.18em]
          text-[var(--zen-gold)]
          md:text-center
        "
      >
        Chapter {chapter.number}
      </span>

      {/* ==============================
          TIMELINE ICON
      ============================== */}

      <div
        className="
          relative z-10
          col-start-1 row-start-1 row-span-2
          flex justify-center
          md:w-full
        "
      >
        <div
          className={`
            relative flex
            h-12 w-12 shrink-0
            items-center justify-center
            rounded-full border
            border-[var(--zen-gold)]
            ring-[5px]
            ring-[var(--background)]
            transition-all duration-500
            md:h-14 md:w-14
            lg:h-16 lg:w-16
            md:ring-[7px]
            motion-safe:group-hover:scale-110
            group-hover:bg-[#a98743]
            group-hover:text-white
            ${
              chapter.featured
                ? `
                  bg-[#19191f]
                  text-[#d8b96c]
                `
                : `
                  bg-[var(--background)]
                  text-[var(--zen-gold)]
                `
            }
          `}
        >
          <Icon
            aria-hidden="true"
            strokeWidth={1.4}
            className="
              h-5 w-5
              md:h-6 md:w-6
              lg:h-7 lg:w-7
              transition-transform duration-500
              motion-safe:group-hover:-rotate-6
            "
          />

          {/* Featured Chapter Accent */}

          {chapter.featured && (
            <span
              aria-hidden="true"
              className="
                absolute -right-0.5 -top-0.5
                h-3 w-3 rounded-full
                border-2
                border-[var(--background)]
                bg-[#d8b96c]
              "
            />
          )}
        </div>
      </div>

      {/* ==============================
          CHAPTER CONTENT CARD
      ============================== */}

      <div
        className={`
          relative isolate
          col-start-2 row-start-2
          flex w-full flex-1 flex-col
          overflow-hidden
          rounded-[16px] sm:rounded-[20px]
          border
          bg-[var(--surface)]
          p-4 sm:p-5 lg:p-6
          transition-all duration-500
          motion-safe:group-hover:-translate-y-1
          group-hover:border-[var(--zen-gold)]
          group-hover:shadow-lg
          ${
            chapter.featured
              ? "border-[var(--zen-gold)]"
              : "border-[var(--border-color)]"
          }
        `}
      >

        {/* Decorative Card Number */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute -bottom-5 -right-1
            -z-10
            select-none
            text-[90px] lg:text-[110px]
            font-bold leading-none
            text-[var(--zen-gold)]
            opacity-[0.06]
          "
        >
          {chapter.number}
        </span>

        {/* Chapter Heading */}

        <h3
          className="
            text-[16px] sm:text-[17px]
            lg:text-[19px]
            font-semibold
            leading-[1.4]
            text-[var(--foreground)]
          "
        >
          {chapter.title}
        </h3>

        {/* Gold Decorative Line */}

        <span
          aria-hidden="true"
          className="
            mt-3 h-[2px] w-7
            rounded-full
            bg-[var(--zen-gold)]
            transition-all duration-500
            group-hover:w-12
          "
        />

        {/* Chapter Description */}

        <p
          className="
            mt-3
            text-[13px] lg:text-[14px]
            leading-[1.85]
            text-[var(--muted)]
          "
        >
          {chapter.description}
        </p>

      </div>

    </motion.li>
  );
}

/* =========================================
   DECORATIVE BANNER PATTERN
========================================= */

function BannerPattern() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        -right-20 -top-28
        h-[280px] w-[280px]
        sm:h-[340px] sm:w-[340px]
        rounded-full
      "
    >
      {[0, 1, 2, 3, 4].map((ring) => (
        <div
          key={ring}
          style={{
            inset: `${ring * 22}px`,
          }}
          className="
            absolute rounded-full
            border border-[#d8b96c]/15
          "
        />
      ))}
    </div>
  );
}

/* =========================================
   BOTTOM JOURNEY BANNER
========================================= */

function JourneyBanner({ reduceMotion }) {
  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        ease,
      }}
      className="
        group relative isolate
        mt-7 sm:mt-9 lg:mt-10
        flex items-center
        gap-4 sm:gap-5 lg:gap-6
        overflow-hidden
        rounded-[20px] sm:rounded-[24px]
        border border-[#d8b96c]/25
        bg-[#19191f]
        p-5 sm:p-6 lg:p-8
      "
    >

      {/* Decorative Background */}

      <BannerPattern />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-32 -left-20
          h-64 w-64 rounded-full
          bg-[#d8b96c]/10
          blur-[80px]
        "
      />

      {/* Brand Icon */}

      <div
        className="
          relative z-10
          flex h-12 w-12 shrink-0
          items-center justify-center
          rounded-xl
          border border-[#d8b96c]/25
          bg-[#d8b96c]/10
          sm:h-16 sm:w-16
          lg:h-[72px] lg:w-[72px]
          sm:rounded-2xl
        "
      >
        <Asterisk
          aria-hidden="true"
          strokeWidth={1.3}
          className="
            h-8 w-8
            sm:h-10 sm:w-10
            lg:h-12 lg:w-12
            text-[#d8b96c]
            transition-transform duration-700
            motion-safe:group-hover:rotate-90
          "
        />
      </div>

      {/* Banner Content */}

      <div className="relative z-10 min-w-0 flex-1">

        <span
          className="
            text-[9px] sm:text-[10px]
            lg:text-xs
            font-medium uppercase
            tracking-[0.18em]
            text-[#d8b96c]
          "
        >
          The Journey Continues
        </span>

        <p
          className="
            mt-1.5
            text-[17px] sm:text-[22px]
            lg:text-[26px]
            font-medium
            leading-[1.35]
            tracking-[-0.02em]
            text-white
          "
        >
          Still Creating. Still Growing.
        </p>

      </div>

      {/* Decorative Arrow */}

      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={1.4}
        className="
          relative z-10
          h-6 w-6 shrink-0
          sm:h-8 sm:w-8
          lg:h-10 lg:w-10
          text-[#d8b96c]
          transition-transform duration-500
          motion-safe:group-hover:translate-x-1
          motion-safe:group-hover:-translate-y-1
        "
      />

    </motion.div>
  );
}

/* =========================================
   MAIN OUR JOURNEY SECTION
========================================= */

export default function AboutJourney() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="our-journey"
      aria-labelledby="our-journey-heading"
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
            SECTION HEADER
        ===================================== */}

        <motion.header
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease,
          }}
          className="
            mx-auto mb-8
            max-w-[650px]
            text-center
            sm:mb-10 lg:mb-12
          "
        >

          {/* Eyebrow Label */}

          <div
            className="
              mb-4 flex items-center
              justify-center gap-3
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-6 sm:w-9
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
              The Road We Travel
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-6 sm:w-9
                bg-[var(--zen-gold)]
              "
            />
          </div>

          {/* H2 Heading */}

          <h2
            id="our-journey-heading"
            className="
              text-[22px] sm:text-[26px]
              lg:text-[30px]
              font-semibold
              leading-[1.25]
              tracking-[-0.025em]
            "
          >
            Every Step Has

            <span
              className="
                block
                text-[var(--zen-gold)]
              "
            >
              A Story Behind It.
            </span>
          </h2>

          {/* Section Description */}

          <p
            className="
              mx-auto mt-4
              max-w-[540px]
              text-[14px] lg:text-[15px]
              leading-[1.85]
              text-[var(--muted)]
            "
          >
            Our journey reflects a commitment to meaningful
            digital work. Each chapter represents our passion
            for creativity and the relationships we aim to
            build with businesses.
          </p>

        </motion.header>

        {/* =====================================
            RESPONSIVE TIMELINE
        ===================================== */}

        <div className="relative">

          {/* Mobile Vertical Connecting Line */}

          <motion.div
            aria-hidden="true"
            initial={{
              scaleY: reduceMotion ? 1 : 0,
            }}
            whileInView={{
              scaleY: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              ease,
            }}
            className="
              pointer-events-none
              absolute left-[23.5px]
              top-6 bottom-6
              w-px origin-top
              bg-linear-to-b
              from-[#a98743]
              to-[#d8b96c]
              md:hidden
            "
          />

          {/* Desktop Horizontal Connecting Line */}

          <motion.div
            aria-hidden="true"
            initial={{
              scaleX: reduceMotion ? 1 : 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1.3,
              ease,
            }}
            className="
              pointer-events-none
              absolute
              left-[12%] right-[12%]
              top-[64.5px]
              lg:top-[70px]
              hidden h-px
              origin-left
              bg-linear-to-r
              from-[#a98743]
              to-[#d8b96c]
              md:block
            "
          />

          {/* Timeline Chapters */}

          <ol
            className="
              relative grid
              grid-cols-1
              gap-6
              md:grid-cols-4
              md:items-stretch
              md:gap-4 lg:gap-6
            "
          >
            {chapters.map((chapter, index) => (
              <JourneyChapter
                key={chapter.number}
                chapter={chapter}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </ol>

        </div>

        {/* =====================================
            BOTTOM BRAND BANNER
        ===================================== */}

        <JourneyBanner reduceMotion={reduceMotion} />

      </div>
    </section>
  );
}
