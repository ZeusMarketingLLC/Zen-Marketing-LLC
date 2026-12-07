
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Asterisk,
  ArrowUpRight,
  CircleHelp,
  ChevronDown,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   SERVICES FAQ DATA
======================================== */

const faqs = [
  {
    question: "What digital marketing services do you offer?",
    answer:
      "We provide SEO, paid advertising and social media marketing services. Our team also handles website development and creative branding based on your business requirements.",
  },
  {
    question: "Can I choose an individual service?",
    answer:
      "Yes. You can select individual services based on your current business needs. Our team can also recommend a combined strategy when multiple services are required.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Pricing depends on your project requirements and selected services. We discuss your business goals before providing a personalized quote with a clear service scope.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Timelines depend on your selected services and market conditions. Paid advertising can generate traffic sooner than organic SEO. We discuss realistic expectations before starting your campaign.",
  },
  {
    question: "Will I receive updates on my campaigns?",
    answer:
      "Yes. We provide progress updates based on your agreed service scope and reporting schedule. Our reports help you understand campaign activities and relevant performance metrics.",
  },
  {
    question: "Do you provide ongoing website support?",
    answer:
      "Yes. We offer website maintenance and technical support based on your website requirements. Our services can include content updates and technical improvements within your agreed service scope.",
  },
];

/* ========================================
   ANIMATED FAQ VISUAL
======================================== */

