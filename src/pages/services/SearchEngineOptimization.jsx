import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion, } from "motion/react";
import ServiceProcess from "./common/ServiceProcess";
import ServiceCTA from "./common/ServiceCTA";

import {
  ArrowUpRight,
  ArrowDown,
  ChevronRight,
  Search,
  TrendingUp,
  Asterisk,
  Settings,
  FileSearch,
  FileText,
  Link2,
  ChartNoAxesCombined,
  Target,
  ShieldCheck,
  MessagesSquare,
  ChartColumnIncreasing,
  Plus,
  Minus,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   SEARCH ENGINE OPTIMIZATION PAGE
======================================== */

export default function SearchEngineOptimization() {
    const reduceMotion = useReducedMotion();
    const [activeFAQ, setActiveFAQ] = useState(0);

    const reveal = (delay = 0) => ({
        initial: {
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 15,
        },
        animate: {
        opacity: 1,
        y: 0,
        },
        transition: {
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : delay,
        ease,
        },
    });

    return (
        <main
        id="search-engine-optimization"
        className="
            relative w-full overflow-hidden
            bg-[var(--background)]
            text-[var(--foreground)]
        "
        >

        {/* ========================================
            SECTION 01 — SERVICE HERO
        ======================================== */}

        <section
            id="service-hero"
            aria-labelledby="service-hero-heading"
            className="
            zen-section relative w-full
            py-6! sm:py-7! lg:py-8!
            "
        >
            <div
            className="
                mx-auto w-full max-w-[1350px]
                px-5 sm:px-8 lg:px-10
            "
            >

            {/* Breadcrumb Navigation */}

            <motion.nav
                {...reveal()}
                aria-label="Breadcrumb"
                className="mb-4"
            >
                <ol
                className="
                    flex flex-wrap items-center
                    gap-1.5 sm:gap-2

                    text-[10px] sm:text-[11px]
                    text-[var(--muted)]
                "
                >
                <li>
                    <Link
                    to="/"
                    className="
                        transition-colors
                        hover:text-[var(--zen-gold)]
                    "
                    >
                    Home
                    </Link>
                </li>

                <li aria-hidden="true">
                    <ChevronRight size={12} />
                </li>

                <li>
                    <Link
                    to="/services"
                    className="
                        transition-colors
                        hover:text-[var(--zen-gold)]
                    "
                    >
                    Services
                    </Link>
                </li>

                <li aria-hidden="true">
                    <ChevronRight size={12} />
                </li>

                <li
                    aria-current="page"
                    className="text-[var(--zen-gold)]"
                >
                    Search Engine Optimization
                </li>
                </ol>
            </motion.nav>

            {/* ========================================
                MAIN HERO PANEL
            ======================================== */}

            <motion.div
                {...reveal(0.05)}
                className="
                relative isolate overflow-hidden

                grid grid-cols-1
                items-center

                md:grid-cols-[1.05fr_1fr]

                gap-5 sm:gap-7 lg:gap-10

                rounded-[18px]
                sm:rounded-[22px]

                border border-[var(--border-color)]
                bg-[var(--surface)]

                p-5 sm:p-7 lg:p-10

                transition-colors duration-300
                "
            >

                {/* Adaptive Golden Background */}

                <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute inset-0 -z-10

                    bg-[radial-gradient(ellipse_at_right,var(--zen-gold-soft),transparent_70%)]
                "
                />

                {/* ========================================
                    LEFT SIDE — HERO CONTENT
                ======================================== */}

                <div className="relative min-w-0">

                {/* Service Eyebrow */}

                <motion.div
                    {...reveal(0.1)}
                    className="
                    flex items-center gap-2.5
                    text-[var(--zen-gold)]
                    "
                >
                    <span
                    aria-hidden="true"
                    className="
                        h-px w-6 sm:w-8
                        shrink-0
                        bg-[var(--zen-gold)]
                    "
                    />

                    <span
                    className="
                        text-[10px] sm:text-[11px]

                        font-medium uppercase
                        tracking-[0.14em]
                    "
                    >
                    Search Engine Optimization
                    </span>
                </motion.div>

                {/* Main Heading */}

                <motion.h1
                    id="service-hero-heading"
                    {...reveal(0.15)}
                    className="
                    mt-4

                    text-[28px]
                    sm:text-[34px]
                    lg:text-[40px]

                    font-semibold
                    leading-[1.15]
                    tracking-[-0.035em]

                    text-[var(--foreground)]
                    "
                >
                    <span className="sr-only">
                    Search Engine Optimization Services:
                    </span>

                    Be Found.

                    <span className="block">
                    Be Seen.
                    </span>

                    <span
                    className="
                        block text-[var(--zen-gold)]
                    "
                    >
                    Be Chosen.
                    </span>
                </motion.h1>

                {/* Hero Description */}

                <motion.p
                    {...reveal(0.2)}
                    className="
                    mt-4 max-w-[470px]

                    text-[13px] lg:text-[14px]
                    leading-[1.75]

                    text-[var(--muted)]
                    "
                >
                    Connect with customers who are already
                    searching for your business. Our SEO
                    services build organic visibility and
                    support meaningful growth.
                </motion.p>

                {/* ========================================
                    HERO BUTTONS
                ======================================== */}

                <motion.div
                    {...reveal(0.25)}
                    className="
                    mt-5 sm:mt-6

                    flex flex-wrap
                    items-center gap-2.5
                    "
                >

                    {/* Primary Button */}

                    <Link
                    to="/contact"
                    className="
                        group inline-flex
                        min-h-10

                        items-center justify-center
                        gap-2

                        rounded-full
                        border border-[var(--zen-gold)]
                        bg-[var(--zen-gold)]

                        px-4 sm:px-5 py-2.5

                        text-[11px] sm:text-[12px]
                        font-semibold
                        text-[#19191f]

                        transition-colors duration-300

                        hover:bg-[#b9974f]
                        dark:hover:bg-[#e6ca85]

                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[var(--zen-gold)]
                    "
                    >
                    Discuss Your Project

                    <ArrowUpRight
                        size={16}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="
                        shrink-0
                        transition-transform duration-300

                        motion-safe:group-hover:translate-x-0.5
                        motion-safe:group-hover:-translate-y-0.5
                        "
                    />
                    </Link>

                    {/* Secondary Button */}

                    <a
                    href="#service-overview"
                    className="
                        group inline-flex
                        min-h-10

                        items-center justify-center
                        gap-2

                        rounded-full
                        border border-[var(--zen-gold)]/60

                        px-4 sm:px-5 py-2.5

                        text-[11px] sm:text-[12px]
                        font-medium
                        text-[var(--zen-gold)]

                        transition-colors duration-300

                        hover:border-[var(--zen-gold)]
                        hover:bg-[var(--zen-gold-soft)]

                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[var(--zen-gold)]
                    "
                    >
                    Discover Our Approach

                    <ArrowDown
                        size={15}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="
                        shrink-0
                        transition-transform duration-300

                        motion-safe:group-hover:translate-y-0.5
                        "
                    />
                    </a>

                </motion.div>
                </div>

                {/* ========================================
                    RIGHT SIDE — SEO ARTWORK
                ======================================== */}

                <motion.div
                {...reveal(0.15)}
                className="
                    relative isolate

                    flex items-center justify-center

                    min-w-0 overflow-hidden

                    text-[var(--zen-gold)]

                    [--seo-art-background:#f4f1e9]
                    dark:[--seo-art-background:#25232a]
                "
                >

                {/* Animated Zen Watermark */}

                <motion.div
                    aria-hidden="true"

                    animate={{
                    rotate: reduceMotion ? 0 : 360,
                    }}

                    transition={{
                    duration: reduceMotion ? 0 : 100,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "linear",
                    }}

                    className="
                    pointer-events-none
                    absolute -z-10

                    -right-[45px] -top-[45px]

                    opacity-[0.04]
                    "
                >
                    <Asterisk
                    strokeWidth={0.8}
                    className="
                        h-[230px] w-[230px]
                        sm:h-[280px] sm:w-[280px]
                        lg:h-[350px] lg:w-[350px]
                    "
                    />
                </motion.div>

                {/* Animated Growth Dashboard */}

                <svg
                    viewBox="0 0 330 260"
                    fill="none"
                    role="img"
                    aria-label="Illustrative organic search growth dashboard"
                    className="
                    h-auto w-full

                    max-w-[340px]
                    sm:max-w-[430px]
                    lg:max-w-[500px]
                    "
                >

                    {/* Background Decorative Orbits */}

                    <g
                    stroke="currentColor"
                    opacity=".17"
                    >
                    <circle
                        cx="165"
                        cy="130"
                        r="119"
                    />

                    <circle
                        cx="165"
                        cy="130"
                        r="95"
                    />

                    <ellipse
                        cx="165"
                        cy="130"
                        rx="158"
                        ry="65"
                        transform="rotate(-30 165 130)"
                    />
                    </g>

                    {/* Dashboard Main Window */}

                    <rect
                    x="22"
                    y="43"
                    width="270"
                    height="176"
                    rx="12"
                    fill="var(--surface)"
                    stroke="var(--border-color)"
                    />

                    {/* Dashboard Top Bar */}

                    <path
                    d="M22 70H292"
                    stroke="var(--border-color)"
                    />

                    {/* Browser Dots */}

                    {[35, 46, 57].map((x, index) => (
                    <circle
                        key={x}
                        cx={x}
                        cy="57"
                        r="3"
                        fill="currentColor"
                        opacity={[1, 0.5, 0.3][index]}
                    />
                    ))}

                    {/* Dashboard Label */}

                    <text
                    x="38"
                    y="92"
                    fill="var(--muted)"
                    fontSize="8"
                    letterSpacing="1.1"
                    >
                    ORGANIC SEARCH PERFORMANCE
                    </text>

                    {/* Chart Grid Lines */}

                    {[110, 135, 160, 185].map((y) => (
                    <path
                        key={y}
                        d={`M40 ${y}H273`}
                        stroke="currentColor"
                        opacity=".12"
                    />
                    ))}

                    {/* Animated Chart Bars */}

                    {[
                    { x: 48, height: 35, opacity: 0.2 },
                    { x: 85, height: 50, opacity: 0.32 },
                    { x: 122, height: 59, opacity: 0.44 },
                    { x: 159, height: 80, opacity: 0.56 },
                    { x: 196, height: 96, opacity: 0.68 },
                    { x: 233, height: 113, opacity: 0.85 },
                    ].map((bar, index) => (
                    <motion.rect
                        key={bar.x}

                        x={bar.x}
                        width="22"
                        rx="3"

                        fill="currentColor"
                        opacity={bar.opacity}

                        initial={{
                        height: reduceMotion
                            ? bar.height
                            : 0,

                        y: reduceMotion
                            ? 201 - bar.height
                            : 201,
                        }}

                        animate={{
                        height: bar.height,
                        y: 201 - bar.height,
                        }}

                        transition={{
                        duration: reduceMotion ? 0 : 0.8,

                        delay: reduceMotion
                            ? 0
                            : 0.2 + index * 0.1,

                        ease,
                        }}
                    />
                    ))}

                    {/* Animated Growth Trend Line */}

                    <motion.path
                    d="M49 151L92 135L133 140L170 106L208 91L255 75"

                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"

                    initial={{
                        pathLength: reduceMotion ? 1 : 0,
                        opacity: reduceMotion ? 1 : 0,
                    }}

                    animate={{
                        pathLength: 1,
                        opacity: 1,
                    }}

                    transition={{
                        duration: reduceMotion ? 0 : 1.6,
                        delay: reduceMotion ? 0 : 0.4,
                        ease,
                    }}
                    />

                    {/* Trend End Point */}

                    <motion.circle
                    cx="255"
                    cy="75"
                    r="4"

                    fill="currentColor"

                    initial={{
                        opacity: reduceMotion ? 1 : 0,
                    }}

                    animate={{
                        opacity: 1,
                    }}

                    transition={{
                        duration: reduceMotion ? 0 : 0.4,
                        delay: reduceMotion ? 0 : 1.8,
                    }}
                    />

                    {/* Floating Search Icon */}

                    <motion.g
                    animate={
                        reduceMotion
                        ? { y: 0 }
                        : { y: [0, -6, 0] }
                    }

                    transition={{
                        duration: 4,
                        repeat: reduceMotion ? 0 : Infinity,
                        ease: "easeInOut",
                    }}
                    >
                    <circle
                        cx="280"
                        cy="195"
                        r="34"

                        fill="var(--seo-art-background)"
                        stroke="currentColor"
                    />

                    <circle
                        cx="280"
                        cy="195"
                        r="28"

                        stroke="currentColor"
                        opacity=".2"
                    />

                    <circle
                        cx="274"
                        cy="189"
                        r="13"

                        stroke="currentColor"
                        strokeWidth="2.4"
                    />

                    <path
                        d="M284 199L296 211"

                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    </motion.g>
                </svg>
                </motion.div>
            </motion.div>

            {/* ========================================
                HERO BOTTOM HIGHLIGHTS
            ======================================== */}

            <motion.div
                {...reveal(0.35)}
                className="
                flex flex-wrap items-center
                justify-center sm:justify-around

                gap-x-5 gap-y-3

                px-1 pt-4 sm:pt-5
                "
            >
                {[
                {
                    icon: Search,
                    label: "Organic Visibility",
                },
                {
                    icon: TrendingUp,
                    label: "Search Performance",
                },
                {
                    icon: Asterisk,
                    label: "Sustainable Growth",
                },
                ].map(({ icon: Icon, label }) => (
                <div
                    key={label}
                    className="
                    flex items-center gap-2

                    text-[10px] sm:text-[11px]
                    lg:text-[12px]

                    font-medium
                    text-[var(--muted)]
                    "
                >
                    <Icon
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-[var(--zen-gold)]"
                    />

                    <span>{label}</span>
                </div>
                ))}
            </motion.div>

            </div>
        </section>

        {/* ========================================
            SECTION 02 — SERVICE OVERVIEW
        ======================================== */}

        <section
        id="service-overview"
        aria-labelledby="service-overview-heading"
        className="
            zen-section relative w-full
            overflow-hidden scroll-mt-28

            bg-[var(--background)]
            text-[var(--foreground)]

            py-6! sm:py-7! lg:py-8!
        "
        >
        <div
            className="
            mx-auto w-full max-w-[1350px]
            px-5 sm:px-8 lg:px-10
            "
        >

            <motion.div
            initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 15,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
                amount: 0.1,
            }}

            transition={{
                duration: reduceMotion ? 0 : 0.6,
                ease,
            }}

            className="relative"
            >

            {/* ========================================
                TOP EDITORIAL SIGNATURE
            ======================================== */}

            <div
                className="
                flex flex-wrap items-center
                justify-between gap-3

                border-b
                border-[var(--border-color)]

                pb-3 sm:pb-4
                "
            >
                <div
                className="
                    flex items-center gap-2
                    text-[var(--zen-gold)]
                "
                >
                <Asterisk
                    size={17}
                    strokeWidth={1.5}
                    aria-hidden="true"
                />

                <span
                    className="
                    text-[10px] sm:text-[11px]

                    font-medium uppercase
                    tracking-[0.14em]
                    "
                >
                    Service Overview
                </span>
                </div>

                <span
                className="
                    text-[9px] sm:text-[10px]

                    font-medium uppercase
                    tracking-[0.12em]

                    text-[var(--muted)]
                "
                >
                01 / Digital Visibility
                </span>
            </div>

            {/* ========================================
                MAIN EDITORIAL CONTENT
            ======================================== */}

            <div
                className="
                grid grid-cols-1
                items-center

                md:grid-cols-[0.95fr_1.05fr]

                gap-5 sm:gap-7 lg:gap-12

                py-5 sm:py-6 lg:py-8
                "
            >

                {/* ========================================
                    LEFT SIDE — HEADING & TYPOGRAPHY
                ======================================== */}

                <motion.div
                initial={{
                    opacity: reduceMotion ? 1 : 0,
                    x: reduceMotion ? 0 : -15,
                }}

                whileInView={{
                    opacity: 1,
                    x: 0,
                }}

                viewport={{
                    once: true,
                    amount: 0.2,
                }}

                transition={{
                    duration: reduceMotion ? 0 : 0.6,
                    ease,
                }}

                className="min-w-0"
                >

                {/* Overview Heading */}

                <h2
                    id="service-overview-heading"
                    className="
                    text-[20px]
                    sm:text-[22px]
                    lg:text-[26px]

                    font-semibold
                    leading-[1.3]
                    tracking-[-0.025em]

                    text-[var(--foreground)]
                    "
                >
                    Good Websites Need

                    <span
                    className="
                        block
                        text-[var(--zen-gold)]
                    "
                    >
                    More Than Good Looks.
                    </span>
                </h2>

                {/* ========================================
                    OUTLINED SEO TYPOGRAPHY
                ======================================== */}

                <div
                    aria-hidden="true"
                    className="
                    relative overflow-hidden

                    mt-4 sm:mt-5

                    text-[var(--zen-gold)]
                    "
                >
                    <svg
                    viewBox="0 0 300 100"
                    fill="none"

                    className="
                        h-auto w-full

                        max-w-[240px]
                        sm:max-w-[280px]
                        lg:max-w-[340px]
                    "
                    >

                    {/* Decorative Dashed Line */}

                    <motion.path
                        d="M0 50H300"

                        stroke="currentColor"
                        strokeWidth="0.8"
                        strokeDasharray="3 5"

                        initial={{
                        opacity: reduceMotion ? 0.3 : 0,
                        }}

                        whileInView={{
                        opacity: 0.3,
                        }}

                        viewport={{
                        once: true,
                        }}

                        transition={{
                        duration: reduceMotion ? 0 : 0.7,
                        }}
                    />

                    {/* Animated SEO Typography */}

                    <motion.text
                        x="5"
                        y="85"

                        fontSize="100"
                        fontWeight="600"
                        letterSpacing="-5"

                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.9"
                        strokeLinejoin="round"

                        strokeDasharray="700"

                        initial={{
                        opacity: reduceMotion ? 1 : 0,
                        strokeDashoffset:
                            reduceMotion ? 0 : 700,
                        }}

                        whileInView={{
                        opacity: 1,
                        strokeDashoffset: 0,
                        }}

                        viewport={{
                        once: true,
                        }}

                        transition={{
                        duration: reduceMotion ? 0 : 1.5,
                        ease,
                        }}
                    >
                        SEO.
                    </motion.text>

                    {/* Animated Growth Arrow */}

                    <motion.g
                        initial={{
                        opacity: reduceMotion ? 1 : 0,
                        x: reduceMotion ? 0 : -8,
                        y: reduceMotion ? 0 : 8,
                        }}

                        whileInView={{
                        opacity: 1,
                        x: 0,
                        y: 0,
                        }}

                        viewport={{
                        once: true,
                        }}

                        transition={{
                        duration: reduceMotion ? 0 : 0.7,
                        delay: reduceMotion ? 0 : 0.4,
                        ease,
                        }}
                    >
                        <path
                        d="M245 76L286 35M265 35H286V56"

                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        />
                    </motion.g>

                    </svg>
                </div>
                </motion.div>

                {/* ========================================
                    RIGHT SIDE — OVERVIEW CONTENT
                ======================================== */}

                <motion.div
                initial={{
                    opacity: reduceMotion ? 1 : 0,
                    x: reduceMotion ? 0 : 15,
                }}

                whileInView={{
                    opacity: 1,
                    x: 0,
                }}

                viewport={{
                    once: true,
                    amount: 0.2,
                }}

                transition={{
                    duration: reduceMotion ? 0 : 0.6,
                    delay: reduceMotion ? 0 : 0.1,
                    ease,
                }}

                className="
                    min-w-0
                    space-y-3 sm:space-y-4
                "
                >

                <p
                    className="
                    text-[13px]
                    lg:text-[14px]

                    leading-[1.8]
                    text-[var(--muted)]
                    "
                >
                    A website needs more than attractive visuals
                    to reach potential customers. Search engine
                    optimization makes your digital presence
                    easier to discover.
                </p>

                <p
                    className="
                    text-[13px]
                    lg:text-[14px]

                    leading-[1.8]
                    text-[var(--muted)]
                    "
                >
                    We combine relevant content with technical
                    improvements and ongoing performance
                    analysis. Our focus remains on building
                    visibility that serves your business goals.
                </p>

                </motion.div>

            </div>

            {/* ========================================
                THREE EDITORIAL BENEFIT CARDS
            ======================================== */}

            <div
                className="
                grid grid-cols-1
                sm:grid-cols-3

                gap-3 sm:gap-4 lg:gap-5

                border-t
                border-[var(--border-color)]

                pt-5 sm:pt-6
                "
            >

                {[
                {
                    number: "01",
                    title: "Discoverability",
                    description:
                    "Help people find your business through relevant organic searches.",
                },

                {
                    number: "02",
                    title: "Relevance",
                    description:
                    "Connect your website content with real customer needs and interests.",
                },

                {
                    number: "03",
                    title: "Performance",
                    description:
                    "Build a stronger website foundation that supports organic search visibility.",
                },
                ].map((item, index) => (

                <motion.article
                    key={item.number}

                    initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 12,
                    }}

                    whileInView={{
                    opacity: 1,
                    y: 0,
                    }}

                    viewport={{
                    once: true,
                    amount: 0.15,
                    }}

                    transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.1,
                    ease,
                    }}

                    className="
                    group relative isolate
                    overflow-hidden

                    rounded-[14px]
                    sm:rounded-[16px]

                    border border-[var(--border-color)]
                    bg-[var(--surface)]

                    p-4 sm:p-5

                    transition-colors duration-300

                    hover:border-[var(--zen-gold)]/50
                    "
                >

                    {/* Hover Background Glow */}

                    <div
                    aria-hidden="true"
                    className="
                        pointer-events-none

                        absolute inset-0 -z-10

                        bg-[radial-gradient(ellipse_at_top_right,var(--zen-gold-soft),transparent_80%)]

                        opacity-0

                        transition-opacity duration-500
                        group-hover:opacity-100
                    "
                    />

                    {/* Card Number & Decorative Arrow */}

                    <div
                    className="
                        flex items-center
                        justify-between gap-3
                    "
                    >
                    <span
                        className="
                        text-[11px] sm:text-[12px]

                        font-medium
                        tracking-[0.12em]

                        text-[var(--zen-gold)]
                        "
                    >
                        {item.number}
                    </span>

                    <ArrowUpRight
                        size={17}
                        strokeWidth={1.5}
                        aria-hidden="true"

                        className="
                        text-[var(--zen-gold)]

                        transition-transform
                        duration-300

                        motion-safe:group-hover:translate-x-0.5
                        motion-safe:group-hover:-translate-y-0.5
                        "
                    />
                    </div>

                    {/* Card Heading */}

                    <h3
                    className="
                        mt-4

                        text-[15px]
                        sm:text-[16px]
                        lg:text-[17px]

                        font-semibold
                        leading-[1.3]

                        text-[var(--foreground)]
                    "
                    >
                    {item.title}
                    </h3>

                    {/* Card Description */}

                    <p
                    className="
                        mt-2

                        text-[12px]
                        sm:text-[13px]

                        leading-[1.7]

                        text-[var(--muted)]
                    "
                    >
                    {item.description}
                    </p>

                </motion.article>

                ))}
            </div>

            {/* ========================================
                BOTTOM EDITORIAL SIGNATURE
            ======================================== */}

            <div
                className="
                flex flex-wrap
                items-center justify-between

                gap-2
                pt-4 sm:pt-5
                "
            >
                <span
                className="
                    text-[9px] sm:text-[10px]

                    font-medium uppercase
                    tracking-[0.12em]

                    text-[var(--muted)]
                "
                >
                Built for Search.
                </span>

                <span
                className="
                    text-[9px] sm:text-[10px]

                    font-medium uppercase
                    tracking-[0.12em]

                    text-[var(--zen-gold)]
                "
                >
                Focused on Business.
                </span>
            </div>

            </motion.div>
        </div>
        </section>
        
        {/* ========================================
            SECTION 03 — WHAT WE OFFER
        ======================================== */}

        <section
        id="service-features"
        aria-labelledby="service-features-heading"
        className="
            zen-section relative w-full
            overflow-hidden scroll-mt-28
            bg-[var(--background)]
            text-[var(--foreground)]
            py-6! sm:py-7! lg:py-8!
        "
        >
        <div
            className="
            mx-auto w-full max-w-[1350px]
            px-5 sm:px-8 lg:px-10
            "
        >

            {/* ========================================
                SECTION HEADING
            ======================================== */}

            <motion.div
            initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 15,
            }}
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
                mx-auto max-w-[600px]
                text-center
                mb-6 sm:mb-7 lg:mb-8
            "
            >

            {/* Section Eyebrow */}

            <div
                className="
                flex items-center justify-center
                gap-2.5
                text-[var(--zen-gold)]
                "
            >
                <span
                aria-hidden="true"
                className="
                    h-px w-5 sm:w-8
                    bg-[var(--zen-gold)]
                "
                />

                <span
                className="
                    text-[10px] sm:text-[11px]
                    font-medium uppercase
                    tracking-[0.14em]
                "
                >
                What We Offer
                </span>

                <span
                aria-hidden="true"
                className="
                    h-px w-5 sm:w-8
                    bg-[var(--zen-gold)]
                "
                />
            </div>

            {/* Section Title */}

            <h2
                id="service-features-heading"
                className="
                mt-3
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]

                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
                text-[var(--foreground)]
                "
            >
                Every Detail Matters.

                <span
                className="
                    block
                    text-[var(--zen-gold)]
                "
                >
                Every Search Counts.
                </span>
            </h2>

            {/* Section Description */}

            <p
                className="
                mx-auto mt-3
                max-w-[530px]

                text-[13px] lg:text-[14px]
                leading-[1.75]
                text-[var(--muted)]
                "
            >
                Our SEO services bring together research,
                technical improvements and content
                strategies to build a stronger organic
                presence.
            </p>

            </motion.div>

            {/* ========================================
                SEO SERVICE DELIVERABLES GRID
            ======================================== */}

            <div
            className="
                grid grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3

                gap-3 sm:gap-4 lg:gap-5
            "
            >

            {[
                {
                icon: Settings,
                title: "Technical SEO",
                description:
                    "Improve website structure, crawling accessibility and technical search performance.",
                features: [
                    "Site Audits",
                    "Indexing",
                    "Core Web Vitals",
                ],
                },

                {
                icon: FileSearch,
                title: "On Page SEO",
                description:
                    "Improve page content and structure for relevant customer searches.",
                features: [
                    "Metadata",
                    "Headings",
                    "Internal Links",
                ],
                },

                {
                icon: Search,
                title: "Keyword Research",
                description:
                    "Identify relevant search terms based on customer intent and competition.",
                features: [
                    "Search Intent",
                    "Keyword Mapping",
                    "Research",
                ],
                },

                {
                icon: FileText,
                title: "Content Strategy",
                description:
                    "Develop useful website content that addresses customer questions and needs.",
                features: [
                    "Service Pages",
                    "Blogs",
                    "Content Planning",
                ],
                },

                {
                icon: Link2,
                title: "Off Page SEO",
                description:
                    "Build website credibility through relevant mentions and ethical link acquisition.",
                features: [
                    "Backlinks",
                    "Brand Mentions",
                    "Authority",
                ],
                },

                {
                icon: ChartNoAxesCombined,
                title: "SEO Reporting",
                description:
                    "Track organic performance and understand the progress of your SEO campaign.",
                features: [
                    "Rankings",
                    "Organic Traffic",
                    "Reporting",
                ],
                },
            ].map((item, index) => {

                const Icon = item.icon;

                return (
                <motion.article
                    key={item.title}

                    initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 15,
                    }}

                    whileInView={{
                    opacity: 1,
                    y: 0,
                    }}

                    viewport={{
                    once: true,
                    amount: 0.15,
                    }}

                    transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion
                        ? 0
                        : index * 0.08,
                    ease,
                    }}

                    className="
                    group relative isolate
                    flex min-w-0 flex-col
                    overflow-hidden

                    rounded-[14px]
                    sm:rounded-[16px]
                    lg:rounded-[18px]

                    border
                    border-[var(--border-color)]
                    bg-[var(--surface)]

                    p-4 sm:p-5 lg:p-6

                    transition-[transform,border-color]
                    duration-300

                    hover:border-[var(--zen-gold)]/60

                    motion-safe:hover:-translate-y-1
                    "
                >

                    {/* ========================================
                        CARD HOVER BACKGROUND
                    ======================================== */}

                    <div
                    aria-hidden="true"
                    className="
                        pointer-events-none
                        absolute inset-0 -z-10

                        bg-[radial-gradient(ellipse_at_top_right,var(--zen-gold-soft),transparent_80%)]

                        opacity-0

                        transition-opacity
                        duration-500

                        group-hover:opacity-100
                    "
                    />

                    {/* Decorative Background Icon */}

                    <Icon
                    aria-hidden="true"
                    strokeWidth={0.7}
                    className="
                        pointer-events-none

                        absolute -z-10
                        -right-5 -top-5

                        h-[100px] w-[100px]
                        lg:h-[125px] lg:w-[125px]

                        text-[var(--zen-gold)]

                        opacity-0

                        transition-opacity duration-500

                        group-hover:opacity-[0.045]
                    "
                    />

                    {/* ========================================
                        CARD ICON & NUMBER
                    ======================================== */}

                    <div
                    className="
                        flex items-center
                        justify-between gap-3
                    "
                    >

                    {/* Golden Icon */}

                    <div
                        className="
                        flex shrink-0
                        items-center justify-center

                        h-10 w-10
                        sm:h-11 sm:w-11

                        rounded-[10px]
                        sm:rounded-[12px]

                        bg-[var(--zen-gold-soft)]
                        text-[var(--zen-gold)]

                        transition-transform
                        duration-300

                        motion-safe:group-hover:scale-110
                        "
                    >
                        <Icon
                        size={21}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        />
                    </div>

                    {/* Card Number */}

                    <span
                        aria-hidden="true"
                        className="
                        text-[10px] sm:text-[11px]

                        font-medium
                        tracking-[0.12em]

                        text-[var(--zen-gold)]
                        "
                    >
                        {String(index + 1).padStart(2, "0")}
                        {" / 06"}
                    </span>

                    </div>

                    {/* ========================================
                        CARD CONTENT
                    ======================================== */}

                    <h3
                    className="
                        mt-4

                        text-[15px]
                        sm:text-[16px]
                        lg:text-[17px]

                        font-semibold
                        leading-[1.3]

                        text-[var(--foreground)]
                    "
                    >
                    {item.title}
                    </h3>

                    <p
                    className="
                        mt-2 mb-4

                        text-[12px]
                        sm:text-[13px]

                        leading-[1.75]
                        text-[var(--muted)]
                    "
                    >
                    {item.description}
                    </p>

                    {/* ========================================
                        SERVICE FEATURE TAGS
                    ======================================== */}

                    <div
                    className="
                        mt-auto

                        flex flex-wrap
                        items-center gap-1.5

                        border-t
                        border-[var(--border-color)]

                        pt-3
                    "
                    >
                    {item.features.map((feature) => (
                        <span
                        key={feature}
                        className="
                            inline-flex items-center

                            rounded-full

                            border
                            border-[var(--border-color)]

                            bg-[var(--background)]

                            px-2.5 py-1

                            text-[9px]
                            sm:text-[10px]

                            font-medium
                            text-[var(--muted)]

                            transition-colors
                            duration-300

                            group-hover:border-[var(--zen-gold)]/25
                        "
                        >
                        {feature}
                        </span>
                    ))}
                    </div>

                </motion.article>
                );
            })}

            </div>

            {/* ========================================
                BOTTOM BRAND SIGNATURE
            ======================================== */}

            <motion.div
            initial={{
                opacity: reduceMotion ? 1 : 0,
            }}
            whileInView={{
                opacity: 1,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: reduceMotion ? 0 : 0.5,
            }}
            className="
                flex flex-wrap items-center
                justify-between gap-2

                pt-4 sm:pt-5
            "
            >
            <div
                className="
                flex items-center gap-1.5
                text-[var(--zen-gold)]
                "
            >
                <Asterisk
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                />

                <span
                className="
                    text-[9px] sm:text-[10px]

                    font-medium uppercase
                    tracking-[0.12em]
                "
                >
                Zen Marketing LLC
                </span>
            </div>

            <span
                className="
                text-[9px] sm:text-[10px]

                font-medium uppercase
                tracking-[0.12em]

                text-[var(--muted)]
                "
            >
                Research · Strategy · Performance
            </span>
            </motion.div>

        </div>
        </section>

        {/* ========================================
            SECTION 04 — COMMON WORKING PROCESS
        ======================================== */}

        <ServiceProcess />

        {/* ========================================
            SECTION 05 — WHY CHOOSE US
        ======================================== */}

        <section
        id="service-why-choose-us"
        aria-labelledby="service-why-choose-heading"
        className="
            zen-section relative w-full
            overflow-hidden scroll-mt-28

            bg-[var(--background)]
            text-[var(--foreground)]

            py-6! sm:py-7! lg:py-8!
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
                grid grid-cols-1
                items-stretch

                lg:grid-cols-[0.9fr_1.1fr]

                gap-4 sm:gap-5 lg:gap-6
            "
            >

            {/* ========================================
                LEFT SIDE — STRATEGIC PARTNERSHIP
            ======================================== */}

            <motion.div
                initial={{
                opacity: reduceMotion ? 1 : 0,
                x: reduceMotion ? 0 : -15,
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
                duration: reduceMotion ? 0 : 0.6,
                ease,
                }}

                className="
                relative isolate
                flex min-w-0 flex-col
                justify-center overflow-hidden

                rounded-[18px]
                sm:rounded-[20px]
                lg:rounded-[22px]

                border border-[var(--border-color)]
                bg-[var(--surface)]

                p-5 sm:p-7 lg:p-8

                transition-colors duration-300
                "
            >

                {/* Golden Background Glow */}

                <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute inset-0 -z-10

                    bg-[radial-gradient(ellipse_at_bottom_right,var(--zen-gold-soft),transparent_75%)]
                "
                />

                {/* Animated Zen Watermark */}

                <motion.div
                aria-hidden="true"

                animate={{
                    rotate: reduceMotion ? 0 : 360,
                }}

                transition={{
                    duration: reduceMotion ? 0 : 120,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "linear",
                }}

                className="
                    pointer-events-none
                    absolute -z-10

                    -right-20 -top-24

                    text-[var(--zen-gold)]
                    opacity-[0.04]
                "
                >
                <Asterisk
                    strokeWidth={0.8}
                    className="
                    h-[260px] w-[260px]
                    lg:h-[350px] lg:w-[350px]
                    "
                />
                </motion.div>

                {/* Section Eyebrow */}

                <div
                className="
                    flex items-center gap-2.5
                    text-[var(--zen-gold)]
                "
                >
                <span
                    aria-hidden="true"
                    className="
                    h-px w-6 sm:w-8
                    shrink-0
                    bg-[var(--zen-gold)]
                    "
                />

                <span
                    className="
                    text-[10px] sm:text-[11px]

                    font-medium uppercase
                    tracking-[0.14em]
                    "
                >
                    Why Choose Us
                </span>
                </div>

                {/* Section Heading */}

                <h2
                id="service-why-choose-heading"
                className="
                    mt-3 sm:mt-4

                    text-[20px]
                    sm:text-[22px]
                    lg:text-[26px]

                    font-semibold
                    leading-[1.3]
                    tracking-[-0.025em]

                    text-[var(--foreground)]
                "
                >
                Your Growth Is

                <span
                    className="
                    block
                    text-[var(--zen-gold)]
                    "
                >
                    Our Shared Goal.
                </span>
                </h2>

                {/* Section Description */}

                <p
                className="
                    mt-3 max-w-[440px]

                    text-[13px] lg:text-[14px]
                    leading-[1.75]

                    text-[var(--muted)]
                "
                >
                We look beyond rankings to understand what
                organic search means for your business.
                Our approach combines clear communication
                with practical search strategies.
                </p>

                {/* ========================================
                    ANIMATED STRATEGIC SHIELD ARTWORK
                ======================================== */}

                <div
                aria-hidden="true"
                className="
                    flex flex-1
                    items-center justify-center

                    py-5 sm:py-6 lg:py-7

                    text-[var(--zen-gold)]
                "
                >
                <svg
                    viewBox="0 0 280 250"
                    fill="none"
                    className="
                    h-auto w-full

                    max-w-[230px]
                    sm:max-w-[270px]
                    lg:max-w-[320px]
                    "
                >

                    {/* Decorative Concentric Rings */}

                    {[45, 65, 85, 108].map((radius, index) => (
                    <motion.circle
                        key={radius}

                        cx="140"
                        cy="125"
                        r={radius}

                        stroke="currentColor"
                        strokeWidth="0.8"

                        initial={{
                        opacity: reduceMotion ? 0.15 : 0,
                        }}

                        whileInView={{
                        opacity: 0.15,
                        }}

                        viewport={{ once: true }}

                        transition={{
                        duration: reduceMotion ? 0 : 0.6,
                        delay: reduceMotion
                            ? 0
                            : index * 0.12,
                        }}
                    />
                    ))}

                    {/* Rotating Orbital Rings */}

                    <motion.g
                    animate={{
                        rotate: reduceMotion ? 0 : 360,
                    }}

                    transition={{
                        duration: reduceMotion ? 0 : 45,
                        repeat: reduceMotion ? 0 : Infinity,
                        ease: "linear",
                    }}

                    style={{
                        transformOrigin: "140px 125px",
                    }}
                    >
                    <ellipse
                        cx="140"
                        cy="125"
                        rx="122"
                        ry="48"

                        transform="rotate(-35 140 125)"

                        stroke="currentColor"
                        strokeWidth="0.9"
                        opacity=".25"
                    />

                    <ellipse
                        cx="140"
                        cy="125"
                        rx="122"
                        ry="48"

                        transform="rotate(35 140 125)"

                        stroke="currentColor"
                        strokeWidth="0.9"
                        opacity=".25"
                    />

                    <circle
                        cx="18"
                        cy="125"
                        r="3"

                        fill="currentColor"
                        opacity=".8"
                    />

                    <circle
                        cx="262"
                        cy="125"
                        r="3"

                        fill="currentColor"
                        opacity=".8"
                    />
                    </motion.g>

                    {/* Central Shield Panel */}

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
                    <circle
                        cx="140"
                        cy="125"
                        r="48"

                        fill="var(--surface)"
                        stroke="currentColor"
                        strokeWidth="1.2"
                    />

                    <circle
                        cx="140"
                        cy="125"
                        r="39"

                        fill="var(--zen-gold-soft)"
                        stroke="currentColor"
                        strokeOpacity=".2"
                    />

                    {/* Animated Shield Outline */}

                    <motion.path
                        d="
                        M140 91
                        L166 103
                        V126
                        Q166 147 140 160
                        Q114 147 114 126
                        V103
                        Z
                        "

                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinejoin="round"

                        initial={{
                        pathLength: reduceMotion ? 1 : 0,
                        }}

                        whileInView={{
                        pathLength: 1,
                        }}

                        viewport={{ once: true }}

                        transition={{
                        duration: reduceMotion ? 0 : 1,
                        delay: reduceMotion ? 0 : 0.2,
                        ease,
                        }}
                    />

                    {/* Animated Shield Checkmark */}

                    <motion.path
                        d="M126 125L136 135L154 115"

                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"

                        initial={{
                        pathLength: reduceMotion ? 1 : 0,
                        }}

                        whileInView={{
                        pathLength: 1,
                        }}

                        viewport={{ once: true }}

                        transition={{
                        duration: reduceMotion ? 0 : 0.7,
                        delay: reduceMotion ? 0 : 0.8,
                        ease,
                        }}
                    />
                    </motion.g>

                    {/* Decorative Golden Points */}

                    {[
                    [140, 17],
                    [140, 233],
                    [32, 125],
                    [248, 125],
                    ].map(([x, y], index) => (
                    <motion.circle
                        key={`${x}-${y}`}
                        cx={x}
                        cy={y}
                        r="3"

                        fill="currentColor"

                        animate={{
                        opacity: reduceMotion
                            ? 0.8
                            : [0.4, 1, 0.4],
                        }}

                        transition={{
                        duration: 3,
                        delay: index * 0.3,
                        repeat: reduceMotion ? 0 : Infinity,
                        }}
                    />
                    ))}

                    {/* Artwork Labels */}

                    <text
                    x="140"
                    y="8"

                    fill="currentColor"
                    textAnchor="middle"

                    fontSize="8"
                    letterSpacing="2"
                    >
                    STRATEGY
                    </text>

                    <text
                    x="140"
                    y="248"

                    fill="currentColor"
                    textAnchor="middle"

                    fontSize="8"
                    letterSpacing="2"
                    >
                    COMMITMENT
                    </text>

                </svg>
                </div>

                {/* Bottom Brand Signature */}

                <div
                className="
                    flex items-center gap-2

                    border-t
                    border-[var(--border-color)]

                    pt-3 sm:pt-4

                    text-[var(--zen-gold)]
                "
                >
                <Asterisk
                    size={15}
                    strokeWidth={1.5}
                    aria-hidden="true"
                />

                <span
                    className="
                    text-[9px] sm:text-[10px]

                    font-medium uppercase
                    tracking-[0.12em]
                    "
                >
                    Your Business. Our Commitment.
                </span>
                </div>

            </motion.div>

            {/* ========================================
                RIGHT SIDE — SEO ADVANTAGES
            ======================================== */}

            <div
                className="
                grid grid-cols-1
                gap-2.5 sm:gap-3
                "
            >

                {[
                {
                    icon: Target,
                    title: "Business Focused Strategy",
                    description:
                    "Our SEO strategy reflects your business objectives and target audience.",
                },

                {
                    icon: ChartNoAxesCombined,
                    title: "Transparent Reporting",
                    description:
                    "Understand your organic search performance through clear and meaningful reports.",
                },

                {
                    icon: ShieldCheck,
                    title: "Ethical SEO Practices",
                    description:
                    "We follow responsible search practices that support lasting organic visibility.",
                },

                {
                    icon: MessagesSquare,
                    title: "Dedicated Communication",
                    description:
                    "Stay informed about your campaign through direct communication with our team.",
                },

                {
                    icon: ChartColumnIncreasing,
                    title: "Data Driven Decisions",
                    description:
                    "We use search performance data to guide ongoing campaign improvements.",
                },

                {
                    icon: TrendingUp,
                    title: "Long Term Approach",
                    description:
                    "Our strategies focus on sustainable visibility rather than temporary ranking gains.",
                },
                ].map((item, index) => {

                const Icon = item.icon;

                return (
                    <motion.article
                    key={item.title}

                    initial={{
                        opacity: reduceMotion ? 1 : 0,
                        x: reduceMotion ? 0 : 15,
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
                        duration: reduceMotion ? 0 : 0.5,
                        delay: reduceMotion
                        ? 0
                        : index * 0.07,
                        ease,
                    }}

                    className="
                        group relative isolate
                        overflow-hidden

                        flex items-center
                        gap-3 sm:gap-4

                        rounded-[12px]
                        sm:rounded-[14px]
                        lg:rounded-[16px]

                        border border-[var(--border-color)]
                        bg-[var(--surface)]

                        p-3 sm:p-4 lg:p-5

                        transition-[transform,border-color]
                        duration-300

                        hover:border-[var(--zen-gold)]/50
                        motion-safe:hover:-translate-y-0.5
                    "
                    >

                    {/* Golden Hover Background */}

                    <div
                        aria-hidden="true"
                        className="
                        pointer-events-none
                        absolute inset-0 -z-10

                        bg-[radial-gradient(ellipse_at_right,var(--zen-gold-soft),transparent_80%)]

                        opacity-0

                        transition-opacity duration-500
                        group-hover:opacity-100
                        "
                    />

                    {/* Benefit Icon */}

                    <div
                        className="
                        flex shrink-0
                        items-center justify-center

                        h-10 w-10
                        sm:h-11 sm:w-11
                        lg:h-12 lg:w-12

                        rounded-[10px]
                        sm:rounded-[12px]

                        bg-[var(--zen-gold-soft)]
                        text-[var(--zen-gold)]

                        transition-transform duration-300
                        motion-safe:group-hover:scale-105
                        "
                    >
                        <Icon
                        size={22}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        />
                    </div>

                    {/* Benefit Content */}

                    <div className="min-w-0 flex-1">

                        <h3
                        className="
                            text-[15px]
                            sm:text-[16px]
                            lg:text-[17px]

                            font-semibold
                            leading-[1.3]

                            text-[var(--foreground)]
                        "
                        >
                        {item.title}
                        </h3>

                        <p
                        className="
                            mt-1.5

                            text-[12px]
                            sm:text-[13px]

                            leading-[1.7]

                            text-[var(--muted)]
                        "
                        >
                        {item.description}
                        </p>

                    </div>

                    {/* Decorative Card Arrow */}

                    <ArrowUpRight
                        size={17}
                        strokeWidth={1.5}
                        aria-hidden="true"

                        className="
                        hidden sm:block
                        shrink-0

                        text-[var(--zen-gold)]
                        opacity-50

                        transition-[transform,opacity]
                        duration-300

                        group-hover:opacity-100

                        motion-safe:group-hover:translate-x-0.5
                        motion-safe:group-hover:-translate-y-0.5
                        "
                    />

                    </motion.article>
                );
                })}

            </div>

            </div>
        </div>
        </section>

        {/* ========================================
            SECTION 06 — FREQUENTLY ASKED QUESTIONS
        ======================================== */}

        <section
        id="service-faq"
        aria-labelledby="service-faq-heading"
        className="
            zen-section relative w-full
            overflow-hidden scroll-mt-28

            bg-[var(--background)]
            text-[var(--foreground)]

            py-6! sm:py-7! lg:py-8!
        "
        >
        <div
            className="
            mx-auto w-full max-w-[1350px]
            px-5 sm:px-8 lg:px-10
            "
        >

            {/* ========================================
                SECTION HEADING
            ======================================== */}

            <motion.div
            initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 15,
            }}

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
                mx-auto max-w-[600px]
                text-center

                mb-6 sm:mb-7 lg:mb-8
            "
            >

            {/* Section Eyebrow */}

            <div
                className="
                flex items-center justify-center
                gap-2.5

                text-[var(--zen-gold)]
                "
            >
                <span
                aria-hidden="true"
                className="
                    h-px w-5 sm:w-8
                    shrink-0
                    bg-[var(--zen-gold)]
                "
                />

                <span
                className="
                    text-[10px] sm:text-[11px]
                    font-medium uppercase
                    tracking-[0.14em]
                "
                >
                Frequently Asked Questions
                </span>

                <span
                aria-hidden="true"
                className="
                    h-px w-5 sm:w-8
                    shrink-0
                    bg-[var(--zen-gold)]
                "
                />
            </div>

            {/* Section Title */}

            <h2
                id="service-faq-heading"
                className="
                mt-3

                text-[20px]
                sm:text-[22px]
                lg:text-[26px]

                font-semibold
                leading-[1.3]
                tracking-[-0.025em]

                text-[var(--foreground)]
                "
            >
                Your Questions.

                <span
                className="
                    block text-[var(--zen-gold)]
                "
                >
                Our Answers.
                </span>
            </h2>

            {/* Section Description */}

            <p
                className="
                mx-auto mt-3
                max-w-[480px]

                text-[13px] lg:text-[14px]
                leading-[1.75]

                text-[var(--muted)]
                "
            >
                Find answers to common questions about
                our SEO services and approach.
            </p>

            </motion.div>

            {/* ========================================
                FAQ ACCORDION
            ======================================== */}

            <div
            className="
                mx-auto w-full max-w-[950px]

                flex flex-col
                gap-2.5 sm:gap-3
            "
            >

            {[
                {
                question:
                    "What is search engine optimization?",

                answer:
                    "Search engine optimization improves your website's visibility in organic search results. It involves technical improvements and relevant content that helps search engines understand your website.",
                },

                {
                question:
                    "How long does SEO take to show results?",

                answer:
                    "SEO results often take several months to become noticeable. The timeline depends on competition and your website's current condition.",
                },

                {
                question:
                    "Can SEO help my small business grow?",

                answer:
                    "SEO can help your business reach customers searching for your services. Relevant organic traffic can support more inquiries and business opportunities.",
                },

                {
                question:
                    "What is included in your SEO services?",

                answer:
                    "Our services include technical audits and keyword research. We also work on website content and internal linking alongside performance reporting.",
                },

                {
                question:
                    "Do you guarantee first page rankings?",

                answer:
                    "No agency can guarantee specific organic rankings. We focus on responsible SEO practices and improvements supported by performance data.",
                },

                {
                question:
                    "Will I receive monthly SEO reports?",

                answer:
                    "Monthly reporting is available according to your service agreement. Reports can cover organic traffic and keyword performance alongside completed work.",
                },
            ].map((item, index) => {

                const isOpen = activeFAQ === index;

                return (
                <motion.div
                    key={item.question}

                    initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 12,
                    }}

                    whileInView={{
                    opacity: 1,
                    y: 0,
                    }}

                    viewport={{
                    once: true,
                    amount: 0.15,
                    }}

                    transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.06,
                    ease,
                    }}

                    className={`
                    group relative isolate
                    overflow-hidden

                    rounded-[12px]
                    sm:rounded-[14px]
                    lg:rounded-[16px]

                    border bg-[var(--surface)]

                    transition-colors duration-300

                    ${
                        isOpen
                        ? "border-[var(--zen-gold)]/60"
                        : "border-[var(--border-color)] hover:border-[var(--zen-gold)]/40"
                    }
                    `}
                >

                    {/* ========================================
                        ACTIVE GOLDEN BACKGROUND
                    ======================================== */}

                    <div
                    aria-hidden="true"
                    className={`
                        pointer-events-none
                        absolute inset-0 -z-10

                        bg-[radial-gradient(ellipse_at_top_right,var(--zen-gold-soft),transparent_85%)]

                        transition-opacity duration-300

                        ${isOpen ? "opacity-100" : "opacity-0"}
                    `}
                    />

                    {/* ========================================
                        FAQ QUESTION BUTTON
                    ======================================== */}

                    <h3>
                    <button
                        type="button"

                        id={`seo-faq-button-${index}`}

                        aria-expanded={isOpen}

                        aria-controls={`seo-faq-answer-${index}`}

                        onClick={() =>
                        setActiveFAQ((current) =>
                            current === index ? -1 : index
                        )
                        }

                        className="
                        flex w-full
                        cursor-pointer
                        items-center

                        gap-3 sm:gap-4

                        px-4 py-3.5
                        sm:px-5 sm:py-4
                        lg:px-6 lg:py-4

                        text-left

                        focus-visible:outline-2
                        focus-visible:-outline-offset-3
                        focus-visible:outline-[var(--zen-gold)]
                        "
                    >

                        {/* FAQ Number */}

                        <span
                        aria-hidden="true"
                        className="
                            shrink-0

                            text-[10px]
                            sm:text-[11px]

                            font-medium
                            tracking-[0.1em]

                            text-[var(--zen-gold)]
                        "
                        >
                        {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Question Heading */}

                        <span
                        className={`
                            min-w-0 flex-1

                            text-[13px]
                            sm:text-[14px]
                            lg:text-[15px]

                            font-medium
                            leading-[1.5]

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

                        {/* Plus / Minus Icon */}

                        <span
                        aria-hidden="true"
                        className={`
                            relative
                            flex shrink-0
                            items-center justify-center

                            h-7 w-7
                            sm:h-8 sm:w-8

                            rounded-full
                            border

                            transition-colors duration-300

                            ${
                            isOpen
                                ? "border-[var(--zen-gold)] bg-[var(--zen-gold)] text-[#19191f]"
                                : "border-[var(--border-color)] bg-[var(--background)] text-[var(--zen-gold)]"
                            }
                        `}
                        >

                        <motion.span
                            animate={{
                            rotate:
                                reduceMotion ? 0 : isOpen ? 90 : 0,

                            opacity: isOpen ? 0 : 1,
                            }}

                            transition={{
                            duration: reduceMotion ? 0 : 0.25,
                            }}

                            className="
                            absolute inset-0
                            flex items-center justify-center
                            "
                        >
                            <Plus
                            size={16}
                            strokeWidth={1.6}
                            />
                        </motion.span>

                        <motion.span
                            animate={{
                            rotate:
                                reduceMotion ? 0 : isOpen ? 0 : -90,

                            opacity: isOpen ? 1 : 0,
                            }}

                            transition={{
                            duration: reduceMotion ? 0 : 0.25,
                            }}

                            className="
                            absolute inset-0
                            flex items-center justify-center
                            "
                        >
                            <Minus
                            size={16}
                            strokeWidth={1.6}
                            />
                        </motion.span>

                        </span>

                    </button>
                    </h3>

                    {/* ========================================
                        ANIMATED FAQ ANSWER
                    ======================================== */}

                    <div
                    id={`seo-faq-answer-${index}`}
                    aria-labelledby={`seo-faq-button-${index}`}
                    aria-hidden={!isOpen}
                    >
                    <AnimatePresence initial={false}>

                        {isOpen && (
                        <motion.div
                            key="answer"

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
                            height: {
                                duration: reduceMotion ? 0 : 0.35,
                                ease,
                            },

                            opacity: {
                                duration: reduceMotion ? 0 : 0.25,
                            },
                            }}

                            className="overflow-hidden"
                        >

                            <div
                            className="
                                pl-[42px]
                                sm:pl-[52px]
                                lg:pl-[56px]

                                pr-4 sm:pr-5 lg:pr-6

                                pb-4 sm:pb-5
                            "
                            >

                            {/* Answer Divider */}

                            <div
                                className="
                                mb-3

                                h-px w-full
                                bg-[var(--border-color)]
                                "
                            />

                            {/* Answer Content */}

                            <p
                                className="
                                text-[13px] lg:text-[14px]

                                leading-[1.8]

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

                </motion.div>
                );
            })}

            {/* ========================================
                BOTTOM EDITORIAL SIGNATURE
            ======================================== */}

            <motion.div
                initial={{
                opacity: reduceMotion ? 1 : 0,
                }}

                whileInView={{
                opacity: 1,
                }}

                viewport={{
                once: true,
                }}

                transition={{
                duration: reduceMotion ? 0 : 0.5,
                }}

                className="
                flex flex-wrap items-center
                justify-between gap-2

                pt-2 sm:pt-3
                "
            >
                <span
                className="
                    text-[9px] sm:text-[10px]

                    font-medium uppercase
                    tracking-[0.12em]

                    text-[var(--muted)]
                "
                >
                Clear Questions. Clear Answers.
                </span>

                <div
                className="
                    flex items-center gap-1.5

                    text-[var(--zen-gold)]
                "
                >
                <Asterisk
                    size={14}
                    strokeWidth={1.5}
                    aria-hidden="true"
                />

                <span
                    className="
                    text-[9px] sm:text-[10px]

                    font-medium uppercase
                    tracking-[0.12em]
                    "
                >
                    Zen Marketing LLC
                </span>
                </div>

            </motion.div>

            </div>
        </div>
        </section>

        {/* ========================================
            SECTION 08 — COMMON SERVICE CTA
        ======================================== */}

        <ServiceCTA />
    </main>
  );
}