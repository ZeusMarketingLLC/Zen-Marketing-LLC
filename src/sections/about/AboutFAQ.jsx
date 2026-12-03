
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  MessagesSquare,
  ArrowUpRight,
  Plus,
  Asterisk,
} from "lucide-react";

/* =========================================
   FAQ DATA
========================================= */

const faqs = [
  {
    question: "What makes Zen Marketing LLC different?",
    answer:
      "We combine creative thinking with practical digital strategies. Our approach starts with understanding your business goals and customer needs. We focus on clear communication and meaningful progress rather than making unrealistic promises.",
  },
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with businesses across transportation, hospitality and home services. Our team also supports professional services and other businesses seeking a stronger digital presence.",
  },
  {
    question: "Do you offer customized marketing strategies?",
    answer:
      "Yes. We develop marketing strategies based on your business objectives and target audience. We consider your industry and available budget before recommending suitable digital marketing services.",
  },
  {
    question: "How do you communicate project progress?",
    answer:
      "We share project updates and relevant performance reports to keep you informed. Our team discusses completed work and upcoming priorities so you understand the direction of your marketing projects.",
  },
  {
    question: "Can you manage multiple digital marketing services?",
    answer:
      "Yes. Our services include SEO and paid advertising alongside social media marketing and website development. We can bring these services together based on your business requirements.",
  },
  {
    question: "How can I start working with your team?",
    answer:
      "Start by contacting our team through the contact page. We can discuss your business goals and current marketing challenges. This conversation helps us recommend services that match your needs.",
  },
];

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   INDIVIDUAL FAQ ITEM
========================================= */

