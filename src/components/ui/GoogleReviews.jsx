
import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

/* ========================================
   ELFSIGHT CONFIGURATION
======================================== */

const WIDGET_ID =
  "0a367171-215d-41f1-b675-108e54ae7932";

const SCRIPT_URL =
  "https://elfsightcdn.com/platform.js";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   GOOGLE REVIEWS COMPONENT
======================================== */

export default function GoogleReviews() {
  const reduceMotion = useReducedMotion();

  /* LOAD ELFSIGHT SCRIPT ONLY ONCE */

  useEffect(() => {
    const existingScript = document.querySelector(
      `script[src="${SCRIPT_URL}"]`
    );

    if (!existingScript) {
      const script = document.createElement("script");

      script.src = SCRIPT_URL;
      script.async = true;

      document.body.appendChild(script);
    }
  }, []);

  return (
    <section
      id="google-reviews"
      aria-labelledby="google-reviews-heading"
      className="
        zen-section
        relative isolate
        w-full overflow-hidden

        bg-[var(--background)]
        text-[var(--foreground)]

        transition-colors duration-300
      "
    >
      {/* GLOBAL WIDTH CONTAINER */}

      <div
        className="
          relative mx-auto
          w-full max-w-[1350px]

          px-5 sm:px-8 lg:px-10
        "
      >
        {/* ========================================
            SECTION HEADER
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease,
          }}
          className="
            mx-auto mb-6
            max-w-[800px]
            text-center

            sm:mb-8
            lg:mb-9
          "
        >
          {/* EYEBROW */}

          <div
            className="
              mb-3 flex
              items-center justify-center
              gap-2.5
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-5
                bg-[var(--zen-gold)]
                sm:w-7
              "
            />

            <span
              className="
                text-[10px]
                font-semibold
                uppercase tracking-[0.18em]

                text-[var(--zen-gold)]
                sm:text-[11px]
              "
            >
              Client Experiences
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-5
                bg-[var(--zen-gold)]
                sm:w-7
              "
            />
          </div>

          {/* MAIN HEADING */}

          <h2
            id="google-reviews-heading"
            className="
              text-[22px]
              font-semibold
              leading-[1.3]
              tracking-tight

              sm:text-[26px]
              lg:text-[30px]
            "
          >
            Real People.{" "}

            <span className="text-[var(--zen-gold)]">
              Real Experiences.
            </span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="
              mx-auto mt-3
              max-w-[650px]

              text-[13px]
              leading-relaxed
              text-[var(--muted)]

              sm:text-[14px]
              lg:text-[15px]
            "
          >
            See what our clients say about working
            with Zen Marketing LLC.
          </p>
        </motion.div>

        {/* ========================================
            LIVE GOOGLE REVIEWS WIDGET
        ======================================== */}

        <div
          className="
            relative
            w-full min-w-0
          "
        >
          <div
            className={`elfsight-app-${WIDGET_ID}`}
            data-elfsight-app-lazy=""
          />
        </div>

      </div>
    </section>
  );
}
