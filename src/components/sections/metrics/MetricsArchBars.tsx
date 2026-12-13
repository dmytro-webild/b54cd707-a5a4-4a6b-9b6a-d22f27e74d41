import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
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

const TINTS = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];

const DEFAULT_ITEMS: Metric[] = [
  { value: 140, suffix: "+", label: "Brands launched" },
  { value: 12, label: "Years in Lisbon" },
  { value: 98, suffix: "%", label: "Clients who return" },
];

const columns = (count: number) => {
  if (count <= 1) return "mx-auto max-w-[26rem] grid-cols-1";
  if (count === 2) return "grid-cols-2";
  if (count === 3) return "grid-cols-2 lg:grid-cols-3";
  if (count === 4) return "grid-cols-2 lg:grid-cols-4";
  return "grid-cols-2 lg:grid-cols-3 xl:grid-cols-6";
};

const MetricsArchBars = ({ title = "Numbers that grew with us.", label = "Since 2014", items = DEFAULT_ITEMS, ariaLabel, className }: MetricsArchBarsProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const play = useInView(listRef, { once: true, amount: 0.3 });
  const titleIn = useInView(titleRef, { once: true, margin: "0px 0px -10% 0px" });
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start end", "end 70%"] });
  const grow = useTransform(scrollYProgress, (p) => 0.6 + 0.4 * Math.min(1, Math.max(0, p)));
  const max = Math.max(1, ...items.map((item) => Math.abs(item.value)));
  const words = title.split(/\s+/).filter(Boolean);
  const blur = (on: boolean, delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: kit.distance },
    animate: on || reduce ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section aria-label={ariaLabel ?? title ?? "Key figures"} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {(title || label) && (
          <div className="mb-[clamp(1.5rem,3vw,3rem)] flex flex-col-reverse items-start gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
            {title && (
              <h2 ref={titleRef} className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                <p className="sr-only">{title}</p>
                <div aria-hidden="true">
                  {words.map((word, index) => (
                    <Fragment key={index}>
                      <motion.div {...blur(titleIn, index * 0.04)} className="inline-block pb-[0.08em]">
                        {word}
                      </motion.div>
                      {index < words.length - 1 ? " " : null}
                    </Fragment>
                  ))}
                </div>
              </h2>
            )}
            {label && <p className="flex shrink-0 items-center gap-2 whitespace-nowrap lg:pb-[0.6em] text-[length:var(--text-small)] font-medium leading-none text-muted-foreground before:h-3 before:w-2.5 before:shrink-0 before:rounded-t-full before:bg-tint-3 before:content-['']">{label.replace(/^\(\s*|\s*\)$/g, "")}</p>}
          </div>
        )}
        <motion.ul
          ref={listRef}
          style={{ "--grow": reduce ? 1 : grow } as unknown as MotionStyle}
          className={cn("grid gap-[var(--gap)]", columns(items.length))}
        >
          {items.map((item, index) => (
            <li key={index} className="relative flex h-[clamp(20rem,58svh,30rem)] min-w-0 flex-col justify-end [container-type:inline-size] lg:h-[clamp(30rem,66svh,48rem)]">
              <div
                aria-hidden="true"
                style={{ clipPath: `inset(calc((1 - var(--grow, 1) * ${(0.55 + 0.45 * (Math.abs(item.value) / max)).toFixed(3)}) * 100%) 0% 0% 0% round 999px 999px var(--radius-card) var(--radius-card))` }}
                className={cn("absolute inset-0 rounded-t-full rounded-b-[var(--radius-card)] will-change-[clip-path]", TINTS[index % TINTS.length])}
              />
              <div className="relative flex flex-col gap-2 px-[clamp(1rem,8cqi,2rem)] pb-[clamp(1.25rem,10cqi,2.25rem)]">
                <motion.div {...blur(play, 0.1 + index * 0.08)}>
                  <NickhoOdometer
                    value={item.value}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    play={play || Boolean(reduce)}
                    duration={1.2}
                    delay={0.15 + index * 0.08}
                    className="text-[length:min(var(--text-h1),24cqi)] leading-none tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                  />
                </motion.div>
                <motion.p {...blur(play, 0.25 + index * 0.08)} className="text-balance text-[length:var(--text-body)] leading-[1.35] text-foreground/75 [overflow-wrap:anywhere]">
                  {item.label}
                </motion.p>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default MetricsArchBars;
