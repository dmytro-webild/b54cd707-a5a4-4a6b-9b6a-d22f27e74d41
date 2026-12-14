import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import NickhoOdometer from "@/components/kit/NickhoOdometer";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: number; prefix?: string; suffix?: string; label: string };

type MetricsArchBarsProps = {
  title?: string;
  label?: string;
  items?: Metric[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Metric[] = [
  { value: 0, suffix: "", label: "Lexues deri tani (Fillim i ri)" },
  { value: 1200, suffix: "+", label: "Libra digjitalë falas në fond" },
  { value: 50, suffix: "+", label: "Zhanre të hapura për çdokënd" },
];

const MetricsArchBars = ({
  title = "Fillim i Ri me Synime të Mëdha",
  label = "Statistikat Tona",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: MetricsArchBarsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const play = useInView(sectionRef, { once: true, amount: 0.3 });

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: play || reduce ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: kit.base, ease: [0.19, 1, 0.22, 1] as const, delay },
  });

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground bg-transparent overflow-x-clip", className)}
    >
      {/* Hairline background grid line */}
      <motion.div
        aria-hidden="true"
        initial={reduce ? false : { scaleX: 0 }}
        animate={play ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.6, ease: [0.19, 1, 0.22, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-px w-screen -translate-x-1/2 bg-foreground/10"
      />

      <div className="relative z-10 mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center mb-[clamp(2.5rem,5vw,4.5rem)]">
          {label && (
            <motion.p {...fade(0)} className="mb-2 text-[length:var(--text-script)] leading-[0.9] text-accent [font-family:var(--font-accent)]">
              {label}
            </motion.p>
          )}
          {title && (
            <motion.h2 {...fade(0.1)} className="text-[length:min(var(--text-h1),9vw)] font-serif uppercase tracking-[0.02em] leading-none text-foreground max-w-[24ch]">
              {title}
            </motion.h2>
          )}
        </div>

        <ul className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-3">
          {items.map((item, index) => (
            <motion.li
              key={index}
              {...fade(0.2 + index * 0.1)}
              className="kit-card flex flex-col items-center justify-center p-[clamp(1.5rem,3vw,2.5rem)] text-center border border-border/40 shadow-lg min-h-[14rem]"
            >
              <NickhoOdometer
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
                play={play || Boolean(reduce)}
                duration={1.2}
                delay={0.25 + index * 0.1}
                className="text-[length:clamp(2.75rem,6vw,4.5rem)] leading-none font-serif font-normal text-foreground"
              />
              <p className="mt-4 text-[length:var(--text-body)] text-foreground/70 max-w-[18ch] leading-[1.3]">
                {item.label}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MetricsArchBars;
