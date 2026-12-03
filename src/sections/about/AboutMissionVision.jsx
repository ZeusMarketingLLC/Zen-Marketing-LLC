
import { motion, useReducedMotion } from "motion/react";
import { Target, Eye, ArrowUpRight, Asterisk } from "lucide-react";

const cards = [
  {
    number: "01",
    label: "Mission",
    subtitle: "What Drives Us",
    title: "Make Every",
    highlight: "Idea Count.",
    description:
      "Our mission is to help businesses connect with their customers through creative marketing and practical digital strategies. We turn business goals into meaningful work with a clear purpose.",
    footer: "Purpose in every project.",
    icon: Target,
    theme: "dark",
  },
  {
    number: "02",
    label: "Vision",
    subtitle: "Where We Are Going",
    title: "Shape a Better",
    highlight: "Digital Future.",
    description:
      "Our vision is to become a trusted creative partner for ambitious businesses. We believe digital marketing should build lasting relationships and open new opportunities for business growth.",
    footer: "Progress with purpose.",
    icon: Eye,
    theme: "light",
  },
];

const commitments = [
  "Creativity",
  "Clarity",
  "Commitment",
];

/* =========================================
   DECORATIVE CIRCLE PATTERN
========================================= */

function CirclePattern() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute -right-24 -top-24
        h-[240px] w-[240px]
        sm:h-[280px] sm:w-[280px]
        rounded-full
      "
    >
      {[0, 1, 2, 3, 4].map((ring) => (
        <div
          key={ring}
          style={{
            inset: `${ring * 20}px`,
          }}
          className="
            absolute rounded-full
            border border-[#b9974f]/15
          "
        />
      ))}
    </div>
  );
}

/* =========================================
   MISSION AND VISION CARD
========================================= */

