
import { motion, useReducedMotion } from "motion/react";

import {
  Target,
  MessagesSquare,
  Layers,
  TrendingUp,
  Handshake,
  Asterisk,
  ArrowUpRight,
} from "lucide-react";

/* =========================================
   WHY CHOOSE US DATA
========================================= */

const advantages = [
  {
    number: "01",
    title: "Strategies Built for You",
    description:
      "Your business goals and customer needs shape every marketing decision we make.",
    icon: Target,
  },
  {
    number: "02",
    title: "Transparent Communication",
    description:
      "Clear updates and honest conversations keep you connected with your project.",
    icon: MessagesSquare,
  },
  {
    number: "03",
    title: "Connected Digital Expertise",
    description:
      "Marketing and creative thinking come together with technology under one roof.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Performance With Purpose",
    description:
      "Meaningful performance data guides our decisions and helps identify new opportunities.",
    icon: TrendingUp,
  },
  {
    number: "05",
    title: "Long Term Partnerships",
    description:
      "We value professional relationships that extend beyond individual campaigns and projects.",
    icon: Handshake,
  },
];

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   INDIVIDUAL ADVANTAGE CARD
========================================= */

function AdvantageCard({
  item,
  index,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : 22,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : index * 0.09,
        ease,
      }}
      className="
        group relative isolate
        flex flex-1 items-center
        gap-3 sm:gap-4 lg:gap-5
        overflow-hidden
        rounded-[14px] sm:rounded-[18px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-3.5 sm:p-4 lg:p-5
        transition-[border-color,box-shadow,translate]
        duration-300
        hover:border-[var(--zen-gold)]
        hover:shadow-md
        motion-safe:lg:hover:translate-x-1
      "
    >

      {/* Decorative Hover Accent */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute bottom-0 left-0 top-0
          w-[3px]
          origin-bottom scale-y-0
          bg-[var(--zen-gold)]
          transition-transform duration-300
          motion-safe:group-hover:scale-y-100
        "
      />

      {/* Advantage Icon */}

      <div
        className="
          relative
          flex h-11 w-11
          shrink-0 items-center
          justify-center
          rounded-xl
          border border-[var(--zen-gold)]/20
          bg-[var(--zen-gold-soft)]
          text-[var(--zen-gold)]
          transition-colors duration-300
          sm:h-13 sm:w-13
          lg:h-14 lg:w-14
          group-hover:border-[#a98743]
          group-hover:bg-[#a98743]
          group-hover:text-white
        "
      >
        <Icon
          aria-hidden="true"
          strokeWidth={1.5}
          className="
            h-[22px] w-[22px]
            sm:h-6 sm:w-6
            lg:h-7 lg:w-7
            transition-transform duration-500
            motion-safe:group-hover:scale-110
            motion-safe:group-hover:-rotate-6
          "
        />
      </div>

      {/* Advantage Content */}

      <div className="min-w-0 flex-1">

        <h3
          className="
            text-[14px] sm:text-[16px]
            lg:text-[17px]
            font-semibold
            leading-[1.4]
            text-[var(--foreground)]
          "
        >
          {item.title}
        </h3>

        <p
          className="
            mt-1.5
            text-[12px] sm:text-[13px]
            lg:text-[14px]
            leading-[1.7]
            text-[var(--muted)]
          "
        >
          {item.description}
        </p>

      </div>

      {/* Advantage Number */}

      <div
        aria-hidden="true"
        className="
          flex shrink-0 flex-col
          items-center gap-2
          self-center
        "
      >
        <span
          className="
            text-[10px] sm:text-xs
            font-medium
            text-[var(--zen-gold)]
          "
        >
          {item.number}
        </span>

        <span
          className="
            h-5 w-px
            bg-[var(--border-color)]
            transition-colors duration-300
            group-hover:bg-[var(--zen-gold)]
          "
        />
      </div>

    </motion.article>
  );
}

/* =========================================
   CINEMATIC FEATURE IMAGE
========================================= */

function AdvantageImage({ reduceMotion }) {
  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : -25,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        ease,
      }}
      className="
        group relative isolate
        min-h-[320px]
        sm:min-h-[420px]
        lg:min-h-[500px]
        h-full w-full
        overflow-hidden
        rounded-[20px] sm:rounded-[26px]
        border border-[var(--border-color)]
        bg-[#19191f]
      "
    >

      {/* Main Workspace Image */}

      <img
        src="/images/about/about-why-choose-us.webp"
        alt="Modern creative workspace with collaborative office seating"
        width={1000}
        height={1200}
        loading="lazy"
        decoding="async"
        className="
          absolute inset-0
          h-full w-full object-cover
          object-center
          transition-transform duration-1000
          motion-safe:group-hover:scale-105
        "
      />

      {/* Cinematic Gradient Overlay */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-10
          bg-linear-to-t
          from-[#111117]
          via-[#111117]/35
          to-black/10
        "
      />

      {/* Secondary Image Overlay */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-10
          bg-linear-to-r
          from-black/20
          to-transparent
        "
      />

      {/* Top Floating Glass Label */}

      <div
        className="
          absolute left-4 top-4 z-20
          sm:left-6 sm:top-6
          lg:left-7 lg:top-7
          inline-flex items-center gap-2
          rounded-full
          border border-white/30
          bg-black/25
          px-3.5 py-2
          sm:px-4 sm:py-2.5
          backdrop-blur-xl
        "
      >
        <Asterisk
          aria-hidden="true"
          size={17}
          strokeWidth={1.4}
          className="text-[#d8b96c]"
        />

        <span
          className="
            text-[9px] sm:text-[11px]
            font-medium uppercase
            tracking-[0.15em]
            text-white
          "
        >
          The Zen Advantage
        </span>
      </div>

      {/* Top Right Decorative Number */}

      <span
        aria-hidden="true"
        className="
          absolute right-5 top-6 z-20
          sm:right-7 sm:top-8
          text-[10px] sm:text-xs
          tracking-[0.2em]
          text-white/70
        "
      >
        Z / 01
      </span>

      {/* =====================================
          BOTTOM IMAGE CONTENT
      ===================================== */}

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
          delay: reduceMotion ? 0 : 0.2,
          ease,
        }}
        className="
          absolute bottom-0
          left-0 right-0 z-20
          p-5 sm:p-7 lg:p-9
        "
      >

        {/* Decorative Label */}

        <div className="flex items-center gap-3">

          <span
            aria-hidden="true"
            className="
              h-px w-7 sm:w-10
              bg-[#d8b96c]
            "
          />

          <span
            className="
              text-[9px] sm:text-[11px]
              font-medium uppercase
              tracking-[0.16em]
              text-[#d8b96c]
            "
          >
            Built on Understanding
          </span>

        </div>

        {/* Main Image Heading */}

        <p
          className="
            mt-4
            text-[24px] sm:text-[30px]
            lg:text-[36px]
            font-semibold
            leading-[1.2]
            tracking-[-0.035em]
            text-white
          "
        >
          Your Business.

          <span
            className="
              block text-[#d8b96c]
            "
          >
            Our Shared Purpose.
          </span>
        </p>

        {/* Image Bottom Description */}

        <div
          className="
            mt-5 sm:mt-6
            flex items-end
            justify-between gap-3
            border-t border-white/20
            pt-4 sm:pt-5
          "
        >
          <p
            className="
              text-[12px] sm:text-[14px]
              leading-[1.8]
              text-white/75
            "
          >
            Real people. Thoughtful strategies.

            <span className="block">
              Meaningful digital work.
            </span>
          </p>

          {/* Decorative Arrow */}

          <div
            aria-hidden="true"
            className="
              flex h-10 w-10
              shrink-0 items-center
              justify-center
              rounded-full
              border border-white/25
              bg-white/10
              backdrop-blur-lg
              sm:h-12 sm:w-12
              transition-colors duration-300
              group-hover:border-[#a98743]
              group-hover:bg-[#a98743]
            "
          >
            <ArrowUpRight
              strokeWidth={1.5}
              className="
                h-5 w-5
                sm:h-6 sm:w-6
                text-[#d8b96c]
                transition-colors duration-300
                group-hover:text-white
              "
            />
          </div>

        </div>

      </motion.div>

    </motion.div>
  );
}

/* =========================================
   MAIN WHY CHOOSE US SECTION
========================================= */

export default function AboutWhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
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
            mb-7 sm:mb-9 lg:mb-10
            grid grid-cols-1
            items-end gap-4
            md:grid-cols-[1.1fr_0.9fr]
            md:gap-10
          "
        >

          {/* Left Heading */}

          <div>

            {/* Eyebrow */}

            <div
              className="
                mb-4 flex items-center
                gap-2.5
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-2 w-2 rounded-full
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
                The Zen Difference
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Main H2 Heading */}

            <h2
              id="why-choose-us-heading"
              className="
                text-[22px] sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
                text-[var(--foreground)]
              "
            >
              Not Just Another Agency.

              <span
                className="
                  block text-[var(--zen-gold)]
                "
              >
                A Partner in Your Growth.
              </span>
            </h2>

          </div>

          {/* Right Introduction */}

          <div
            className="
              md:border-l
              md:border-[var(--border-color)]
              md:pl-7 lg:pl-10
            "
          >
            <p
              className="
                max-w-[470px]
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              Good partnerships begin with trust and a
              shared understanding of your business goals.
              At Zen Marketing LLC, we bring creative
              thinking and practical digital strategies
              together to support meaningful business
              growth.
            </p>
          </div>

        </motion.header>

        {/* =====================================
            MAIN TWO COLUMN LAYOUT
        ===================================== */}

        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-5 sm:gap-7
            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-8 xl:gap-10
          "
        >

          {/* Left Cinematic Image */}

          <AdvantageImage
            reduceMotion={reduceMotion}
          />

          {/* Right Advantage Cards */}

          <div
            className="
              flex min-w-0
              flex-col
              gap-2.5 sm:gap-3
              lg:gap-3.5
            "
          >
            {advantages.map((item, index) => (
              <AdvantageCard
                key={item.number}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

        </div>

        {/* =====================================
            BOTTOM BRAND SIGNATURE
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 12,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease,
          }}
          className="
            mt-7 sm:mt-9
            flex items-center
            justify-center gap-2.5
            sm:gap-5
          "
        >

          <span
            aria-hidden="true"
            className="
              h-px flex-1
              bg-[var(--border-color)]
            "
          />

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
              text-[8px] sm:text-[10px]
              lg:text-[11px]
              font-medium uppercase
              tracking-[0.1em]
              sm:tracking-[0.18em]
              text-[var(--gold)]
              text-[var(--zen-gold)]
            "
          >
            Your Goals. Our Focus. Shared Progress.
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

          <span
            aria-hidden="true"
            className="
              h-px flex-1
              bg-[var(--border-color)]
            "
          />

        </motion.div>

      </div>
    </section>
  );
}
