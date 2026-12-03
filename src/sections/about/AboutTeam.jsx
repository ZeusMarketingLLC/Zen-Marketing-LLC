
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Asterisk,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

/* =========================================
   TEAM MEMBERS DATA
========================================= */

const teamMembers = [
  {
    id: "01",
    name: "Team Member 01",
    role: "Agency Leadership",
    department: "Leadership",
    image: "/images/about/team-member-01.png",
    alt: "Illustrative portrait for agency leadership",
  },
  {
    id: "02",
    name: "Team Member 02",
    role: "Marketing & Strategy",
    department: "Strategy",
    image: "/images/about/team-member-02.png",
    alt: "Illustrative portrait for marketing strategy",
  },
  {
    id: "03",
    name: "Team Member 03",
    role: "Web & Technology",
    department: "Development",
    image: "/images/about/team-member-03.png",
    alt: "Illustrative portrait for web development",
  },
  {
    id: "04",
    name: "Team Member 04",
    role: "Creative & Branding",
    department: "Creativity",
    image: "/images/about/team-member-04.png",
    alt: "Illustrative portrait for creative branding",
  },
];

const ease = [0.22, 1, 0.36, 1];

const totalMembers = String(
  teamMembers.length
).padStart(2, "0");

/* =========================================
   MAIN TEAM PORTRAIT
========================================= */

