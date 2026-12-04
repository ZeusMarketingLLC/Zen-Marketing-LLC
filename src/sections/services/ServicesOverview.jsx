
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Asterisk,
  ArrowUpRight,
  Search,
  CodeXml,
  Palette,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   SERVICE CATEGORY DATA
========================================= */

const categories = [
  {
    number: "01",
    title: "Be Found.",
    description: "Digital Marketing",
    icon: Search,
    href: "#digital-marketing",
  },
  {
    number: "02",
    title: "Be Experienced.",
    description: "Web & Technology",
    icon: CodeXml,
    href: "#web-technology",
  },
  {
    number: "03",
    title: "Be Remembered.",
    description: "Creative & Branding",
    icon: Palette,
    href: "#creative-branding",
  },
];

/* =========================================
   SERVICE CATEGORY ROW
========================================= */

function CategoryRow({
  item,
  index,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <motion.a
      href={item.href}
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : 18,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : index * 0.1,
        ease,
      }}
      className="
        group relative isolate
        flex w-full items-center
        gap-3 sm:gap-4 lg:gap-5
        overflow-hidden
        border-b
        border-[var(--border-color)]
        py-4 sm:py-5
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[var(--zen-gold)]
      "
    >

      {/* Animated Hover Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-linear-to-r
          from-[var(--zen-gold-soft)]
          to-transparent
          opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Category Number */}

      <span
        aria-hidden="true"
        className="
          w-7 sm:w-9
          shrink-0
          text-[17px] sm:text-[20px]
          lg:text-[23px]
          font-medium
          text-[var(--zen-gold)]
        "
      >
        {item.number}
      </span>

      {/* Category Icon */}

      <div
        className="
          flex h-10 w-10
          sm:h-12 sm:w-12
          lg:h-13 lg:w-13
          shrink-0 items-center
          justify-center
          rounded-xl
          border
          border-[var(--zen-gold)]/20
          bg-[var(--zen-gold-soft)]
          text-[var(--zen-gold)]
          transition-colors duration-300
          group-hover:border-[#a98743]
          group-hover:bg-[#a98743]
          group-hover:text-white
        "
      >
        <Icon
          aria-hidden="true"
          strokeWidth={1.5}
          className="
            h-5 w-5
            sm:h-6 sm:w-6
            transition-transform duration-300
            motion-safe:group-hover:scale-110
          "
        />
      </div>

      {/* Category Content */}

      <div className="min-w-0 flex-1">

        <h3
          className="
            text-[15px]
            sm:text-[17px]
            lg:text-[19px]
            font-semibold
            leading-[1.4]
            text-[var(--foreground)]
            transition-colors duration-300
            group-hover:text-[var(--zen-gold)]
          "
        >
          {item.title}
        </h3>

        <p
          className="
            mt-1
            text-[12px] sm:text-[13px]
            lg:text-[14px]
            leading-[1.6]
            text-[var(--muted)]
          "
        >
          {item.description}
        </p>

      </div>

      {/* Category Arrow */}

      <div
        className="
          flex h-9 w-9
          sm:h-11 sm:w-11
          shrink-0 items-center
          justify-center
          rounded-full
          border border-[var(--border-color)]
          bg-[var(--background)]
          transition-colors duration-300
          group-hover:border-[#a98743]
          group-hover:bg-[#a98743]
        "
      >
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="
            h-[18px] w-[18px]
            sm:h-5 sm:w-5
            text-[var(--zen-gold)]
            transition-all duration-300
            group-hover:text-white
            motion-safe:group-hover:translate-x-0.5
            motion-safe:group-hover:-translate-y-0.5
          "
        />
      </div>

    </motion.a>
  );
}

/* =========================================
   PREMIUM EDITORIAL IMAGE
========================================= */

function OverviewImage({ reduceMotion }) {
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
        relative isolate
        min-w-0
        pb-3 pr-3
        sm:pb-4 sm:pr-4
      "
    >

      {/* Gold Offset Border */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute bottom-0 right-0
          left-4 top-4
          -z-10
          rounded-[22px]
          sm:rounded-[28px]
          border border-[var(--zen-gold)]/50
        "
      />

      {/* Main Image Card */}

      <div
        className="
          group relative isolate
          overflow-hidden
          rounded-[20px]
          sm:rounded-[26px]
          border border-[var(--border-color)]
          bg-[#19191f]
        "
      >

        {/* =====================================
            WORKSPACE IMAGE
        ===================================== */}

        <div
          className="
            relative overflow-hidden
            h-[260px]
            sm:h-[340px]
            lg:h-[380px]
            xl:h-[420px]
          "
        >

          <img
            src="/images/services/services-overview.webp"
            alt="Creative workspace with desks and digital workstations"
            width={1000}
            height={1200}
            loading="lazy"
            decoding="async"
            className="
              h-full w-full
              object-cover object-center
              transition-transform duration-1000
              motion-safe:group-hover:scale-105
            "
          />

          {/* Image Overlay */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              bg-linear-to-t
              from-black/45
              via-transparent
              to-black/10
            "
          />

          {/* Floating Glass Label */}

          <div
            className="
              absolute left-4 top-4
              sm:left-6 sm:top-6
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
              The Creative Perspective
            </span>
          </div>

          {/* Decorative Image Index */}

          <span
            aria-hidden="true"
            className="
              absolute bottom-4 right-5
              sm:bottom-5 sm:right-6
              text-[10px] sm:text-xs
              tracking-[0.18em]
              text-white/80
            "
          >
            ZEN / 02
          </span>

        </div>

        {/* =====================================
            DARK EDITORIAL CAPTION
        ===================================== */}

        <div
          className="
            relative isolate
            overflow-hidden
            border-t border-[#d8b96c]/20
            bg-[#19191f]
            p-5 sm:p-7 lg:p-8
            text-white
          "
        >

          {/* Decorative Background Rings */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-20 -top-20
              -z-10 h-[240px] w-[240px]
            "
          >
            {[0, 1, 2, 3].map((ring) => (
              <span
                key={ring}
                style={{
                  inset: `${ring * 20}px`,
                }}
                className="
                  absolute rounded-full
                  border border-[#d8b96c]/10
                "
              />
            ))}
          </div>

          {/* Caption Eyebrow */}

          <div className="flex items-center gap-2.5">

            <span
              aria-hidden="true"
              className="h-px w-7 bg-[#d8b96c]"
            />

            <span
              className="
                text-[9px] sm:text-[11px]
                font-medium uppercase
                tracking-[0.17em]
                text-[#d8b96c]
              "
            >
              The Zen Approach
            </span>

          </div>

          {/* Caption Content */}

          <div
            className="
              mt-3 sm:mt-4
              flex items-center
              justify-between gap-4
            "
          >
            <div>

              <p
                className="
                  text-[21px] sm:text-[25px]
                  lg:text-[28px]
                  font-semibold
                  leading-[1.3]
                  tracking-[-0.025em]
                  text-white
                "
              >
                Ideas Made Real.
              </p>

              <p
                className="
                  mt-2
                  text-[12px] sm:text-[14px]
                  leading-[1.7]
                  text-[#b9b9c4]
                "
              >
                Strategy meets creative execution.
              </p>

            </div>

            {/* Brand Symbol */}

            <motion.div
              whileHover={{
                rotate: reduceMotion ? 0 : 90,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                ease,
              }}
              className="
                flex h-12 w-12
                sm:h-14 sm:w-14
                shrink-0 items-center
                justify-center rounded-full
                border border-[#d8b96c]/30
                bg-[#d8b96c]/10
              "
            >
              <Asterisk
                aria-hidden="true"
                strokeWidth={1.3}
                className="
                  h-7 w-7
                  sm:h-8 sm:w-8
                  text-[#d8b96c]
                "
              />
            </motion.div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

/* =========================================
   MAIN SERVICES OVERVIEW SECTION
========================================= */

export default function ServicesOverview() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services-overview"
      aria-labelledby="services-overview-heading"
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
            MAIN EDITORIAL GRID
        ===================================== */}

        <div
          className="
            grid grid-cols-1
            items-center
            gap-8 sm:gap-12
            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-14 xl:gap-20
          "
        >

          {/* =====================================
              LEFT SIDE — EDITORIAL IMAGE
          ===================================== */}

          <div className="order-1">

            <OverviewImage
              reduceMotion={reduceMotion}
            />

          </div>

          {/* =====================================
              RIGHT SIDE — SERVICES CONTENT
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 25,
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
            className="order-1 min-w-0 lg:order-2"
          >

            {/* Section Eyebrow */}

            <div
              className="
                mb-4 flex items-center
                gap-2.5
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
                  lg:text-xs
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

            {/* Main Section Heading */}

            <h2
              id="services-overview-heading"
              className="
                text-[22px]
                sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
                text-[var(--foreground)]
              "
            >
              More Than Services.

              <span
                className="
                  block mt-1
                  text-[var(--zen-gold)]
                "
              >
                Solutions With Purpose.
              </span>
            </h2>

            {/* First Introduction Paragraph */}

            <p
              className="
                mt-4 sm:mt-5
                max-w-[560px]
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              We bring together the skills your
              business needs to build its digital
              presence. Every service plays a role
              in your wider business strategy.
              Our approach connects marketing with
              technology and creative work to support
              your goals.
            </p>

            {/* Second Introduction Paragraph */}

            <p
              className="
                mt-3 sm:mt-4
                max-w-[560px]
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              At Zen Marketing LLC, we help businesses
              communicate their value through practical
              digital solutions. Our services support
              each stage of your online presence.
              From attracting new customers to building
              stronger connections.
            </p>

            {/* =====================================
                SERVICE CATEGORY LINKS
            ===================================== */}

            <div
              className="
                mt-6 sm:mt-8
                border-t
                border-[var(--border-color)]
              "
            >
              {categories.map((item, index) => (
                <CategoryRow
                  key={item.number}
                  item={item}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>

            {/* Bottom Content Signature */}

            <div
              className="
                mt-5 sm:mt-6
                flex items-center gap-3
              "
            >
              <Asterisk
                aria-hidden="true"
                strokeWidth={1.5}
                className="
                  h-4 w-4 sm:h-5 sm:w-5
                  shrink-0
                  text-[var(--zen-gold)]
                "
              />

              <span
                className="
                  text-[9px] sm:text-[11px]
                  font-medium uppercase
                  tracking-[0.14em]
                  text-[var(--zen-gold)]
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
