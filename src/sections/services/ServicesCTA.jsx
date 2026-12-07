
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   GOLDEN HORIZON BACKGROUND
======================================== */

function GoldenHorizon({ reduceMotion }) {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* Background Grid */}

      <div
        className="
          absolute inset-0
          opacity-[0.035]
          bg-[linear-gradient(to_right,#d8b96c_1px,transparent_1px),linear-gradient(to_bottom,#d8b96c_1px,transparent_1px)]
          bg-size-[25px_25px]
        "
      />

      {/* Golden Background Glow */}

      <motion.div
        animate={
          reduceMotion
            ? { opacity: 0.7 }
            : {
                opacity: [0.5, 0.9, 0.5],
                scale: [1, 1.08, 1],
              }
        }
        transition={{
          duration: 8,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -bottom-[130px]
          left-[20%] right-[20%]
          h-[220px]
          rounded-full
          bg-[#d8b96c]/20
          blur-[65px]
        "
      />

      {/* Golden Horizon Rings */}

      <div
        className="
          absolute left-[2.5%]
          -bottom-[190px]
          h-[230px] w-[95%]
          rounded-[50%]
          border border-[#d8b96c]/30
        "
      />

      <div
        className="
          absolute -left-[10%]
          -bottom-[181px]
          h-[230px] w-[120%]
          rounded-[50%]
          border border-[#d8b96c]/15
        "
      />

      <div
        className="
          absolute -left-[22.5%]
          -bottom-[169px]
          h-[230px] w-[145%]
          rounded-[50%]
          border border-[#d8b96c]/10
        "
      />

      {/* Decorative Golden Points */}

      <span
        className="
          absolute left-[12%] top-[25%]
          h-1 w-1 rounded-full
          bg-[#d8b96c]/50
        "
      />

      <span
        className="
          absolute right-[14%] top-[30%]
          h-1 w-1 rounded-full
          bg-[#d8b96c]/40
        "
      />

      <span
        className="
          absolute right-[23%] bottom-[25%]
          h-1.5 w-1.5 rounded-full
          bg-[#d8b96c]/30
        "
      />
    </div>
  );
}

/* ========================================
   MAIN SERVICES CTA SECTION
======================================== */

export default function ServicesCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services-cta"
      aria-labelledby="services-cta-heading"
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
        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 18,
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
            relative isolate
            overflow-hidden
            rounded-[18px]
            sm:rounded-[22px]
            border border-[#d8b96c]/30
            bg-[#19191f]
            px-4 pt-6 pb-3
            sm:px-6 sm:pt-7 sm:pb-4
            lg:px-8 lg:pt-8
            text-white
          "
        >

          {/* Golden Horizon Background */}

          <GoldenHorizon
            reduceMotion={reduceMotion}
          />

          {/* =====================================
              CENTERED CTA CONTENT
          ===================================== */}

          <div
            className="
              relative mx-auto
              max-w-[650px]
              text-center
            "
          >

            {/* Section Eyebrow */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 8,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : 0.1,
                ease,
              }}
              className="
                flex items-center
                justify-center gap-2.5
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-px w-5 sm:w-8
                  bg-[#d8b96c]/60
                "
              />

              <span
                className="
                  text-[9px]
                  sm:text-[10px]
                  lg:text-[11px]
                  font-medium uppercase
                  tracking-[0.16em]
                  text-[#d8b96c]
                "
              >
                Your Next Move Starts Here
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-5 sm:w-8
                  bg-[#d8b96c]/60
                "
              />
            </motion.div>

            {/* Main CTA Heading */}

            <motion.h2
              id="services-cta-heading"
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : 0.15,
                ease,
              }}
              className="
                mt-3
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
                text-white
              "
            >
              Great Ideas Need

              <span className="block text-[#d8b96c]">
                the Right Digital Partner.
              </span>
            </motion.h2>

            {/* CTA Description */}

            <motion.p
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : 0.2,
                ease,
              }}
              className="
                mx-auto mt-3
                max-w-[460px]
                text-[13px]
                lg:text-[14px]
                leading-[1.75]
                text-[#b9b9c4]
              "
            >
              Bring your business goals and creative ideas
              together with the right team. Take the next
              step with digital services that reflect
              your business needs.
            </motion.p>

            {/* =====================================
                CTA BUTTONS
            ===================================== */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : 0.25,
                ease,
              }}
              className="
                mt-5 flex flex-wrap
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
                  bg-[#d8b96c]
                  px-4 py-2.5
                  sm:px-5
                  text-[11px]
                  sm:text-[12px]
                  font-semibold
                  text-[#19191f]
                  transition-colors duration-300
                  hover:bg-[#e6ca85]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#d8b96c]
                "
              >
                Start Your Project

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </Link>

              {/* Secondary CTA */}

              <Link
                to="/portfolio"
                className="
                  group inline-flex
                  min-h-10
                  items-center justify-center
                  gap-2
                  rounded-full
                  border border-[#d8b96c]/40
                  px-4 py-2.5
                  sm:px-5
                  text-[11px]
                  sm:text-[12px]
                  font-medium
                  text-[#d8b96c]
                  transition-colors duration-300
                  hover:border-[#d8b96c]
                  hover:bg-[#d8b96c]/10
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#d8b96c]
                "
              >
                View Our Work

                <ArrowRight
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-1
                  "
                />
              </Link>
            </motion.div>
          </div>

          {/* =====================================
              BOTTOM BRAND SIGNATURE
          ===================================== */}

          <div
            className="
              relative mt-6
              flex flex-wrap items-center
              justify-center
              gap-x-4 gap-y-2
              border-t border-[#d8b96c]/15
              pt-3
              sm:justify-between
            "
          >
            <div className="flex items-center gap-2">
              <Asterisk
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 text-[#d8b96c]"
              />

              <span
                className="
                  text-[8px]
                  sm:text-[9px]
                  font-medium uppercase
                  tracking-[0.12em]
                  text-[#d8b96c]
                "
              >
                Zen Marketing LLC
              </span>
            </div>

            <span
              className="
                text-[8px]
                sm:text-[9px]
                uppercase
                tracking-[0.1em]
                text-[#d8b96c]/75
              "
            >
              Strategy. Creativity. Technology.
            </span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
    