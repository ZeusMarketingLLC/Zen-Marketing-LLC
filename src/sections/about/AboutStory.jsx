
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Asterisk } from "lucide-react";

const images = {
  office: "/images/about/our-story-office.webp",
  team: "/images/about/our-story-team.webp",
};

const principles = [
  {
    number: "01",
    title: "Ideas with Purpose",
  },
  {
    number: "02",
    title: "Strategy with Direction",
  },
];

export default function AboutStory() {
  const reduceMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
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
          mx-auto w-full max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        <div
          className="
            grid grid-cols-1 items-center
            gap-9 sm:gap-12
            lg:grid-cols-2 lg:gap-16
            xl:gap-20
          "
        >

          {/* =====================================
              LEFT SIDE — IMAGE COLLAGE
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -30,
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
              duration: reduceMotion ? 0 : 0.9,
              ease,
            }}
            className="
              relative isolate
              mx-auto w-full max-w-[560px]
              h-[280px]
              min-[400px]:h-[320px]
              sm:h-[390px]
              lg:h-[420px]
              xl:h-[450px]
            "
          >

            {/* Gold Decorative Outline */}

            <div
              aria-hidden="true"
              className="
                absolute left-0 top-[6%]
                h-[79%] w-[76%]
                rounded-[18px] sm:rounded-[24px]
                border border-[var(--zen-gold)]
                opacity-70
              "
            />

            {/* Main Office Image */}

            <div
              className="
                group absolute left-[5%] top-0
                z-10 h-[79%] w-[77%]
                overflow-hidden
                rounded-[18px] sm:rounded-[24px]
                bg-[var(--surface)]
                shadow-lg
              "
            >
              <img
                src={images.office}
                alt="Modern creative agency office interior"
                width={1000}
                height={1000}
                loading="lazy"
                decoding="async"
                className="
                  h-full w-full object-cover
                  transition-transform duration-700
                  motion-safe:group-hover:scale-105
                "
              />

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/20 to-transparent
                "
              />
            </div>

            {/* Secondary Team Image */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: reduceMotion ? 0 : 0.25,
                duration: reduceMotion ? 0 : 0.8,
                ease,
              }}
              className="
                group absolute bottom-0 right-0
                z-20 h-[47%] w-[52%]
                overflow-hidden
                rounded-[18px] sm:rounded-[24px]
                border-[5px] sm:border-[7px]
                border-[var(--background)]
                bg-[var(--surface)]
                shadow-xl
              "
            >
              <img
                src={images.team}
                alt="Creative professionals discussing marketing ideas"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="
                  h-full w-full object-cover
                  transition-transform duration-700
                  motion-safe:group-hover:scale-105
                "
              />
            </motion.div>

            {/* Floating Glass Card */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                x: reduceMotion ? 0 : -15,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: reduceMotion ? 0 : 0.4,
                duration: reduceMotion ? 0 : 0.7,
                ease,
              }}
              className="
                absolute bottom-[17%] left-0 z-30
                flex items-center gap-3
                rounded-xl sm:rounded-2xl
                border border-[var(--border-color)]
                bg-white/90 dark:bg-[#151520]/90
                px-3 py-3 sm:px-5 sm:py-4
                shadow-[0_12px_40px_rgba(0,0,0,0.12)]
                backdrop-blur-xl
              "
            >
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-full
                  bg-[var(--zen-gold-soft)]
                  sm:h-12 sm:w-12
                "
              >
                <Asterisk
                  aria-hidden="true"
                  className="
                    h-6 w-6 sm:h-7 sm:w-7
                    text-[var(--zen-gold)]
                  "
                  strokeWidth={1.5}
                />
              </div>

              <div className="leading-relaxed">
                <p
                  className="
                    text-[10px] sm:text-xs
                    text-[var(--muted)]
                  "
                >
                  Creative Minds.
                </p>

                <p
                  className="
                    text-xs sm:text-sm
                    font-semibold
                    text-[var(--foreground)]
                  "
                >
                  Shared Purpose.
                </p>
              </div>
            </motion.div>

            {/* Vertical Typography */}

            <span
              aria-hidden="true"
              style={{
                writingMode: "vertical-rl",
              }}
              className="
                absolute right-1 top-2
                text-[8px] sm:text-[10px]
                font-medium uppercase
                tracking-[0.22em]
                text-[var(--zen-gold)]
              "
            >
              The Zen Marketing Story
            </span>

            {/* Decorative Dot Pattern */}

            <div
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(var(--zen-gold) 1px, transparent 1px)",
                backgroundSize: "9px 9px",
              }}
              className="
                absolute bottom-0 left-[5%]
                h-8 w-20
                sm:h-12 sm:w-28
                opacity-40
              "
            />

          </motion.div>

          {/* =====================================
              RIGHT SIDE — STORY CONTENT
          ===================================== */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.1,
            }}
            className="w-full"
          >

            {/* Section Label */}

            <motion.div
              variants={itemVariants}
              className="mb-4 flex items-center gap-2.5"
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
                Our Story
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-8
                  bg-[var(--zen-gold)]
                "
              />
            </motion.div>

            {/* Main Heading */}

            <motion.h2
              id="our-story-heading"
              variants={itemVariants}
              className="
                text-[22px] sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
                text-[var(--foreground)]
              "
            >
              More Than Marketing.

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                We Build Connections.
              </span>
            </motion.h2>

            {/* Story Paragraphs */}

            <motion.div
              variants={itemVariants}
              className="
                mt-4 space-y-3
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              <p>
                Every business has a story worth telling.
                We turn those stories into meaningful digital
                experiences that connect brands with the right
                people. Our work begins with understanding
                your business goals and the customers you
                want to reach.
              </p>

              <p>
                At Zen Marketing LLC, creative thinking meets
                practical strategy. We bring marketing and
                technology together to solve real business
                challenges. Every project reflects our
                commitment to clear communication and
                purposeful work.
              </p>
            </motion.div>

            {/* Highlighted Brand Philosophy */}

            <motion.div
              variants={itemVariants}
              className="
                mt-5
                rounded-r-xl
                border-l-[3px]
                border-[var(--zen-gold)]
                bg-[var(--zen-gold-soft)]
                px-4 py-3.5
                sm:px-5 sm:py-4
              "
            >
              <p
                className="
                  text-[13px] sm:text-[14px]
                  italic font-medium
                  leading-[1.75]
                  text-[var(--foreground)]
                "
              >
                Good marketing begins with understanding
                what makes a business different.
              </p>
            </motion.div>

            {/* Core Principles */}

            <motion.div
              variants={itemVariants}
              className="
                mt-6 grid grid-cols-2
                gap-4
              "
            >
              {principles.map((principle, index) => (
                <div
                  key={principle.number}
                  className={
                    index === 1
                      ? "border-l border-[var(--border-color)] pl-4 sm:pl-6"
                      : ""
                  }
                >
                  <span
                    className="
                      text-[22px] sm:text-[26px]
                      font-semibold
                      leading-none
                      text-[var(--zen-gold)]
                    "
                  >
                    {principle.number}.
                  </span>

                  <h3
                    className="
                      mt-2 text-xs
                      sm:text-[14px]
                      font-medium
                      text-[var(--foreground)]
                    "
                  >
                    {principle.title}
                  </h3>
                </div>
              ))}
            </motion.div>

            {/* Animated Text CTA */}

            <motion.div
              variants={itemVariants}
              className="mt-6"
            >
              <a
                href="#mission-vision"
                className="
                  group inline-flex
                  items-center gap-3
                  border-b
                  border-[var(--zen-gold)]
                  pb-2
                  text-[13px] sm:text-sm
                  font-semibold
                  text-[var(--foreground)]
                  transition-colors duration-300
                  hover:text-[var(--zen-gold)]
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >
                Discover Our Approach

                <ArrowUpRight
                  aria-hidden="true"
                  size={17}
                  strokeWidth={1.7}
                  className="
                    text-[var(--zen-gold)]
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-1
                    motion-safe:group-hover:-translate-y-1
                  "
                />
              </a>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
