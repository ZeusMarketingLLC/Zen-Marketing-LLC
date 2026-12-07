
import { motion, useReducedMotion } from "motion/react";

import {
  Search,
  CodeXml,
  Palette,
  ArrowUpRight,
  Asterisk,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   SERVICE CATEGORIES
======================================== */

const categories = [
  {
    number: "01",
    title: "Be Found.",
    label: "Digital Marketing",
    icon: Search,
    href: "#digital-marketing",
  },
  {
    number: "02",
    title: "Be Experienced.",
    label: "Web & Technology",
    icon: CodeXml,
    href: "#web-technology",
  },
  {
    number: "03",
    title: "Be Remembered.",
    label: "Creative & Branding",
    icon: Palette,
    href: "#creative-branding",
  },
];

/* ========================================
   COMPACT IMAGE CONTAINER
======================================== */

function OverviewVisual({ reduceMotion }) {
  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : -20,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        ease,
      }}
      className="
        relative order-1
        min-w-0
        pr-2 pb-2
        sm:pr-3 sm:pb-3
      "
    >
      {/* Gold Offset Border */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          translate-x-1 translate-y-1
          rounded-[20px]
          border border-[var(--zen-gold)]/50
          sm:translate-x-1.5
          sm:translate-y-1.5
        "
      />

      {/* Main Image Card */}

      <div
        className="
          group relative isolate
          h-[280px]
          sm:h-[320px]
          lg:h-[350px]
          overflow-hidden
          rounded-[18px]
          sm:rounded-[22px]
          bg-[#19191f]
        "
      >
        {/* Editorial Image */}

        <img
          src="/images/services/services-overview.webp"
          alt="Creative workspace with desks and digital workstations"
          loading="lazy"
          decoding="async"
          className="
            absolute inset-0
            h-full w-full
            object-cover object-center
            transition-transform duration-700
            motion-safe:group-hover:scale-105
          "
        />

        {/* Image Overlay */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            bg-gradient-to-t
            from-black/90
            via-black/10
            to-black/15
          "
        />

        {/* Top Floating Label */}

        <div
          className="
            absolute left-3 top-3
            sm:left-4 sm:top-4
            flex items-center gap-2
            rounded-full
            border border-white/20
            bg-black/30
            px-3 py-2
            backdrop-blur-md
          "
        >
          <span
            aria-hidden="true"
            className="
              h-1.5 w-1.5
              shrink-0 rounded-full
              bg-[#d8b96c]
            "
          />

          <span
            className="
              text-[8px] sm:text-[9px]
              font-medium uppercase
              tracking-[0.12em]
              text-white
            "
          >
            The Creative Perspective
          </span>
        </div>

        {/* =====================================
            BOTTOM EDITORIAL CAPTION
        ===================================== */}

        <div
          className="
            absolute inset-x-0 bottom-0
            p-4 sm:p-5
            text-white
          "
        >
          <div
            className="
              mb-2 flex
              items-center gap-2
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-6
                bg-[#d8b96c]
              "
            />

            <span
              className="
                text-[9px] sm:text-[10px]
                font-medium uppercase
                tracking-[0.16em]
                text-[#d8b96c]
              "
            >
              The Zen Approach
            </span>
          </div>

          <div
            className="
              flex items-end
              justify-between gap-3
            "
          >
            <div>
              <div
                className="
                  text-[20px]
                  sm:text-[23px]
                  lg:text-[25px]
                  font-semibold
                  leading-tight
                  tracking-tight
                "
              >
                Ideas Made Real.
              </div>

              <span
                className="
                  mt-1.5 block
                  text-[11px]
                  sm:text-[12px]
                  leading-relaxed
                  text-white/70
                "
              >
                Strategy meets creative execution.
              </span>
            </div>

            {/* Zen Decorative Symbol */}

            <span
              aria-hidden="true"
              className="
                flex h-9 w-9
                sm:h-11 sm:w-11
                shrink-0
                items-center justify-center
                rounded-full
                border border-[#d8b96c]/40
                bg-white/5
                backdrop-blur-md
              "
            >
              <Asterisk
                size={23}
                strokeWidth={1.4}
                className="
                  text-[#d8b96c]
                  transition-transform duration-700
                  motion-safe:group-hover:rotate-90
                "
              />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ========================================
   COMPACT CATEGORY ROW
======================================== */

function CategoryRow({ item }) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      className="
        group flex
        w-full items-center
        gap-3 sm:gap-4
        border-b
        border-[var(--border-color)]
        px-1.5 py-2.5
        sm:py-3
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
        hover:bg-[var(--zen-gold-soft)]
        focus-visible:outline-2
        focus-visible:outline-[var(--zen-gold)]
      "
    >
      {/* Category Number */}

      <span
        aria-hidden="true"
        className="
          shrink-0
          text-[10px] sm:text-xs
          text-[var(--zen-gold)]
        "
      >
        {item.number}
      </span>

      {/* Category Icon */}

      <span
        className="
          flex h-8 w-8
          shrink-0
          items-center justify-center
          rounded-lg
          bg-[var(--zen-gold-soft)]
          text-[var(--zen-gold)]
          transition-colors duration-300
          group-hover:bg-[var(--zen-gold)]
          group-hover:text-[var(--background)]
        "
      >
        <Icon
          size={17}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </span>

      {/* Category Title & Description */}

      <div
        className="
          min-w-0 flex-1
          flex flex-col
          gap-0.5
          sm:flex-row
          sm:items-center
          sm:gap-3
        "
      >
        <span
          className="
            text-[13px]
            sm:text-[14px]
            lg:text-[15px]
            font-medium leading-snug
            transition-colors duration-300
            group-hover:text-[var(--zen-gold)]
          "
        >
          {item.title}
        </span>

        <span
          className="
            text-[10px]
            sm:text-[11px]
            text-[var(--muted)]
          "
        >
          {item.label}
        </span>
      </div>

      {/* Category Arrow */}

      <ArrowUpRight
        size={18}
        strokeWidth={1.5}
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
  );
}

/* ========================================
   MAIN SERVICES OVERVIEW SECTION
======================================== */

export default function ServicesOverview() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services-overview"
      aria-labelledby="services-overview-heading"
      className="
        zen-section relative
        w-full overflow-hidden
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
        <div
          className="
            grid grid-cols-1
            items-center
            gap-6 sm:gap-8
            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-12
          "
        >
          {/* =====================================
              LEFT SIDE — EDITORIAL IMAGE
          ===================================== */}

          <OverviewVisual
            reduceMotion={reduceMotion}
          />

          {/* =====================================
              RIGHT SIDE — OVERVIEW CONTENT
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              ease,
            }}
            className="order-2 min-w-0"
          >
            {/* Section Eyebrow */}

            <div
              className="
                mb-3 flex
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
                  text-[10px] sm:text-[11px]
                  font-medium uppercase
                  tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                Our Digital Expertise
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Section Heading */}

            <h2
              id="services-overview-heading"
              className="
                text-[22px]
                sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
              "
            >
              More Than Services.

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                Solutions With Purpose.
              </span>
            </h2>

            {/* =====================================
                SECTION INTRODUCTION
            ===================================== */}

            <div
              className="
                mt-3
                max-w-[540px]
                space-y-2.5
              "
            >
              <p
                className="
                  text-[14px]
                  lg:text-[15px]
                  leading-[1.8]
                  text-[var(--muted)]
                "
              >
                Zen Marketing LLC brings digital marketing
                and creative technology together under one
                agency. We help businesses build their
                online presence through services that reflect
                their goals and customer needs.
              </p>

              <p
                className="
                  text-[14px]
                  lg:text-[15px]
                  leading-[1.8]
                  text-[var(--muted)]
                "
              >
                From search visibility to website development
                and brand identity, our services work together
                to support your digital presence.
              </p>
            </div>

            {/* =====================================
                SERVICE CATEGORY DIRECTORY
            ===================================== */}

            <div
              className="
                mt-4 sm:mt-5
                border-t
                border-[var(--border-color)]
              "
            >
              {categories.map((item) => (
                <CategoryRow
                  key={item.number}
                  item={item}
                />
              ))}
            </div>

            {/* Compact Brand Signature */}

            <div
              className="
                mt-4
                flex items-center gap-2
              "
            >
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
                  text-[10px]
                  sm:text-[11px]
                  text-[var(--muted)]
                "
              >
                Connected Expertise. Clear Purpose.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