function PurposeCard({ card, index, reduceMotion }) {
  const Icon = card.icon;
  const isDark = card.theme === "dark";

  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 30,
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
        delay: reduceMotion ? 0 : index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        group relative isolate
        flex h-full min-w-0 flex-col
        overflow-hidden
        rounded-[20px] sm:rounded-[24px]
        border
        p-5 sm:p-7 lg:p-9
        transition-[border-color,box-shadow,translate]
        duration-500
        motion-safe:hover:-translate-y-1
        hover:border-[var(--zen-gold)]/60
        hover:shadow-xl
        ${
          isDark
            ? `
              border-[#39352c]
              bg-[#19191f]
              text-white
            `
            : `
              border-[var(--border-color)]
              bg-[var(--surface)]
              text-[var(--foreground)]
            `
        }
      `}
    >
      {/* Decorative Background */}

      <CirclePattern />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-24 -left-24
          h-56 w-56 rounded-full
          bg-[#b9974f]/5
          blur-[60px]
        "
      />

      {/* ==============================
          CARD TOP
      ============================== */}

      <div
        className="
          relative z-10
          flex items-center justify-between
          gap-4
        "
      >
        <div
          className={`
            flex h-14 w-14 shrink-0
            items-center justify-center
            rounded-2xl border
            transition-colors duration-500
            sm:h-16 sm:w-16
            ${
              isDark
                ? `
                  border-[#d8b96c]/25
                  bg-[#d8b96c]/10
                  text-[#d8b96c]
                `
                : `
                  border-[var(--zen-gold)]/25
                  bg-[var(--zen-gold-soft)]
                  text-[var(--zen-gold)]
                `
            }
          `}
        >
          <Icon
            aria-hidden="true"
            strokeWidth={1.3}
            className="
              h-7 w-7 sm:h-8 sm:w-8
              transition-transform duration-500
              motion-safe:group-hover:scale-110
              motion-safe:group-hover:-rotate-6
            "
          />
        </div>

        <span
          className={`
            text-[10px] sm:text-xs
            font-medium uppercase
            tracking-[0.15em]
            ${
              isDark
                ? "text-[#a1a1aa]"
                : "text-[var(--muted)]"
            }
          `}
        >
          {card.number} / {card.label}
        </span>
      </div>

      {/* ==============================
          CARD CONTENT
      ============================== */}

      <div
        className="
          relative z-10 flex-1
          mt-7 sm:mt-9 lg:mt-10
        "
      >
        <span
          className={`
            text-[10px] sm:text-[11px]
            font-medium uppercase
            tracking-[0.18em]
            ${
              isDark
                ? "text-[#d8b96c]"
                : "text-[var(--zen-gold)]"
            }
          `}
        >
          {card.subtitle}
        </span>

        <h3
          className="
            mt-3
            text-[24px] sm:text-[28px]
            lg:text-[32px]
            font-semibold
            leading-[1.2]
            tracking-[-0.035em]
          "
        >
          {card.title}

          <span className="block">
            {card.highlight}
          </span>
        </h3>

        <p
          className={`
            mt-4 max-w-[480px]
            text-[14px] lg:text-[15px]
            leading-[1.85]
            ${
              isDark
                ? "text-[#c4c4cc]"
                : "text-[var(--muted)]"
            }
          `}
        >
          {card.description}
        </p>
      </div>

      {/* ==============================
          CARD FOOTER
      ============================== */}

      <div
        className={`
          relative z-10
          mt-7 sm:mt-8
          flex items-center justify-between
          gap-3 border-t pt-4 sm:pt-5
          ${
            isDark
              ? "border-[#d8b96c]/20"
              : "border-[var(--border-color)]"
          }
        `}
      >
        <span
          className="
            text-xs sm:text-sm
            font-medium
          "
        >
          {card.footer}
        </span>

        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className={`
            h-5 w-5 shrink-0
            transition-transform duration-300
            motion-safe:group-hover:translate-x-1
            motion-safe:group-hover:-translate-y-1
            ${
              isDark
                ? "text-[#d8b96c]"
                : "text-[var(--zen-gold)]"
            }
          `}
        />
      </div>

    </motion.article>
  );
}

/* =========================================
   MAIN MISSION AND VISION SECTION
========================================= */

export default function AboutMissionVision() {
  const reduceMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1];

  return (
    <section
      id="mission-vision"
      aria-labelledby="mission-vision-heading"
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

        {/* ==============================
            SECTION HEADING
        ============================== */}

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
            mx-auto mb-7
            max-w-[650px]
            text-center
            sm:mb-9 lg:mb-10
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
              Our Purpose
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
            id="mission-vision-heading"
            className="
              text-[22px] sm:text-[26px]
              lg:text-[30px]
              font-semibold
              leading-[1.25]
              tracking-[-0.025em]
            "
          >
            Driven by Purpose.

            <span
              className="
                block text-[var(--zen-gold)]
              "
            >
              Inspired by Possibilities.
            </span>
          </h2>

          {/* Section Description */}

          <p
            className="
              mx-auto mt-3 sm:mt-4
              max-w-[520px]
              text-[14px] lg:text-[15px]
              leading-[1.8]
              text-[var(--muted)]
            "
          >
            Two clear beliefs guide the work we do and
            the future we want to build.
          </p>

        </motion.header>

        {/* ==============================
            MISSION AND VISION GRID
        ============================== */}

        <div
          className="
            grid grid-cols-1
            items-stretch gap-4
            md:grid-cols-2
            sm:gap-5 lg:gap-6
          "
        >
          {cards.map((card, index) => (
            <PurposeCard
              key={card.label}
              card={card}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        {/* ==============================
            BOTTOM BRAND COMMITMENT STRIP
        ============================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            delay: reduceMotion ? 0 : 0.15,
            ease,
          }}
          className="
            mt-6 sm:mt-8
            flex items-center
            justify-center gap-3
            sm:gap-6
          "
        >
          <span
            aria-hidden="true"
            className="
              h-px flex-1
              bg-[var(--border-color)]
            "
          />

          <div
            className="
              flex shrink-0
              items-center justify-center
              gap-2 sm:gap-5
            "
          >
            {commitments.map((item, index) => (
              <div
                key={item}
                className="
                  flex items-center
                  gap-2 sm:gap-5
                "
              >
                {index !== 0 && (
                  <Asterisk
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="
                      h-3.5 w-3.5
                      sm:h-4 sm:w-4
                      text-[var(--zen-gold)]
                    "
                  />
                )}

                <span
                  className="
                    text-[8px] sm:text-[10px]
                    lg:text-[11px]
                    uppercase font-medium
                    tracking-[0.1em]
                    sm:tracking-[0.2em]
                    text-[var(--muted)]
                  "
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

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
