
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Asterisk, ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   GOLDEN HORIZON BACKGROUND
======================================== */

function HorizonBackground({ reduceMotion }) {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* Adaptive Golden Glow */}

      <div
        className="
          absolute inset-0
          bg-[radial-gradient(ellipse_at_bottom,var(--zen-gold-soft),transparent_65%)]
        "
      />

      {/* Golden Horizon Rings */}

      {[155, 135, 115].map((bottom, index) => (
        <div
          key={bottom}
          style={{
            bottom: -bottom,
            opacity: [0.12, 0.09, 0.06][index],
          }}
          className="
            absolute left-[2.5%]
            h-[200px] w-[95%]
            rounded-[50%]

            border border-[var(--zen-gold)]
          "
        />
      ))}

      {/* Animated Zen Watermark */}

      <motion.div
        animate={{
          rotate: reduceMotion ? 0 : 360,
        }}
        transition={{
          duration: reduceMotion ? 0 : 100,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="
          absolute
          -right-[50px] -top-[100px]

          text-[var(--zen-gold)]
          opacity-[0.045]
        "
      >
        <Asterisk
          strokeWidth={0.8}
          className="
            h-[260px] w-[260px]
            sm:h-[300px] sm:w-[300px]
            lg:h-[360px] lg:w-[360px]
          "
        />
      </motion.div>
    </div>
  );
}

/* ========================================
   MAIN PORTFOLIO CTA SECTION
======================================== */

export default function PortfolioCTA() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 12,
    },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.5,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="portfolio-cta"
      aria-labelledby="portfolio-cta-heading"
      className="
        zen-section relative
        w-full overflow-hidden
        scroll-mt-28

        bg-[var(--background)]
        text-[var(--foreground)]

        py-6! sm:py-7! lg:py-8!
      "
    >
      <div
        className="
          mx-auto w-full
          max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        {/* ==================================
            MAIN GOLDEN HORIZON PANEL
        ================================== */}

        <motion.div
          {...reveal()}
          className="
            relative isolate
            overflow-hidden

            rounded-[18px]
            sm:rounded-[22px]

            border border-[var(--border-color)]
            bg-[var(--surface)]

            px-4 sm:px-6 lg:px-8
            pt-6 sm:pt-7 lg:pt-8
            pb-3 sm:pb-4

            text-center
            transition-colors duration-300
          "
        >
          <HorizonBackground
            reduceMotion={reduceMotion}
          />

          {/* ==================================
              CTA EYEBROW
          ================================== */}

          <motion.div
            {...reveal(0.05)}
            className="
              flex items-center
              justify-center gap-2.5
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-5 sm:w-8
                shrink-0
                bg-[var(--zen-gold)]
              "
            />

            <span
              className="
                text-[10px] sm:text-[11px]
                font-medium uppercase
                tracking-[0.14em]
                text-[var(--zen-gold)]
              "
            >
              The Next Chapter Is Yours
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-5 sm:w-8
                shrink-0
                bg-[var(--zen-gold)]
              "
            />
          </motion.div>

          {/* ==================================
              MAIN CTA HEADING
          ================================== */}

          <motion.h2
            id="portfolio-cta-heading"
            {...reveal(0.1)}
            className="
              mt-3 sm:mt-4

              text-[20px]
              sm:text-[22px]
              lg:text-[26px]

              font-semibold
              leading-[1.3]
              tracking-[-0.025em]

              text-[var(--foreground)]
            "
          >
            Great Work Begins With

            <span
              className="
                block
                text-[var(--zen-gold)]
              "
            >
              A Great Conversation.
            </span>
          </motion.h2>

          {/* ==================================
              CTA DESCRIPTION
          ================================== */}

          <motion.p
            {...reveal(0.15)}
            className="
              mx-auto mt-3
              max-w-[460px]

              text-[13px]
              lg:text-[14px]

              leading-[1.75]
              text-[var(--muted)]
            "
          >
            Have something in mind? Share your ideas
            with our team and discover what we can
            create together.
          </motion.p>

          {/* ==================================
              CTA ACTION BUTTONS
          ================================== */}

          <motion.div
            {...reveal(0.2)}
            className="
              mt-5

              flex flex-wrap
              items-center justify-center
              gap-2 sm:gap-3
            "
          >
            {/* Primary CTA */}

            <Link
              to="/contact"
              className="
                group inline-flex
                min-h-10
                items-center justify-center
                gap-2

                rounded-full
                border border-[var(--zen-gold)]
                bg-[var(--zen-gold)]

                px-4 sm:px-5
                py-2.5

                text-[11px] sm:text-[12px]
                font-semibold
                text-[#19191f]

                transition-colors duration-300

                hover:bg-[#b9974f]
                dark:hover:bg-[#e6ca85]

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[var(--zen-gold)]
              "
            >
              Discuss Your Project

              <ArrowUpRight
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform duration-300

                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </Link>

            {/* Secondary CTA */}

            <Link
              to="/services"
              className="
                group inline-flex
                min-h-10
                items-center justify-center
                gap-2

                rounded-full
                border border-[var(--zen-gold)]/60

                px-4 sm:px-5
                py-2.5

                text-[11px] sm:text-[12px]
                font-medium
                text-[var(--zen-gold)]

                transition-colors duration-300

                hover:border-[var(--zen-gold)]
                hover:bg-[var(--zen-gold-soft)]

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[var(--zen-gold)]
              "
            >
              Explore Our Services

              <ArrowUpRight
                size={15}
                strokeWidth={1.6}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform duration-300

                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </Link>
          </motion.div>

          {/* ==================================
              BOTTOM BRAND SIGNATURE
          ================================== */}

          <motion.div
            {...reveal(0.25)}
            className="
              mt-5 sm:mt-6
              border-t
              border-[var(--border-color)]
              pt-3
            "
          >
            <div
              className="
                flex flex-wrap
                items-center justify-center
                gap-x-3 gap-y-1

                text-[9px] sm:text-[10px]
                font-medium uppercase
                tracking-[0.12em]
                text-[var(--zen-gold)]
              "
            >
              <Asterisk
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span>Strategy</span>

              <span
                aria-hidden="true"
                className="opacity-40"
              >
                /
              </span>

              <span>Creativity</span>

              <span
                aria-hidden="true"
                className="opacity-40"
              >
                /
              </span>

              <span>Technology</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
