import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MotionMedia } from "@/components/kit/Media";

type ArchImage = { imageSrc: string; imageAlt?: string };
type Cta = { text: string; href?: string };

export type ArchHeroHeadProps = {
  label?: string;
  title?: string;
  description?: string;
  rotatingWords?: string[];
  rotateIn?: "title" | "label" | "middle";
  primaryButton?: Cta;
  secondaryButton?: Cta;
  brand?: string;
  mark?: string;
  tagline?: string;
  taglineWords?: string[];
};

type HeroArchWordmarkProps = ArchHeroHeadProps & {
  items?: ArchImage[];
  featureImageSrc?: string;
  featureImageAlt?: string;
  videoSrc?: string;
  introDelay?: number;
  handoff?: boolean;
  ariaLabel?: string;
};

const EXPO = [0.19, 1, 0.22, 1] as const;
const SPARKS = [
  { x: 18, y: 22, s: 0.9, d: 0 },
  { x: 80, y: 16, s: 0.6, d: 1.4 },
  { x: 90, y: 44, s: 0.8, d: 2.6 },
  { x: 10, y: 52, s: 0.55, d: 0.8 },
  { x: 72, y: 70, s: 0.7, d: 3.2 },
  { x: 24, y: 78, s: 0.6, d: 2 },
  { x: 54, y: 9, s: 0.5, d: 3.8 },
  { x: 38, y: 40, s: 0.45, d: 1.1 },
];

