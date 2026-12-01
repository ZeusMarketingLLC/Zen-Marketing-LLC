import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import GrowthOrbit from "../../components/animations/GrowthOrbit";

const MotionLink = motion.create(Link);

export default function HomeCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home-cta" className="zen-section relative w-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <div className="relative mx-auto w-full max-w-[1350px] px-5 sm:px-8 lg:px-10">
        {/* =====================================
            CTA SECTION
        ===================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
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
            duration: reduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative overflow-hidden
            rounded-[24px]

            border border-[var(--border-color)]
            bg-[var(--surface)]

            p-6 sm:p-8 lg:p-12

            shadow-[0_15px_60px_rgba(0,0,0,0.04)]
          "
        >
          {/* GOLD GLOW */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-20 -top-20

              h-64 w-64
              rounded-full

              bg-[var(--zen-gold-soft)]

              opacity-70 blur-[75px]
            "
          />

          <div
            className="
              relative z-10 grid
              items-center gap-10

              lg:grid-cols-2 lg:gap-12
            "
          >
            {/* CTA LEFT */}
            <div className="text-center lg:text-left">
              {/* BADGE */}
              <div
                className="
                  mb-5 inline-flex
                  items-center gap-2

                  rounded-full

                  border border-[var(--border-color)]
                  bg-[var(--background)]

                  px-3.5 py-2
                "
              >

                <span
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.12em]

                    sm:text-[11px]
                  "
                >
                  Let's Build Something Great
                </span>
              </div>

              {/* HEADING */}
              <h2
                className="
                  text-[22px] font-semibold
                  leading-[1.3] tracking-tight

                  sm:text-[26px]
                  lg:text-[30px]
                "
              >
                Big Ideas.{" "}

                <span className="text-[var(--zen-gold)]">
                  Bold Results.
                </span>
              </h2>

              {/* DESCRIPTION */}
              <p
                className="
                  mx-auto mt-4 max-w-xl

                  text-[13px] leading-6
                  text-[var(--muted)]

                  sm:text-[14px]

                  lg:mx-0 lg:text-[15px]
                "
              >
                Your business has potential.
                Let's create a digital marketing
                strategy that brings your vision
                closer to reality.
              </p>

              {/* FEATURE CHIPS */}
              <div
                className="
                  mt-6 flex flex-wrap
                  justify-center gap-2

                  lg:justify-start
                "
              >
                {[
                  "SEO & Search",
                  "Paid Advertising",
                  "Creative Websites",
                ].map((item) => (
                  <span
                    key={item}
                    className="
                      rounded-full

                      border border-[var(--border-color)]
                      bg-[var(--background)]

                      px-3 py-1.5

                      text-[11px] font-medium
                      text-[var(--muted)]
                    "
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* CTA BUTTON */}
              <MotionLink
                to="/contact"
                whileHover={
                  reduceMotion
                    ? undefined
                    : { scale: 1.035, y: -2 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.97 }
                }
                className="
                  group mt-7 inline-flex
                  items-center justify-center

                  gap-4 rounded-full

                  bg-[#171717]

                  px-6 py-3

                  text-[13px] font-semibold
                  text-white

                  shadow-[0_8px_25px_rgba(0,0,0,0.12)]

                  transition-shadow duration-300

                  hover:shadow-[0_12px_35px_rgba(0,0,0,0.18)]

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]

                  sm:text-[14px]
                "
              >
                Start Your Project

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300

                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                />
              </MotionLink>
            </div>

            {/* CTA RIGHT ORBIT */}
            <div
              className="
                flex min-w-0
                items-center justify-center
              "
            >
              <GrowthOrbit />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