function FAQItem({
  item,
  index,
  isOpen,
  onToggle,
  reduceMotion,
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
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
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.07,
        ease,
      }}
      className={`
        group relative overflow-hidden
        rounded-[14px] sm:rounded-[18px]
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
              hover:border-[var(--zen-gold)]/50
            `
        }
      `}
    >

      {/* ==============================
          FAQ QUESTION
      ============================== */}

      <h3>
        <button
          type="button"
          id={`about-faq-button-${index}`}
          aria-expanded={isOpen}
          aria-controls={`about-faq-panel-${index}`}
          onClick={onToggle}
          className="
            flex w-full cursor-pointer
            items-center gap-3 sm:gap-4
            rounded-[14px] sm:rounded-[18px]
            px-4 py-4
            sm:px-5 sm:py-5
            lg:px-6
            text-left
            focus-visible:outline-2
            focus-visible:outline-offset-[-3px]
            focus-visible:outline-[var(--zen-gold)]
          "
        >

          {/* Question Number */}

          <span
            aria-hidden="true"
            className="
              w-6 shrink-0
              text-[11px] sm:text-[13px]
              font-medium
              text-[var(--zen-gold)]
            "
          >
            {number}
          </span>

          {/* Question Text */}

          <span
            className="
              min-w-0 flex-1
              text-[14px] sm:text-[15px]
              lg:text-[16px]
              font-medium
              leading-[1.5]
              text-[var(--foreground)]
            "
          >
            {item.question}
          </span>

          {/* Animated Plus Icon */}

          <span
            className={`
              flex h-8 w-8
              sm:h-9 sm:w-9
              shrink-0 items-center
              justify-center
              rounded-full border
              transition-colors duration-300
              ${
                isOpen
                  ? `
                    border-[#a98743]
                    bg-[#a98743]
                    text-white
                  `
                  : `
                    border-[var(--border-color)]
                    bg-[var(--background)]
                    text-[var(--zen-gold)]
                    group-hover:border-[var(--zen-gold)]
                  `
              }
            `}
          >
            <motion.span
              animate={{
                rotate: isOpen ? 180 : 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
              }}
            >
              <Plus
                aria-hidden="true"
                size={17}
                strokeWidth={1.6}
                className={`
                  transition-transform duration-300
                  ${isOpen ? "scale-y-0" : "scale-y-100"}
                `}
              />
            </motion.span>

            {isOpen && (
              <span
                aria-hidden="true"
                className="
                  absolute h-px w-3.5
                  bg-white
                "
              />
            )}
          </span>

        </button>
      </h3>

      {/* ==============================
          EXPANDABLE FAQ ANSWER
      ============================== */}

      <div
        id={`about-faq-panel-${index}`}
        role="region"
        aria-labelledby={`about-faq-button-${index}`}
        aria-hidden={!isOpen}
      >
        <motion.div
          initial={false}
          animate={{
            height: isOpen ? "auto" : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.35,
            ease,
          }}
          className="overflow-hidden"
        >
          <div
            className="
              pb-5 pl-[52px] pr-4
              sm:pb-6 sm:pl-[60px] sm:pr-5
              lg:pl-[64px] lg:pr-6
            "
          >

            {/* Gold Divider */}

            <div
              aria-hidden="true"
              className="
                mb-3 h-px w-full
                bg-[var(--zen-gold)]
                opacity-20
              "
            />

            {/* Answer Content */}

            <p
              className="
                text-[13px] sm:text-[14px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              {item.answer}
            </p>

          </div>
        </motion.div>
      </div>

    </motion.div>
  );
}

/* =========================================
   DECORATIVE CONTACT CARD PATTERN
========================================= */

function ContactPattern() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute -right-24 -top-24
        h-[280px] w-[280px]
        rounded-full
      "
    >
      {[0, 1, 2, 3, 4].map((ring) => (
        <span
          key={ring}
          style={{
            inset: `${ring * 20}px`,
          }}
          className="
            absolute rounded-full
            border border-[#d8b96c]/15
          "
        />
      ))}
    </div>
  );
}

/* =========================================
   PREMIUM CONTACT SPOTLIGHT
========================================= */

function ContactSpotlight({ reduceMotion }) {
  return (
    <motion.div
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
        delay: reduceMotion ? 0 : 0.15,
        ease,
      }}
      className="
        group relative isolate
        mt-6 sm:mt-8
        overflow-hidden
        rounded-[20px] sm:rounded-[24px]
        border border-[#d8b96c]/25
        bg-[#19191f]
        p-5 sm:p-7 lg:p-8
        text-white
      "
    >

      {/* Decorative Background */}

      <ContactPattern />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-24 -left-24
          h-56 w-56 rounded-full
          bg-[#d8b96c]/10
          blur-[70px]
        "
      />

      {/* Contact Card Header */}

      <div
        className="
          relative z-10
          flex items-center
          justify-between gap-4
        "
      >

        {/* Contact Icon */}

        <div
          className="
            flex h-12 w-12
            sm:h-14 sm:w-14
            items-center justify-center
            rounded-xl sm:rounded-2xl
            border border-[#d8b96c]/25
            bg-[#d8b96c]/10
          "
        >
          <MessagesSquare
            aria-hidden="true"
            strokeWidth={1.4}
            className="
              h-6 w-6 sm:h-7 sm:w-7
              text-[#d8b96c]
              transition-transform duration-500
              motion-safe:group-hover:scale-110
            "
          />
        </div>

        {/* Decorative Brand Symbol */}

        <Asterisk
          aria-hidden="true"
          strokeWidth={1.2}
          className="
            h-7 w-7 sm:h-9 sm:w-9
            text-[#d8b96c]/70
            transition-transform duration-700
            motion-safe:group-hover:rotate-90
          "
        />

      </div>

      {/* Contact Card Content */}

      <div className="relative z-10 mt-6">

        <span
          className="
            text-[9px] sm:text-[11px]
            font-medium uppercase
            tracking-[0.18em]
            text-[#d8b96c]
          "
        >
          We Are Here to Help
        </span>

        <h3
          className="
            mt-3
            text-[20px] sm:text-[23px]
            lg:text-[26px]
            font-semibold
            leading-[1.3]
            tracking-[-0.025em]
            text-white
          "
        >
          Still Have Questions?
        </h3>

        <p
          className="
            mt-3
            max-w-[350px]
            text-[13px] sm:text-[14px]
            leading-[1.8]
            text-[#b9b9c4]
          "
        >
          Sometimes a conversation is the best place
          to start. Our team is here to discuss your
          business needs and answer your questions.
        </p>

      </div>

      {/* ==============================
          CONTACT CTA
      ============================== */}

      <div
        className="
          relative z-10
          mt-6 sm:mt-7
          border-t border-[#d8b96c]/20
          pt-4 sm:pt-5
        "
      >
        <Link
          to="/contact"
          className="
            group/contact flex w-full
            items-center justify-between
            gap-3 rounded-xl
            transition-colors duration-300
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#d8b96c]
          "
        >
          <span
            className="
              text-[13px] sm:text-[14px]
              font-medium
              text-[#d8b96c]
              transition-colors duration-300
              group-hover/contact:text-white
            "
          >
            Talk to Our Team
          </span>

          <span
            className="
              flex h-10 w-10
              sm:h-11 sm:w-11
              shrink-0 items-center
              justify-center rounded-full
              border border-[#d8b96c]/40
              bg-[#d8b96c]/10
              transition-colors duration-300
              group-hover/contact:border-[#a98743]
              group-hover/contact:bg-[#a98743]
            "
          >
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.5}
              size={21}
              className="
                text-[#d8b96c]
                transition-all duration-300
                group-hover/contact:text-white
                motion-safe:group-hover/contact:translate-x-0.5
                motion-safe:group-hover/contact:-translate-y-0.5
              "
            />
          </span>
        </Link>
      </div>

    </motion.div>
  );
}

/* =========================================
   MAIN ABOUT FAQ SECTION
========================================= */

export default function AboutFAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  function handleToggle(index) {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  }

  return (
    <section
      id="about-faq"
      aria-labelledby="about-faq-heading"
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
          mx-auto w-full
          max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        <div
          className="
            grid grid-cols-1
            items-start
            gap-8 sm:gap-10
            lg:grid-cols-[0.85fr_1.15fr]
            lg:gap-12 xl:gap-16
          "
        >

          {/* =====================================
              LEFT SIDE — HEADING & CONTACT CARD
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease,
            }}
            className="min-w-0"
          >

            {/* Section Eyebrow */}

            <div
              className="
                mb-4 flex
                items-center gap-2.5
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-2 w-2 shrink-0
                  rounded-full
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
                Good to Know
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Section Heading */}

            <h2
              id="about-faq-heading"
              className="
                text-[22px] sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
                text-[var(--foreground)]
              "
            >
              Curious About Us?

              <span
                className="
                  block text-[var(--zen-gold)]
                "
              >
                Let Us Talk.
              </span>
            </h2>

            {/* Section Introduction */}

            <p
              className="
                mt-4 max-w-[430px]
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              Get to know our agency and how we approach
              digital marketing partnerships. These
              frequently asked questions explain what
              you can expect when working with
              Zen Marketing LLC.
            </p>

            {/* Desktop Contact Card */}

            <div className="hidden lg:block">
              <ContactSpotlight
                reduceMotion={reduceMotion}
              />
            </div>

          </motion.div>

          {/* =====================================
              RIGHT SIDE — FAQ ACCORDION
          ===================================== */}

          <div className="min-w-0 w-full">

            {/* FAQ List Header */}

            <div
              className="
                mb-4 sm:mb-5
                flex items-center
                justify-between gap-3
                border-b
                border-[var(--border-color)]
                px-1 pb-3
              "
            >
              <span
                className="
                  text-[10px] sm:text-xs
                  font-semibold uppercase
                  tracking-[0.15em]
                  text-[var(--zen-gold)]
                "
              >
                Frequently Asked Questions
              </span>

              <span
                className="
                  text-[10px] sm:text-xs
                  font-medium
                  tracking-[0.15em]
                  text-[var(--zen-gold)]
                "
              >
                01 — {String(faqs.length).padStart(2, "0")}
              </span>
            </div>

            {/* FAQ Items */}

            <div
              className="
                flex flex-col
                gap-2.5 sm:gap-3
              "
            >
              {faqs.map((item, index) => (
                <FAQItem
                  key={item.question}
                  item={item}
                  index={index}
                  isOpen={activeIndex === index}
                  onToggle={() => handleToggle(index)}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>

          </div>

          {/* Mobile and Tablet Contact Card */}

          <div className="lg:hidden -mt-5 sm:-mt-6">
            <ContactSpotlight
              reduceMotion={reduceMotion}
            />
          </div>

        </div>

        {/* =====================================
            BOTTOM BRAND SIGNATURE
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 12,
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
            mt-7 sm:mt-9
            flex items-center
            justify-center
            gap-3 sm:gap-5
          "
        >
          <span
            aria-hidden="true"
            className="
              h-px flex-1
              bg-[var(--border-color)]
            "
          />

          <Asterisk
            aria-hidden="true"
            strokeWidth={1.5}
            className="
              h-4 w-4 shrink-0
              sm:h-5 sm:w-5
              text-[var(--zen-gold)]
            "
          />

          <span
            className="
              text-center
              text-[8px] sm:text-[10px]
              lg:text-[11px]
              font-medium uppercase
              tracking-[0.12em]
              sm:tracking-[0.18em]
              text-[var(--zen-gold)]
            "
          >
            Clear Answers. Better Understanding.
          </span>

          <Asterisk
            aria-hidden="true"
            strokeWidth={1.5}
            className="
              h-4 w-4 shrink-0
              sm:h-5 sm:w-5
              text-[var(--zen-gold)]
            "
          />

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