const HeroArchWordmark = ({
  label,
  title = "Zbuloni libra digjitalë për të gjithë",
  description = "Çdokush mund të lexojë të gjithë librat tanë digjitalë lirisht dhe pa pagesë, pa pasur nevojë për asnjë abonim apo regjistrim.",
  rotatingWords = [],
  primaryButton,
  secondaryButton,
  brand,
  items = [],
  featureImageSrc,
  featureImageAlt,
  videoSrc,
  introDelay = 0,
  ariaLabel,
}: HeroArchWordmarkProps) => {
  const reduce = useReducedMotion();
  const [go, setGo] = useState(introDelay <= 0);
  const show = <T,>(value: T) => (go ? value : undefined);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 2) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  const rawTitle = title || brand || "Biblioteka Digjitale";
  const words = rawTitle.trim().split(/\s+/);
  const left = words[0] || "";
  const right = words.slice(1).join(" ");

  const mainMediaSrc = featureImageSrc || items[0]?.imageSrc || "https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797204949929-dvcqzzwc.jpg?_wi=1";
  const mainMediaAlt = featureImageAlt || items[0]?.imageAlt || "Biblioteka digjitale";

  const ghostWord = rotatingWords[0] || "biblioteka";

  return (
    <section
      aria-label={ariaLabel ?? rawTitle}
      className="relative min-h-svh overflow-hidden text-foreground pb-[clamp(3rem,6vw,5rem)] pt-[clamp(6rem,12svh,8rem)] flex flex-col justify-between [--dial:max(22rem,min(92vw,58svh))] lg:[--dial:max(31.25rem,min(78vw,70svh))]"
    >
      {/* Background Ghost Script Word */}
      {ghostWord && (
        <motion.p
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0 }}
          animate={show({ opacity: 1 })}
          transition={{ duration: 2, ease: EXPO, delay: 0.3 }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*2.2)] leading-none text-accent/15 [font-family:var(--font-accent)] uppercase select-none"
        >
          {ghostWord}
        </motion.p>
      )}

      {/* Light Glow Oval */}
      <motion.div
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0 }}
        animate={show({ opacity: 1 })}
        transition={{ duration: 2.2, ease: EXPO, delay: 0.3 }}
        className="pointer-events-none absolute left-1/2 top-[calc(50%+var(--dial)*0.36)] z-0 h-[calc(var(--dial)*0.16)] w-[calc(var(--dial)*0.9)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--backdrop-glow)/0.7),rgb(var(--backdrop-glow)/0.25)_55%,transparent)]"
      />

      {/* Twinkling Sparks */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-[100/150] h-[calc(var(--dial)*0.84)] -translate-x-1/2 -translate-y-[54%]">
        {SPARKS.map((spark, i) => (
          <div key={i} style={{ left: `${spark.x}%`, top: `${spark.y}%`, width: `${spark.s}rem`, height: `${spark.s}rem` }} className="absolute -translate-x-1/2 -translate-y-1/2">
            <svg viewBox="0 0 20 20" style={{ animationDelay: `${spark.d}s` }} className="size-full animate-[lustre-twinkle_4.8s_ease-in-out_infinite] text-accent opacity-0 motion-reduce:animate-none motion-reduce:opacity-60">
              <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="currentColor" />
            </svg>
          </div>
        ))}
      </div>

      {/* Script Line / Top Label */}
      {label && (
        <div className="relative z-10 flex justify-center text-center px-4 mb-4">
          <div className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
            <motion.p
              initial={reduce ? false : { y: "110%" }}
              animate={show({ y: "0%" })}
              transition={{ duration: 1.2, ease: EXPO, delay: 0.1 }}
              className="text-[length:var(--text-script)] leading-[1.25] text-accent [font-family:var(--font-accent)]"
            >
              {label}
            </motion.p>
          </div>
        </div>
      )}

      {/* Split Heading in Playfair Display SC */}
      <div className="relative z-10 mx-auto w-[var(--container)] flex-1 flex flex-col items-center justify-center">
        <h1 className="flex flex-col items-center justify-center text-center text-[length:clamp(3rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.01em] [font-family:var(--font-heading)] uppercase">
          <div className="sr-only">{rawTitle}</div>
          <div aria-hidden="true" className="-mb-[0.12em] -mt-[0.14em] overflow-hidden pb-[0.12em] pt-[0.14em]">
            <motion.div
              initial={reduce ? false : { y: "105%" }}
              animate={show({ y: "0%" })}
              transition={{ duration: 1.3, ease: EXPO, delay: 0.2 }}
            >
              {left}
            </motion.div>
          </div>
          {right && (
            <div aria-hidden="true" className="-mb-[0.12em] -mt-[0.14em] overflow-hidden pb-[0.12em] pt-[0.14em]">
              <motion.div
                initial={reduce ? false : { y: "105%" }}
                animate={show({ y: "0%" })}
                transition={{ duration: 1.3, ease: EXPO, delay: 0.32 }}
                className="text-foreground/80"
              >
                {right}
              </motion.div>
            </div>
          )}
        </h1>

        {/* Central Capsule Media Frame (Photo or Video) */}
        <div className="relative my-8 aspect-[4/5] h-[clamp(14rem,35svh,24rem)] overflow-hidden rounded-[999px] border border-border/40 shadow-2xl">
          {videoSrc ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              src={videoSrc}
              poster={mainMediaSrc}
              className="size-full object-cover"
            />
          ) : (
            <MotionMedia
              src={mainMediaSrc}
              alt={mainMediaAlt}
              loading="eager"
              decoding="async"
              initial={reduce ? false : { scale: 1.12 }}
              animate={show({ scale: 1 })}
              transition={{ duration: 2, ease: EXPO, delay: 0.2 }}
              className="size-full object-cover"
            />
          )}
        </div>

        {/* Description */}
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: 1.2, ease: EXPO, delay: 0.4 }}
            className="max-w-[42ch] text-balance text-center text-[length:var(--text-body)] leading-[1.6] text-foreground/80 mb-6"
          >
            {description}
          </motion.p>
        )}

        {/* Action Buttons */}
        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={show({ opacity: 1 })}
            transition={{ duration: 1, ease: "linear", delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {primaryButton && (
              <a href={primaryButton.href ?? "#"} className="btn-primary">
                <p className="btn-label">{primaryButton.text}</p>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href ?? "#"} className="btn-secondary">
                <p className="btn-label">{secondaryButton.text}</p>
              </a>
            )}
          </motion.div>
        )}
      </div>

      {/* Bottom photo gallery strip if items provided */}
      {items.length > 1 && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={show({ opacity: 1 })}
          transition={{ duration: 1, ease: "linear", delay: 0.6 }}
          className="relative z-20 mx-auto mt-8 flex w-[var(--container)] items-center justify-center gap-4 overflow-x-auto py-2"
        >
          {items.slice(0, 5).map((item, idx) => (
            <div key={idx} className="relative h-[4.5rem] w-[3.2rem] shrink-0 overflow-hidden rounded-[999px] border border-border/30">
              <img src={item.imageSrc} alt={item.imageAlt || ""} className="size-full object-cover" />
            </div>
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default HeroArchWordmark;
