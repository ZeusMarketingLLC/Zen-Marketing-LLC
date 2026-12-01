import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   SECTION 02 - IMPACT DATA
   Replace sample values with verified data
======================================== */

const impactStats = [
  {
    id: "clients",
    value: 150,
    suffix: "+",
    label: "Clients Served",
  },
  {
    id: "projects",
    value: 250,
    suffix: "+",
    label: "Projects Completed",
  },
  {
    id: "industries",
    value: 10,
    suffix: "+",
    label: "Industries Served",
  },
  {
    id: "experience",
    value: 5,
    suffix: "+",
    label: "Years of Experience",
  },
];

/* ========================================
   ANIMATED COUNTER
======================================== */

function AnimatedCounter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    if (reduceMotion) {
      return;
    }

    let frameId;
    let observer;
    let started = false;

    const startAnimation = () => {
      if (started) return;

      started = true;

      const duration = 1800;
      const startTime = performance.now();

      const update = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);

        const eased = 1 - Math.pow(1 - progress, 4);

        setCount(Math.floor(eased * value));

        if (progress < 1) {
          frameId = requestAnimationFrame(update);
        } else {
          setCount(value);
        }
      };

      frameId = requestAnimationFrame(update);
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value, reduceMotion]);

  return (
    <span ref={counterRef}>
      {reduceMotion ? value : count}
      {suffix}
    </span>
  );
}

