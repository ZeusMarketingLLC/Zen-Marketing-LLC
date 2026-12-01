import { motion, useReducedMotion } from "motion/react";
import {
  Search,
  Megaphone,
  Globe2,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Search,
    label: "SEO",
    position: "-top-2 left-1/2 -translate-x-1/2",
    delay: 0,
  },
  {
    icon: Megaphone,
    label: "Ads",
    position: "top-1/2 -right-2 -translate-y-1/2",
    delay: 0.4,
  },
  {
    icon: Globe2,
    label: "Web",
    position: "-bottom-2 left-1/2 -translate-x-1/2",
    delay: 0.8,
  },
  {
    icon: TrendingUp,
    label: "Growth",
    position: "top-1/2 -left-2 -translate-y-1/2",
    delay: 1.2,
  },
];

export default function GrowthOrbit() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="
        relative mx-auto
        flex h-[290px] w-full
        max-w-[320px]
        items-center justify-center
        sm:h-[340px]
        sm:max-w-[350px]
        lg:h-[390px]
      "
      aria-label="Zen Marketing digital services illustration"
      role="img"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          h-[260px] w-[260px]
          rounded-full
          bg-[var(--zen-gold-soft)]
          blur-[70px]
        "
      />

      {/* Outer Animated Ring */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : { rotate: 360 }
        }
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute h-[270px] w-[270px]
          rounded-full
          border border-dashed
          border-[var(--zen-gold)]/40
          sm:h-[310px] sm:w-[310px]
        "
      />

      {/* Middle Ring */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : { rotate: -360 }
        }
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute h-[205px] w-[205px]
          rounded-full
          border border-[var(--zen-gold)]/25
          sm:h-[235px] sm:w-[235px]
        "
      />

      {/* Inner Ring */}
      <div
        aria-hidden="true"
        className="
          absolute h-[160px] w-[160px]
          rounded-full
          border border-[var(--border-color)]
          bg-[var(--background)]/40
          backdrop-blur-xl
          sm:h-[180px] sm:w-[180px]
        "
      />

      {/* Central Brand Circle */}
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, scale: 0.7 }
        }
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          relative z-10
          flex h-[125px] w-[125px]
          flex-col items-center
          justify-center
          rounded-full
          border border-[var(--border-color)]
          bg-[var(--surface)]
          shadow-[0_15px_50px_rgba(0,0,0,0.12)]
          backdrop-blur-2xl
          sm:h-[145px] sm:w-[145px]
        "
      >
        <Sparkles
          size={18}
          className="mb-2 text-[var(--zen-gold)]"
          aria-hidden="true"
        />

        <span
          className="
            text-[28px] font-bold
            leading-none
            text-[var(--zen-gold)]
          "
        >
          ZEN
        </span>

        <span
          className="
            mt-1 text-[9px]
            font-semibold
            uppercase tracking-[0.18em]
            text-[var(--foreground)]
          "
        >
          Marketing
        </span>
      </motion.div>

      {/* Floating Service Icons */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          h-[270px] w-[270px]
          sm:h-[310px] sm:w-[310px]
        "
      >
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.label}
              className={`
                absolute
                ${service.position}
              `}
            >
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [0, -8, 0],
                      }
                }
                transition={{
                  duration: 3.2,
                  delay: service.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  flex h-[58px] w-[58px]
                  flex-col items-center
                  justify-center
                  rounded-2xl
                  border border-[var(--border-color)]
                  bg-[var(--surface)]
                  shadow-[0_8px_30px_rgba(0,0,0,0.08)]
                  backdrop-blur-xl
                "
              >
                <Icon
                  size={19}
                  className="text-[var(--zen-gold)]"
                />

                <span
                  className="
                    mt-1 text-[10px]
                    font-semibold
                    text-[var(--foreground)]
                  "
                >
                  {service.label}
                </span>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Small Decorative Gold Dots */}
      <div
        aria-hidden="true"
        className="
          absolute left-[20%] top-[20%]
          h-2 w-2 rounded-full
          bg-[var(--zen-gold)]
          opacity-70
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute bottom-[15%] right-[18%]
          h-1.5 w-1.5 rounded-full
          bg-[var(--zen-gold)]
          opacity-60
        "
      />
    </div>
  );
}