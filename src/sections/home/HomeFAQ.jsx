
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Plus,
  Minus,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

/* ========================================
   FAQ CONTENT
======================================== */

const faqs = [
  {
    id: "services",
    question: "What digital marketing services do you offer?",
    answer:
      "We offer SEO, Google Ads management, social media marketing, website development, local SEO and digital strategy.",
  },
  {
    id: "seo-results",
    question: "How long does it take to see SEO results?",
    answer:
      "SEO results depend on your competition and the current condition of your website. Meaningful improvements often take several months.",
  },
  {
    id: "small-business",
    question: "Do you work with small businesses?",
    answer:
      "Yes. We work with small businesses and growing companies across different industries. Our recommendations reflect your business goals and budget.",
  },
  {
    id: "pricing",
    question: "How much do your marketing services cost?",
    answer:
      "Pricing depends on your project requirements and marketing goals. Contact our team to discuss your needs and receive a personalized proposal.",
  },
  {
    id: "reports",
    question: "Will I receive marketing performance reports?",
    answer:
      "We provide monthly performance reports so you can understand your campaign activity and results. Our team also discusses progress and future recommendations.",
  },
  {
    id: "existing-website",
    question: "Can you work with my existing website?",
    answer:
      "Yes. We can review your existing website and recommend improvements based on its current condition and your business objectives.",
  },
  {
    id: "custom-plans",
    question: "Do you offer customized marketing plans?",
    answer:
      "Yes. We develop marketing plans based on your industry and audience. Every business receives recommendations that reflect its specific goals and requirements.",
  },
  {
    id: "get-started",
    question: "How do I get started with Zen Marketing?",
    answer:
      "Contact our team to discuss your business goals and marketing requirements. We can then recommend the next steps for your project.",
  },
];

/* ========================================
   ANIMATION CONFIGURATION
======================================== */

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   REUSABLE FAQ ITEM
======================================== */

function FAQItem({
  faq,
  activeFAQ,
  setActiveFAQ,
  reduceMotion,
}) {
  const isOpen = activeFAQ === faq.id;

  const toggleFAQ = () => {
    setActiveFAQ((current) =>
      current === faq.id ? null : faq.id
    );
  };

  return (
    <div
      className={`
        relative w-full min-w-0
        overflow-hidden
        rounded-[16px]
        border
        bg-[var(--surface)]
        transition-colors duration-300

        ${
          isOpen
            ? "border-[var(--zen-gold)]"
            : "border-[var(--border-color)] hover:border-[var(--zen-gold)]/50"
        }
      `}
    >
      {/* QUESTION BUTTON */}

      <button
        type="button"
        id={`home-faq-trigger-${faq.id}`}
        aria-expanded={isOpen}
        aria-controls={`home-faq-panel-${faq.id}`}
        onClick={toggleFAQ}
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
        }}
        className="
          group relative
          min-h-[60px]
          cursor-pointer
          items-center justify-between
          gap-3

          px-4 py-3.5
          sm:px-5 sm:py-4

          text-left
          text-[var(--foreground)]

          outline-none

          focus-visible:outline-2
          focus-visible:outline-offset-[-3px]
          focus-visible:outline-[var(--zen-gold)]
        "
      >
        {/* QUESTION TEXT */}

        <span
          className="
            min-w-0 flex-1
            text-[13px]
            font-medium
            leading-[1.6]

            sm:text-[14px]
            lg:text-[15px]
          "
        >
          {faq.question}
        </span>

        {/* ANIMATED ICON */}

        <motion.span
          initial={false}
          animate={{
            rotate: isOpen ? 180 : 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.35,
            ease,
          }}
          className={`
            relative
            flex h-8 w-8
            min-h-8 min-w-8
            shrink-0

            items-center justify-center
            rounded-full

            transition-colors duration-300

            ${
              isOpen
                ? "bg-[var(--zen-gold)] text-white dark:text-[#171717]"
                : "bg-[var(--zen-gold-soft)] text-[var(--zen-gold)]"
            }
          `}
          aria-hidden="true"
        >
          <AnimatePresence
            initial={false}
            mode="wait"
          >
            {isOpen ? (
              <motion.span
                key="minus"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, scale: 0.7 }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.7,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
                className="
                  flex items-center justify-center
                "
              >
                <Minus
                  size={17}
                  strokeWidth={1.8}
                />
              </motion.span>
            ) : (
              <motion.span
                key="plus"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, scale: 0.7 }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.7,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
                className="
                  flex items-center justify-center
                "
              >
                <Plus
                  size={17}
                  strokeWidth={1.8}
                />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      </button>

      {/* ANSWER PANEL */}

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key={faq.id}
            id={`home-faq-panel-${faq.id}`}
            role="region"
            aria-labelledby={`home-faq-trigger-${faq.id}`}
            initial={
              reduceMotion
                ? false
                : {
                    height: 0,
                    opacity: 0,
                  }
            }
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    height: {
                      duration: 0.45,
                      ease,
                    },
                    opacity: {
                      duration: 0.25,
                    },
                  }
            }
            className="overflow-hidden"
          >
            <div
              className="
                px-4 pb-4
                sm:px-5 sm:pb-5
              "
            >
              {/* DIVIDER */}

              <div
                aria-hidden="true"
                className="
                  mb-3 h-px w-full
                  bg-[var(--border-color)]
                "
              />

              {/* ANSWER TEXT */}

              <motion.p
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: -6,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                  ease,
                }}
                className="
                  text-[13px]
                  leading-[1.85]
                  text-[var(--muted)]

                  sm:text-[14px]
                "
              >
                {faq.answer}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ========================================
   HOME FAQ SECTION