export default function HomeImpact() {
  const reduceMotion = useReducedMotion();

  return (
      <section
        id="impact"
        aria-labelledby="impact-heading"
        className="
    relative isolate
    w-full overflow-hidden
    bg-[var(--background)]
    py-16
    text-[var(--foreground)]
    transition-colors duration-300
    sm:py-20
    lg:py-24
  "
      >
        {/* Background Golden Glow */}
        <div
          aria-hidden="true"
          className="
      pointer-events-none
      absolute -left-40 top-0
      h-[400px] w-[400px]
      rounded-full
      bg-[var(--zen-gold-soft)]
      opacity-40
      blur-[120px]
    "
        />

        <div
          aria-hidden="true"
          className="
      pointer-events-none
      absolute -bottom-44 -right-36
      h-[420px] w-[420px]
      rounded-full
      bg-[var(--zen-gold-soft)]
      opacity-40
      blur-[120px]
    "
        />

        {/* Decorative Corner Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 300"
          className="
      pointer-events-none
      absolute -left-20 -top-20
      h-[260px] w-[260px]
      fill-none
      text-[var(--zen-gold)]
      opacity-25
    "
        >
          <circle cx="0" cy="0" r="140" stroke="currentColor" strokeWidth="1" />

          <circle cx="0" cy="0" r="190" stroke="currentColor" strokeWidth="1" />

          <circle cx="0" cy="0" r="245" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* Main Container */}
        <div
          className="
      relative mx-auto
      w-full max-w-[1350px]
      px-5
      sm:px-8
      lg:px-10
    "
        >
          {/* ========================================
        SECTION HEADING
    ======================================== */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.75,
              ease,
            }}
            className="
        mx-auto mb-11
        max-w-[800px]
        text-center
        sm:mb-14
      "
          >
            {/* Eyebrow */}
            <div
              className="
          mb-5 flex
          items-center
          justify-center
          gap-4
        "
            >
              <span
                aria-hidden="true"
                className="
            h-px w-8
            bg-[var(--zen-gold)]
            sm:w-12
          "
              />

              <span
                className="
            text-[10px]
            font-bold
            uppercase
            tracking-[0.28em]
            text-[var(--zen-gold)]
            sm:text-[11px]
          "
              >
                Our Impact
              </span>

              <span
                aria-hidden="true"
                className="
            h-px w-8
            bg-[var(--zen-gold)]
            sm:w-12
          "
              />
            </div>

            {/* Heading */}
            <h2
              id="impact-heading"
              className="
          text-[22px]
          font-semibold
          leading-[1.3]
          tracking-tight
          sm:text-[26px]
          lg:text-[30px]
        "
            >
              The Numbers Behind{" "}
              <span className="text-[var(--zen-gold)]">Our Work.</span>
            </h2>

            {/* Description */}
            <p
              className="
          mx-auto mt-4
          max-w-[580px]
          text-[13px]
          leading-[1.8]
          text-[var(--muted)]
          sm:text-[14px]
          lg:text-[15px]
        "
            >
              A closer look at the businesses and projects behind our journey.
            </p>
          </motion.div>

          {/* ========================================
        STATISTICS GRID
    ======================================== */}

          <div
            className="
        grid grid-cols-2
        gap-3
        sm:gap-5
        lg:grid-cols-4
      "
          >
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 40,
                        scale: 0.96,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  ease,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -6,
                        scale: 1.015,
                      }
                }
                className="
            group relative isolate
            flex min-h-[225px]
            flex-col
            overflow-hidden
            rounded-[20px]
            border
            border-[var(--border-color)]
            bg-[var(--surface)]
            p-4
            shadow-[0_15px_40px_rgba(0,0,0,0.035)]
            transition-[border-color,box-shadow]
            duration-300
            hover:border-[var(--zen-gold)]
            hover:shadow-[0_18px_50px_rgba(169,135,67,0.12)]
            sm:min-h-[285px]
            sm:rounded-[24px]
            sm:p-6
            lg:min-h-[300px]
          "
              >
                {/* Hover Golden Glow */}
                <div
                  aria-hidden="true"
                  className="
              pointer-events-none
              absolute -bottom-24
              left-1/2
              h-52 w-52
              -translate-x-1/2
              rounded-full
              bg-[var(--zen-gold-soft)]
              opacity-30
              blur-[70px]
              transition-opacity
              duration-500
              group-hover:opacity-100
            "
                />

                {/* Card Content */}
                <div className="relative z-10">
                  {/* Animated Number */}
                  <div
                    className="
                text-[34px]
                font-bold
                leading-none
                tracking-tight
                text-[var(--zen-gold)]
                sm:text-[48px]
                lg:text-[52px]
              "
                  >
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>

                  {/* Statistic Label */}
                  <h3
                    className="
                mt-3
                text-[12px]
                font-semibold
                leading-[1.35]
                text-[var(--foreground)]
                sm:text-[15px]
                lg:text-[16px]
              "
                  >
                    {stat.label}
                  </h3>
                </div>

                {/* ========================================
              UNIQUE CARD ILLUSTRATIONS
          ======================================== */}

                <div
                  aria-hidden="true"
                  className="
              pointer-events-none
              absolute inset-x-0
              bottom-0
              h-[46%]
              overflow-hidden
            "
                >
                  {/* Card 1: Flowing Wave */}
                  {stat.id === "clients" && (
                    <svg
                      viewBox="0 0 300 130"
                      preserveAspectRatio="none"
                      className="
                  absolute inset-0
                  h-full w-full
                  fill-none
                  text-[var(--zen-gold)]
                "
                    >
                      {[0, 1, 2, 3, 4, 5].map((line) => (
                        <motion.path
                          key={line}
                          d={`
                      M -20 ${95 + line * 6}
                      C 85 ${20 + line * 5},
                        160 ${145 - line * 6},
                        320 ${30 + line * 7}
                    `}
                          stroke="currentColor"
                          strokeWidth="1"
                          opacity={0.14 + line * 0.08}
                          initial={reduceMotion ? false : { pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.5,
                            delay: line * 0.12,
                          }}
                        />
                      ))}
                    </svg>
                  )}

                  {/* Card 2: Growth Bars */}
                  {stat.id === "projects" && (
                    <svg
                      viewBox="0 0 300 130"
                      preserveAspectRatio="none"
                      className="
                  absolute inset-0
                  h-full w-full
                  text-[var(--zen-gold)]
                "
                    >
                      {[35, 55, 78, 105].map((height, barIndex) => (
                        <motion.rect
                          key={barIndex}
                          x={45 + barIndex * 55}
                          y={130 - height}
                          width="34"
                          height={height}
                          rx="4"
                          fill="currentColor"
                          fillOpacity="0.13"
                          stroke="currentColor"
                          strokeOpacity="0.5"
                          initial={reduceMotion ? false : { scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true }}
                          style={{
                            transformOrigin: "bottom",
                          }}
                          transition={{
                            duration: 0.65,
                            delay: barIndex * 0.1,
                          }}
                        />
                      ))}

                      <path
                        d="
                    M 35 115
                    Q 155 95 270 15
                  "
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.6"
                      />
                    </svg>
                  )}

                  {/* Card 3: Orbit Rings */}
                  {stat.id === "industries" && (
                    <svg
                      viewBox="0 0 300 130"
                      preserveAspectRatio="none"
                      className="
                  absolute inset-0
                  h-full w-full
                  fill-none
                  text-[var(--zen-gold)]
                "
                    >
                      {[75, 115, 155].map((radius, ringIndex) => (
                        <motion.circle
                          key={radius}
                          cx="150"
                          cy="145"
                          r={radius}
                          stroke="currentColor"
                          strokeWidth="1"
                          opacity={0.5 - ringIndex * 0.1}
                          initial={reduceMotion ? false : { pathLength: 0 }}
                          whileInView={{
                            pathLength: 1,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.4,
                            delay: ringIndex * 0.15,
                          }}
                        />
                      ))}

                      <circle
                        cx="150"
                        cy="145"
                        r="35"
                        fill="currentColor"
                        fillOpacity="0.08"
                        stroke="none"
                      />

                      <circle
                        cx="90"
                        cy="80"
                        r="5"
                        fill="currentColor"
                        stroke="none"
                      />

                      <circle
                        cx="220"
                        cy="55"
                        r="5"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  )}

                  {/* Card 4: Mountain Growth */}
                  {stat.id === "experience" && (
                    <svg
                      viewBox="0 0 300 130"
                      preserveAspectRatio="none"
                      className="
                  absolute inset-0
                  h-full w-full
                  text-[var(--zen-gold)]
                "
                    >
                      <motion.path
                        d="
                    M 0 130
                    L 80 85
                    L 125 100
                    L 195 20
                    L 260 85
                    L 300 70
                    V 130
                    Z
                  "
                        fill="currentColor"
                        fillOpacity="0.08"
                        stroke="currentColor"
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                        initial={
                          reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 25,
                              }
                        }
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          ease,
                        }}
                      />

                      <path
                        d="M 195 20 V 2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />

                      <path
                        d="
                    M 195 2
                    L 215 9
                    L 195 16
                    Z
                  "
                        fill="currentColor"
                        opacity="0.8"
                      />
                    </svg>
                  )}
                </div>

                {/* Small Gold Corner Accent */}
                <div
                  aria-hidden="true"
                  className="
              absolute right-0 top-0
              h-14 w-14
              rounded-bl-[35px]
              bg-[var(--zen-gold-soft)]
              opacity-0
              transition-opacity
              duration-300
              group-hover:opacity-100
            "
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
  );
}