function FAQVisual({ reduceMotion }) {
  return (
    <div
      aria-hidden="true"
      className="
        relative mx-auto
        flex h-[120px]
        sm:h-[135px]
        w-full max-w-[240px]
        items-center justify-center
      "
    >
      {/* Background Glow */}

      <div
        className="
          pointer-events-none
          absolute left-1/2 top-1/2
          h-28 w-28
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#d8b96c]/15
          blur-[45px]
        "
      />

      <svg
        viewBox="0 0 240 150"
        fill="none"
        className="h-full w-full"
      >
        {/* Decorative Rings */}

        {[35, 50, 65].map((radius) => (
          <circle
            key={radius}
            cx="120"
            cy="75"
            r={radius}
            stroke="#d8b96c"
            strokeOpacity=".12"
          />
        ))}

        <circle
          cx="120"
          cy="75"
          r="59"
          stroke="#d8b96c"
          strokeOpacity=".15"
          strokeDasharray="3 6"
        />

        {/* Floating Background Message */}

        <motion.g
          animate={
            reduceMotion
              ? { y: 0 }
              : { y: [0, -4, 0] }
          }
          transition={{
            duration: 5,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <g transform="rotate(-8 90 60)">
            <rect
              x="35"
              y="20"
              width="110"
              height="70"
              rx="14"
              fill="#292932"
              stroke="#d8b96c"
              strokeOpacity=".55"
            />

            <path
              d="M53 88L49 106L76 90"
              fill="#292932"
              stroke="#d8b96c"
              strokeOpacity=".55"
              strokeLinejoin="round"
            />

            {[61, 75, 89].map((x) => (
              <circle
                key={x}
                cx={x}
                cy="51"
                r="3"
                fill="#d8b96c"
                opacity=".65"
              />
            ))}

            <path
              d="M59 67H110M59 75H95"
              stroke="#d8b96c"
              strokeOpacity=".2"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </motion.g>

        {/* Main Question Message */}

        <motion.g
          animate={
            reduceMotion
              ? { y: 0 }
              : { y: [0, 4, 0] }
          }
          transition={{
            duration: 5,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <rect
            x="80"
            y="40"
            width="115"
            height="73"
            rx="15"
            fill="#19191f"
            stroke="#d8b96c"
            strokeWidth="1.2"
          />

          <path
            d="M166 112L174 128L146 113"
            fill="#19191f"
            stroke="#d8b96c"
            strokeLinejoin="round"
          />

          <rect
            x="86"
            y="46"
            width="103"
            height="61"
            rx="11"
            stroke="#d8b96c"
            strokeOpacity=".12"
          />

          {/* Question Mark */}

          <text
            x="138"
            y="94"
            fontSize="48"
            fontFamily="Georgia, serif"
            fill="#d8b96c"
            textAnchor="middle"
          >
            ?
          </text>
        </motion.g>

        {/* Decorative Points */}

        <circle
          cx="35"
          cy="115"
          r="2"
          fill="#d8b96c"
          opacity=".6"
        />

        <circle
          cx="210"
          cy="30"
          r="2.5"
          fill="#d8b96c"
          opacity=".7"
        />

        <path
          d="M208 72V84M202 78H214"
          stroke="#d8b96c"
          strokeOpacity=".6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* ========================================
   LUXURY DARK SUPPORT PANEL
======================================== */

function SupportPanel({ reduceMotion }) {
  return (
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
        duration: reduceMotion ? 0 : 0.6,
        ease,
      }}
      className="
        relative isolate
        flex min-w-0 flex-col
        justify-center
        overflow-hidden
        rounded-[18px]
        sm:rounded-[22px]
        border border-[#d8b96c]/25
        bg-[#19191f]
        p-4 sm:p-5
        text-white
      "
    >
      {/* Background Grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          opacity-[0.035]
          bg-[linear-gradient(to_right,#d8b96c_1px,transparent_1px),linear-gradient(to_bottom,#d8b96c_1px,transparent_1px)]
          bg-size-[25px_25px]
        "
      />

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-12 -bottom-12
          -z-10 h-52 w-52
          rounded-full
          bg-[#d8b96c]/10
          blur-[65px]
        "
      />

      {/* Panel Eyebrow */}

      <div className="flex items-center gap-2">
        <Asterisk
          size={17}
          strokeWidth={1.4}
          aria-hidden="true"
          className="shrink-0 text-[#d8b96c]"
        />

        <span
          className="
            text-[9px]
            sm:text-[10px]
            font-medium uppercase
            tracking-[0.14em]
            text-[#d8b96c]
          "
        >
          Your Questions Answered
        </span>
      </div>

      {/* Animated Message Graphic */}

      <FAQVisual reduceMotion={reduceMotion} />

      {/* Section Heading */}

      <h2
        id="services-faq-heading"
        className="
          text-[20px]
          sm:text-[22px]
          lg:text-[26px]
          font-semibold
          leading-[1.3]
          tracking-[-0.025em]
          text-white
        "
      >
        Questions?

        <span className="block text-[#d8b96c]">
          We Have Answers.
        </span>
      </h2>

      {/* Section Description */}

      <p
        className="
          mt-3 max-w-[340px]
          text-[13px]
          lg:text-[14px]
          leading-[1.75]
          text-[#b9b9c4]
        "
      >
        Understand our digital services before taking
        the next step with Zen Marketing. Our team
        is available to discuss your questions and
        business requirements.
      </p>

      {/* Contact CTA */}

      <div
        className="
          mt-4
          border-t border-[#d8b96c]/15
          pt-3
        "
      >
        <Link
          to="/contact"
          className="
            group flex w-full
            items-center justify-between
            gap-3 rounded-lg
            text-[#d8b96c]
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-[#d8b96c]
          "
        >
          <span
            className="
              text-[12px]
              sm:text-[13px]
              font-medium
              transition-colors duration-300
              group-hover:text-white
            "
          >
            Talk to Our Team
          </span>

          <span
            className="
              flex h-8 w-8
              shrink-0 items-center
              justify-center rounded-full
              border border-[#d8b96c]/30
              bg-[#d8b96c]/10
              transition-colors duration-300
              group-hover:bg-[#d8b96c]
              group-hover:text-[#19191f]
            "
          >
            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-0.5
                motion-safe:group-hover:-translate-y-0.5
              "
            />
          </span>
        </Link>
      </div>
    </motion.div>
  );
}

/* ========================================
   INTERACTIVE FAQ ITEM
======================================== */

function FAQItem({
  item,
  index,
  isOpen,
  onToggle,
  reduceMotion,
}) {
  const buttonId = `services-faq-button-${index}`;
  const answerId = `services-faq-answer-${index}`;

  return (
    <motion.article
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
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : index * 0.04,
        ease,
      }}
      className={`
        overflow-hidden
        rounded-[12px]
        border
        transition-colors duration-300
        ${
          isOpen
            ? `
              border-[var(--zen-gold)]
              bg-[var(--zen-gold-soft)]
            `
            : `
              border-[var(--border-color)]
              bg-[var(--surface)]
              hover:border-[var(--zen-gold)]
            `
        }
      `}
    >
      {/* FAQ Question */}

      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={onToggle}
          className="
            group flex w-full
            cursor-pointer
            items-center
            gap-2.5 sm:gap-3
            rounded-[12px]
            px-3 py-2.5
            sm:px-3.5 sm:py-3
            text-left
            focus-visible:outline-2
            focus-visible:outline-offset-[-3px]
            focus-visible:outline-[var(--zen-gold)]
          "
        >
          {/* Question Icon */}

          <span
            className={`
              flex h-8 w-8
              shrink-0 items-center
              justify-center rounded-lg
              transition-colors duration-300
              ${
                isOpen
                  ? `
                    bg-[var(--zen-gold)]
                    text-[var(--background)]
                  `
                  : `
                    bg-[var(--zen-gold-soft)]
                    text-[var(--zen-gold)]
                  `
              }
            `}
          >
            <CircleHelp
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>

          {/* Question Text */}

          <span
            className={`
              min-w-0 flex-1
              text-[13px]
              sm:text-[14px]
              lg:text-[15px]
              font-medium leading-snug
              transition-colors duration-300
              ${
                isOpen
                  ? "text-[var(--zen-gold)]"
                  : "text-[var(--foreground)]"
              }
            `}
          >
            {item.question}
          </span>

          {/* Expand & Collapse Icon */}

          <motion.span
            initial={false}
            animate={{
              rotate: isOpen ? 180 : 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
              ease,
            }}
            className="
              shrink-0
              text-[var(--zen-gold)]
            "
          >
            <ChevronDown
              size={17}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </motion.span>
        </button>
      </h3>

      {/* =====================================
          ANIMATED FAQ ANSWER
      ===================================== */}

      <div
        id={answerId}
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
      >
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease,
              }}
              className="overflow-hidden"
            >
              <div
                className="
                  pl-[54px]
                  sm:pl-[58px]
                  pr-4 pb-3
                  sm:pb-3.5
                "
              >
                <p
                  className="
                    border-t
                    border-[var(--zen-gold)]/20
                    pt-2.5
                    text-[13px]
                    lg:text-[14px]
                    leading-[1.75]
                    text-[var(--muted)]
                  "
                >
                  {item.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

/* ========================================
   MAIN SERVICES FAQ SECTION
======================================== */

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  function handleToggle(index) {
    setOpenIndex((current) =>
      current === index ? -1 : index
    );
  }

  return (
    <section
      id="services-faq"
      aria-labelledby="services-faq-heading"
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
        <div
          className="
            grid grid-cols-1
            items-center
            gap-4 sm:gap-5
            lg:grid-cols-[0.75fr_1.25fr]
            lg:gap-8
          "
        >

          {/* =====================================
              LEFT SIDE — SUPPORT PANEL
          ===================================== */}

          <SupportPanel
            reduceMotion={reduceMotion}
          />

          {/* =====================================
              RIGHT SIDE — FAQ ACCORDION
          ===================================== */}

          <div className="min-w-0 space-y-2">
            {faqs.map((item, index) => (
              <FAQItem
                key={item.question}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