======================================== */

export default function HomeFAQ() {
  const reduceMotion = useReducedMotion();

  const [activeFAQ, setActiveFAQ] = useState(
    faqs[0].id
  );

  const leftFAQs = faqs.slice(0, 4);
  const rightFAQs = faqs.slice(4);

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="
        zen-section
        relative isolate
        w-full overflow-hidden

        bg-[var(--background)]
        text-[var(--foreground)]

        transition-colors duration-300
      "
    >
      {/* MAIN CONTAINER */}

      <div
        className="
          relative z-10
          mx-auto w-full
          max-w-[1350px]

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
              : {
                  opacity: 0,
                  y: 20,
                }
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
            duration: reduceMotion ? 0 : 0.6,
            ease,
          }}
          className="
            mx-auto mb-7
            max-w-[800px]
            text-center

            sm:mb-9
            lg:mb-10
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
              Good To Know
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
            id="home-faq-heading"
            className="
              text-[22px]
              font-semibold
              leading-[1.3]
              tracking-tight

              sm:text-[26px]
              lg:text-[30px]
            "
          >
            Your Questions.{" "}

            <span className="text-[var(--zen-gold)]">
              Clear Answers.
            </span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="
              mx-auto mt-3
              max-w-[620px]

              text-[13px]
              leading-relaxed
              text-[var(--muted)]

              sm:text-[14px]
              lg:text-[15px]
            "
          >
            Everything you need to know before starting
            your digital marketing journey with us.
          </p>
        </motion.div>

        {/* ========================================
            FAQ TWO COLUMN LAYOUT
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 20,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            ease,
          }}
          className="
            grid w-full min-w-0
            grid-cols-1
            items-start

            gap-3

            md:grid-cols-2
            md:gap-4
            lg:gap-5
          "
        >
          {/* LEFT COLUMN */}

          <div
            className="
              flex w-full min-w-0
              flex-col gap-3
            "
          >
            {leftFAQs.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                activeFAQ={activeFAQ}
                setActiveFAQ={setActiveFAQ}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          {/* RIGHT COLUMN */}

          <div
            className="
              flex w-full min-w-0
              flex-col gap-3
            "
          >
            {rightFAQs.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                activeFAQ={activeFAQ}
                setActiveFAQ={setActiveFAQ}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </motion.div>

        {/* ========================================
            CONTACT CTA
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 12,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease,
          }}
          className="
            mt-6 flex flex-wrap
            items-center justify-center
            gap-2.5

            text-center

            sm:mt-8
          "
        >
          <p
            className="
              text-[13px]
              text-[var(--muted)]

              sm:text-[14px]
            "
          >
            Still have a question?
          </p>

          <Link
            to="/contact"
            className="
              group inline-flex
              items-center justify-center
              gap-1.5

              rounded-full

              text-[13px]
              font-semibold
              text-[var(--zen-gold)]

              transition-all duration-300

              hover:gap-2.5

              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[var(--zen-gold)]

              sm:text-[14px]
            "
          >
            Let's Talk

            <ArrowUpRight
              size={16}
              strokeWidth={1.8}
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
      </div>
    </section>
  );
}