function TeamSpotlight({
  member,
  onPrevious,
  onNext,
  reduceMotion,
}) {
  return (
    <div
      id="team-spotlight"
      className="
        group relative isolate
        h-[380px]
        sm:h-[460px]
        lg:h-[500px]
        xl:h-[540px]
        w-full overflow-hidden
        rounded-[20px] sm:rounded-[26px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
      "
    >

      {/* Animated Main Portrait */}

      <AnimatePresence initial={false} mode="sync">
        <motion.img
          key={member.id}
          src={member.image}
          alt={member.alt}
          width={800}
          height={1000}
          loading="lazy"
          decoding="async"
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 1.04,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease,
          }}
          className="
            absolute inset-0
            h-full w-full
            object-cover
            object-[center_30%]
          "
        />
      </AnimatePresence>

      {/* Image Gradient */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-10
          bg-linear-to-t
          from-[#111117]/95
          via-[#111117]/10
          to-transparent
        "
      />

      {/* Top Glass Label */}

      <div
        className="
          absolute left-4 top-4 z-20
          sm:left-6 sm:top-6
          inline-flex items-center gap-2
          rounded-full
          border border-white/30
          bg-black/25
          px-3.5 py-2
          sm:px-4 sm:py-2.5
          backdrop-blur-xl
        "
      >
        <Asterisk
          aria-hidden="true"
          size={17}
          strokeWidth={1.5}
          className="text-[#d8b96c]"
        />

        <span
          className="
            text-[9px] sm:text-[11px]
            uppercase font-medium
            tracking-[0.16em]
            text-white
          "
        >
          The Zen Collective
        </span>
      </div>

      {/* Portrait Navigation */}

      <div
        className="
          absolute right-4 top-4 z-20
          sm:right-6 sm:top-6
          flex items-center gap-2
        "
      >
        <button
          type="button"
          onClick={onPrevious}
          aria-label="Previous team member"
          className="
            flex h-9 w-9
            sm:h-10 sm:w-10
            cursor-pointer items-center
            justify-center rounded-full
            border border-white/30
            bg-black/25 text-white
            backdrop-blur-xl
            transition-colors duration-300
            hover:bg-[#a98743]
            focus-visible:outline-2
            focus-visible:outline-[#d8b96c]
          "
        >
          <ArrowLeft size={17} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next team member"
          className="
            flex h-9 w-9
            sm:h-10 sm:w-10
            cursor-pointer items-center
            justify-center rounded-full
            border border-white/30
            bg-black/25 text-white
            backdrop-blur-xl
            transition-colors duration-300
            hover:bg-[#a98743]
            focus-visible:outline-2
            focus-visible:outline-[#d8b96c]
          "
        >
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Member Information */}

      <div
        className="
          absolute bottom-0 left-0 right-0
          z-20 p-5 sm:p-7 lg:p-9
        "
        aria-live="polite"
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={member.id}
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : -10,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease,
            }}
          >

            {/* Department */}

            <div className="flex items-center gap-3">
              <span
                className="
                  text-[10px] sm:text-xs
                  font-medium uppercase
                  tracking-[0.2em]
                  text-[#d8b96c]
                "
              >
                {member.department}
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-10
                  bg-[#d8b96c]/70
                "
              />
            </div>

            {/* Member Name */}

            <h3
              className="
                mt-3
                text-[24px] sm:text-[30px]
                lg:text-[36px]
                font-semibold
                leading-[1.2]
                tracking-[-0.025em]
                text-white
              "
            >
              {member.name}
            </h3>

            {/* Role and Counter */}

            <div
              className="
                mt-2 flex items-end
                justify-between gap-3
              "
            >
              <p
                className="
                  text-[13px] sm:text-[15px]
                  lg:text-[16px]
                  text-white/75
                "
              >
                {member.role}
              </p>

              <span
                className="
                  shrink-0
                  text-xs sm:text-sm
                  font-medium
                  tracking-wider
                  text-[#d8b96c]
                "
              >
                {member.id} / {totalMembers}
              </span>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}

/* =========================================
   INDIVIDUAL MEMBER SELECTOR
========================================= */

function TeamMemberItem({
  member,
  index,
  isActive,
  onSelect,
  reduceMotion,
}) {
  return (
    <motion.li
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : 20,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.08,
        ease,
      }}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isActive}
        aria-controls="team-spotlight"
        className={`
          group flex w-full
          cursor-pointer
          items-center gap-3
          sm:gap-4 lg:gap-5
          rounded-[14px] sm:rounded-[18px]
          border
          p-3 sm:p-4
          text-left
          transition-all duration-300
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-[var(--zen-gold)]
          ${
            isActive
              ? `
                border-[var(--zen-gold)]
                bg-[var(--zen-gold-soft)]
                shadow-sm
              `
              : `
                border-[var(--border-color)]
                bg-[var(--surface)]
                hover:border-[var(--zen-gold)]/60
              `
          }
        `}
      >

        {/* Member Number */}

        <span
          className="
            w-6 shrink-0
            text-[13px] sm:text-[15px]
            font-medium
            text-[var(--zen-gold)]
          "
        >
          {member.id}
        </span>

        {/* Vertical Divider */}

        <span
          aria-hidden="true"
          className="
            hidden sm:block
            h-10 w-px shrink-0
            bg-[var(--border-color)]
          "
        />

        {/* Thumbnail */}

        <div
          className="
            h-[58px] w-[58px]
            sm:h-[68px] sm:w-[68px]
            lg:h-[76px] lg:w-[76px]
            shrink-0 overflow-hidden
            rounded-[10px] sm:rounded-xl
            bg-[var(--background)]
          "
        >
          <img
            src={member.image}
            alt=""
            width={800}
            height={1000}
            loading="lazy"
            decoding="async"
            className="
              h-full w-full
              object-cover
              object-[center_25%]
              transition-transform duration-500
              motion-safe:group-hover:scale-110
            "
          />
        </div>

        {/* Member Information */}

        <div className="min-w-0 flex-1">
          <span
            className="
              block
              text-[14px] sm:text-[17px]
              lg:text-[19px]
              font-semibold leading-snug
              text-[var(--foreground)]
            "
          >
            {member.name}
          </span>

          <span
            className="
              mt-1 block
              text-[11px] sm:text-[13px]
              lg:text-[14px]
              leading-relaxed
              text-[var(--muted)]
            "
          >
            {member.role}
          </span>
        </div>

        {/* Animated Arrow */}

        <motion.span
          animate={{
            rotate: isActive ? 45 : 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.3,
          }}
          className="
            shrink-0
            text-[var(--zen-gold)]
          "
        >
          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="
              h-5 w-5
              sm:h-6 sm:w-6
            "
          />
        </motion.span>

      </button>
    </motion.li>
  );
}

/* =========================================
   TEAM BRAND MESSAGE
========================================= */

function TeamMessage({ reduceMotion }) {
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
        duration: reduceMotion ? 0 : 0.6,
        ease,
      }}
      className="
        group relative isolate
        mt-5 sm:mt-6
        flex items-center gap-4
        overflow-hidden
        rounded-[16px] sm:rounded-[20px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-4 sm:p-5 lg:p-6
      "
    >

      {/* Decorative Circles */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-16 -top-20
          h-48 w-48 rounded-full
          border border-[var(--zen-gold)]/15
        "
      >
        {[1, 2, 3].map((ring) => (
          <span
            key={ring}
            style={{
              inset: `${ring * 16}px`,
            }}
            className="
              absolute rounded-full
              border
              border-[var(--zen-gold)]/10
            "
          />
        ))}
      </div>

      {/* Brand Icon */}

      <div
        className="
          relative z-10
          flex h-12 w-12 shrink-0
          sm:h-14 sm:w-14
          items-center justify-center
          rounded-xl
          bg-[var(--zen-gold-soft)]
        "
      >
        <Asterisk
          aria-hidden="true"
          strokeWidth={1.3}
          className="
            h-8 w-8 sm:h-9 sm:w-9
            text-[var(--zen-gold)]
            transition-transform duration-700
            motion-safe:group-hover:rotate-90
          "
        />
      </div>

      {/* Message */}

      <div className="relative z-10 min-w-0">
        <span
          className="
            text-[9px] sm:text-[11px]
            uppercase font-medium
            tracking-[0.15em]
            text-[var(--zen-gold)]
          "
        >
          One Team. One Purpose.
        </span>

        <p
          className="
            mt-1.5
            text-[13px] sm:text-[15px]
            leading-[1.6]
            font-medium
            text-[var(--foreground)]
          "
        >
          Great ideas grow when great minds
          work together.
        </p>
      </div>

    </motion.div>
  );
}

/* =========================================
   MAIN TEAM SECTION
========================================= */

export default function AboutTeam() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const activeMember = teamMembers[activeIndex];

  function nextMember() {
    setActiveIndex(
      (current) => (current + 1) % teamMembers.length
    );
  }

  function previousMember() {
    setActiveIndex(
      (current) =>
        (current - 1 + teamMembers.length) %
        teamMembers.length
    );
  }

  return (
    <section
      id="our-team"
      aria-labelledby="our-team-heading"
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

        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <motion.header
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
            ease,
          }}
          className="
            mb-7 sm:mb-9 lg:mb-10
            grid grid-cols-1
            items-end gap-4
            md:grid-cols-2 md:gap-10
          "
        >

          {/* Left Heading */}

          <div>

            <div
              className="
                mb-4 flex items-center gap-2.5
              "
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
                Behind the Brand
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            <h2
              id="our-team-heading"
              className="
                text-[22px] sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
              "
            >
              Meet the Minds.

              <span
                className="
                  block text-[var(--zen-gold)]
                "
              >
                Behind the Magic.
              </span>
            </h2>

          </div>

          {/* Right Introduction */}

          <div
            className="
              md:border-l
              md:border-[var(--border-color)]
              md:pl-7 lg:pl-10
            "
          >
            <p
              className="
                max-w-[450px]
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              Different perspectives and shared ambitions
              bring our creative work together. Meet the
              people behind our marketing strategies and
              digital experiences.
            </p>
          </div>

        </motion.header>

        {/* =====================================
            INTERACTIVE TEAM LAYOUT
        ===================================== */}

        <div
          className="
            grid grid-cols-1
            items-center gap-6
            sm:gap-8
            lg:grid-cols-[1fr_1fr]
            lg:gap-10 xl:gap-14
          "
        >

          {/* Left Spotlight */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -25,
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
              duration: reduceMotion ? 0 : 0.8,
              ease,
            }}
            className="min-w-0"
          >
            <TeamSpotlight
              member={activeMember}
              onPrevious={previousMember}
              onNext={nextMember}
              reduceMotion={reduceMotion}
            />
          </motion.div>

          {/* Right Member Selector */}

          <div className="min-w-0 w-full">

            {/* List Heading */}

            <div
              className="
                mb-4
                flex items-center
                justify-between
                border-b
                border-[var(--border-color)]
                pb-3
              "
            >
              <span
                className="
                  text-[10px] sm:text-xs
                  font-semibold uppercase
                  tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                Our People
              </span>

              <span
                className="
                  text-[10px] sm:text-xs
                  font-medium
                  tracking-[0.15em]
                  text-[var(--zen-gold)]
                "
              >
                01 — {totalMembers}
              </span>
            </div>

            {/* Team Members List */}

            <ul
              className="
                flex flex-col
                gap-2.5 sm:gap-3
              "
            >
              {teamMembers.map((member, index) => (
                <TeamMemberItem
                  key={member.id}
                  member={member}
                  index={index}
                  isActive={activeIndex === index}
                  onSelect={() => setActiveIndex(index)}
                  reduceMotion={reduceMotion}
                />
              ))}
            </ul>

            {/* Bottom Brand Message */}

            <TeamMessage
              reduceMotion={reduceMotion}
            />

          </div>

        </div>

      </div>
    </section>
  );
}
