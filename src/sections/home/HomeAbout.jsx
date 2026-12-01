import { motion } from "motion/react";
import { ArrowUpRight, Lightbulb, Layers3, ChartNoAxesCombined, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomeAbout() {
  return (
      <section
        id="about"
        aria-labelledby="home-about-heading"
        className="
          relative isolate
  w-full overflow-hidden
  bg-[var(--background)]
  py-12 sm:py-14 lg:py-16
  text-[var(--foreground)]
        "
      >
        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            left-[-140px] top-[15%]
            h-[400px] w-[400px]
            rounded-full
            bg-[var(--zen-gold-soft)]
            opacity-50 blur-[120px]
          "
        />

        {/* Main Container */}
        <div
          className="
            relative z-10 mx-auto
            grid w-full max-w-[1350px]
            grid-cols-1 items-center
            gap-16 px-5
            sm:px-8
            lg:grid-cols-2 lg:gap-12 lg:px-12
            xl:gap-16
          "
        >
          {/* =====================================================
              LEFT SIDE — IMAGE COMPOSITION
              ===================================================== */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative mx-auto
              w-full max-w-[590px]
              pb-8 pt-6
              sm:pb-12 sm:pt-10
              lg:mx-0
            "
          >
            {/* Decorative Golden Orbit */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 650"
              fill="none"
              className="
                pointer-events-none absolute
                -left-[4%] -top-[4%]
                h-[110%] w-[110%]
                overflow-visible
              "
            >
              <path
                d="
                  M 425 28
                  C 520 -8, 590 62, 558 160
                  C 530 242, 475 275, 370 330
                "
                stroke="var(--zen-gold)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <path
                d="
                  M 95 260
                  C -35 350, 8 520, 105 568
                  C 180 610, 255 588, 310 555
                "
                stroke="var(--zen-gold)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <circle
                cx="558"
                cy="160"
                r="5"
                fill="var(--zen-gold)"
              />

              <circle
                cx="105"
                cy="568"
                r="5"
                fill="var(--zen-gold)"
              />
            </svg>

            {/* Top Photography */}
            <motion.div
              whileHover={{
                y: -5,
                rotate: 0,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              className="
                relative z-10
                ml-[5%]
                w-[88%]
                -rotate-[2deg]
                overflow-hidden
                rounded-[25px]
                border border-[var(--border-color)]
                bg-[var(--surface)]
                shadow-[0_20px_55px_rgba(0,0,0,0.12)]
                sm:rounded-[32px]
              "
            >
              <img
                src="/images/about-team.webp"
                alt="Creative marketing team discussing campaign strategy"
                loading="lazy"
                decoding="async"
                className="
                  aspect-[1.45/1]
                  h-full w-full
                  object-cover
                  transition-transform duration-700
                  hover:scale-[1.04]
                "
              />
            </motion.div>

            {/* Bottom Photography */}
            <motion.div
              whileHover={{
                y: -5,
                rotate: 0,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              className="
                relative z-20
                -mt-[7%]
                ml-[16%]
                w-[77%]
                rotate-[2deg]
                overflow-hidden
                rounded-[23px]
                border-[3px] border-[var(--background)]
                bg-[var(--surface)]
                shadow-[0_20px_60px_rgba(0,0,0,0.13)]
                sm:rounded-[30px]
              "
            >
              <img
                src="/images/about-workspace.webp"
                alt="Marketing campaign ideas and creative planning workspace"
                loading="lazy"
                decoding="async"
                className="
                  aspect-[1.45/0.85]
                  h-full w-full
                  object-cover
                  transition-transform duration-700
                  hover:scale-[1.04]
                "
              />
            </motion.div>

            {/* Floating Glass Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.35,
                duration: 0.6,
              }}
              className="
                absolute left-0 top-[42%]
                z-30
                flex items-center
                gap-3
                rounded-2xl
                border border-white/40
                bg-white/80
                px-4 py-3
                shadow-[0_10px_35px_rgba(0,0,0,0.1)]
                backdrop-blur-xl
                dark:border-white/15
                dark:bg-[#20202b]/85
                sm:gap-4 sm:px-5 sm:py-4
              "
            >
              <span
                className="
                  flex h-9 w-9
                  shrink-0 items-center justify-center
                  rounded-xl
                  bg-[var(--zen-gold-soft)]
                  text-[var(--zen-gold)]
                  sm:h-11 sm:w-11
                "
              >
                <Sparkles size={21} aria-hidden="true" />
              </span>

              <span
                className="
                  text-[12px]
                  font-semibold
                  leading-[1.35]
                  text-[#111827]
                  dark:text-white
                  sm:text-[14px]
                "
              >
                Strategy meets
                <span className="block">
                  creativity
                </span>
              </span>
            </motion.div>
          </motion.div>

          {/* =====================================================
              RIGHT SIDE — ABOUT CONTENT
              ===================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative z-10
        flex flex-col
        items-center
        text-center
        lg:items-start
        lg:text-left
            "
          >
            {/* Eyebrow */}
            <div
              className="
                mb-5 flex
        items-center justify-center
        gap-3
        lg:justify-start
              "
            >
              <span
                className="
                  h-px w-9
                  bg-[var(--zen-gold)]
                "
              />

              <span
                className="
                  text-[11px]
                  font-bold uppercase
                  tracking-[0.22em]
                  text-[var(--foreground)]
                "
              >
                Who We Are
              </span>
            </div>

            {/* Main Heading */}
            <h2
              id="home-about-heading"
              className="
                max-w-[650px]
                text-[22px]
                font-semibold
                leading-[1.25]
                tracking-tight
                sm:text-[26px]
                lg:text-[30px]
                text-center lg:text-left
              "
            >
              Ideas With Purpose.

              <span
                className="
                  mt-1 block
                  text-[var(--zen-gold)]
                "
              >
                Work That Moves Business Forward.
              </span>
            </h2>

            {/* Paragraph 01 */}
            <p
              className="
                mt-6 max-w-[600px]
                text-[13px]
                leading-[1.8]
                text-[var(--muted)]
                sm:text-[14px]
                lg:text-[15px]
                text-center lg:text-left
              "
            >
              Zen Marketing LLC helps businesses connect with
              their customers through SEO, advertising and
              websites that get real results.
            </p>

            {/* Paragraph 02 */}
            <p
              className="
                mt-3 max-w-[600px]
                text-[13px]
                leading-[1.8]
                text-[var(--muted)]
                sm:text-[14px]
                lg:text-[15px]
              "
            >
              We bring strategy, creativity and technical
              knowledge together to build a stronger online
              presence, attract the right audience and turn
              interest into lasting business growth.
            </p>

            {/* ===============================================
                THREE CORE STRENGTHS
                =============================================== */}

            <div
              className="
                mt-8 flex w-full
                flex-col gap-5
                sm:mt-10
              "
            >
              {/* Strength 01 */}
              <div className="group flex items-center gap-4">
                <div
                  className="
                    flex h-[62px] w-[62px]
                    shrink-0 items-center justify-center
                    rounded-2xl
                    border border-[var(--border-color)]
                    bg-[var(--surface)]
                    text-[var(--zen-gold)]
                    transition-all duration-300
                    group-hover:-translate-y-1
                    group-hover:shadow-[0_8px_22px_var(--zen-gold-soft)]
                  "
                >
                  <Lightbulb size={27} strokeWidth={1.7} />
                </div>

                <div
                  className="
                    h-12 w-px shrink-0
                    bg-[var(--border-color)]
                  "
                />

                <div  className="min-w-0 flex-1 text-left">
                  <h3
                    className="
                      text-[15px]
                      font-semibold
                      text-[var(--foreground)]
                      sm:text-[17px]
                    "
                  >
                    Clear Thinking
                  </h3>

                  <p
                    className="
                      mt-1 max-w-[440px]
                      text-[12px]
                      leading-[1.6]
                      text-[var(--muted)]
                      sm:text-[13px]
                    "
                  >
                    A focused strategy that turns goals
                    into a practical, results-driven plan.
                  </p>
                </div>
              </div>

              {/* Strength 02 */}
              <div className="group flex items-center gap-4">
                <div
                  className="
                    flex h-[62px] w-[62px]
                    shrink-0 items-center justify-center
                    rounded-2xl
                    border border-[var(--border-color)]
                    bg-[var(--surface)]
                    text-[var(--zen-gold)]
                    transition-all duration-300
                    group-hover:-translate-y-1
                    group-hover:shadow-[0_8px_22px_var(--zen-gold-soft)]
                  "
                >
                  <Layers3 size={27} strokeWidth={1.7} />
                </div>

                <div
                  className="
                    h-12 w-px shrink-0
                    bg-[var(--border-color)]
                  "
                />

                <div  className="min-w-0 flex-1 text-left">
                  <h3
                    className="
                      text-[15px]
                      font-semibold
                      text-[var(--foreground)]
                      sm:text-[17px]
                    "
                  >
                    Creative Execution
                  </h3>

                  <p
                    className="
                      mt-1 max-w-[440px]
                      text-[12px]
                      leading-[1.6]
                      text-[var(--muted)]
                      sm:text-[13px]
                    "
                  >
                    Standout campaigns, ads and websites
                    that bring your brand to life.
                  </p>
                </div>
              </div>

              {/* Strength 03 */}
              <div className="group flex items-center gap-4">
                <div
                  className="
                    flex h-[62px] w-[62px]
                    shrink-0 items-center justify-center
                    rounded-2xl
                    border border-[var(--border-color)]
                    bg-[var(--surface)]
                    text-[var(--zen-gold)]
                    transition-all duration-300
                    group-hover:-translate-y-1
                    group-hover:shadow-[0_8px_22px_var(--zen-gold-soft)]
                  "
                >
                  <ChartNoAxesCombined
                    size={27}
                    strokeWidth={1.7}
                  />
                </div>

                <div
                  className="
                    h-12 w-px shrink-0
                    bg-[var(--border-color)]
                  "
                />

                <div className="min-w-0 flex-1 text-left">
                  <h3
                    className="
                      text-[15px]
                      font-semibold
                      text-[var(--foreground)]
                      sm:text-[17px]
                    "
                  >
                    Measurable Progress
                  </h3>

                  <p
                    className="
                      mt-1 max-w-[440px]
                      text-[12px]
                      leading-[1.6]
                      text-[var(--muted)]
                      sm:text-[13px]
                    "
                  >
                    Real, trackable results that show
                    how your marketing is performing.
                  </p>
                </div>
              </div>
            </div>

            {/* About CTA */}
            <motion.div
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="mt-9"
            >
              <Link
                to="/about"
                className="
                  group inline-flex
                  items-center justify-center
                  gap-5 rounded-full
                  bg-[#171717]
                  px-7 py-3.5
                  text-[13px]
                  font-semibold
                  text-white
                  shadow-[0_10px_30px_rgba(0,0,0,0.12)]
                  transition-all duration-300
                  hover:shadow-[0_14px_35px_rgba(0,0,0,0.18)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                  dark:bg-[var(--zen-gold)]
                  dark:text-[#09090f]
                  sm:text-[14px]
                "
              >
                More About Us

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
  );
}
