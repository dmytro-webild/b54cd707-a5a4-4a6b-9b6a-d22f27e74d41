import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MotionMedia } from "@/components/kit/Media";
import { BookOpen, Sparkles, ShieldCheck, Zap, ArrowRight, Library, CheckCircle2 } from "lucide-react";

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
  { x: 12, y: 16, s: 1.2, d: 0 },
  { x: 86, y: 14, s: 0.9, d: 1.4 },
  { x: 90, y: 50, s: 1.0, d: 2.6 },
  { x: 10, y: 58, s: 0.8, d: 0.8 },
  { x: 80, y: 76, s: 0.85, d: 3.2 },
  { x: 18, y: 84, s: 0.75, d: 2 },
  { x: 50, y: 6, s: 0.65, d: 3.8 },
  { x: 32, y: 40, s: 0.6, d: 1.1 },
];

const HeroArchWordmark = ({
  label = "LEXIM I LIRË & FALAS • PA ABONIM",
  title = "Zbuloni libra digjitalë për të gjithë",
  description = "Çdokush mund të lexojë të gjithë librat tanë digjitalë lirisht dhe pa pagesë, pa pasur nevojë për asnjë abonim apo regjistrim.",
  rotatingWords = [],
  primaryButton = { text: "Lexo Librat Tani", href: "#gallery" },
  secondaryButton = { text: "Pyetje & Informacione", href: "#faq" },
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
  const left = words[0] || "Zbuloni";
  const right = words.slice(1).join(" ") || "libra digjitalë për të gjithë";

  const mainMediaSrc =
    featureImageSrc ||
    items[0]?.imageSrc ||
    "https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797204949929-dvcqzzwc.jpg?_wi=1";
  const mainMediaAlt = featureImageAlt || items[0]?.imageAlt || "Biblioteka digjitale";

  const ghostWord = rotatingWords[0] || "biblioteka";

  return (
    <section
      aria-label={ariaLabel ?? rawTitle}
      className="relative min-h-svh overflow-hidden text-foreground pb-[clamp(3rem,6vw,5rem)] pt-[clamp(6rem,10svh,8rem)] flex flex-col justify-between bg-transparent"
    >
      {/* Background Ghost Script Word */}
      {ghostWord && (
        <motion.p
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          animate={show({ opacity: 1, scale: 1 })}
          transition={{ duration: 2.2, ease: EXPO, delay: 0.2 }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*2.4)] leading-none text-accent/15 [font-family:var(--font-accent)] uppercase select-none tracking-widest"
        >
          {ghostWord}
        </motion.p>
      )}

      {/* Twinkling Sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {SPARKS.map((spark, i) => (
          <div
            key={i}
            style={{ left: `${spark.x}%`, top: `${spark.y}%`, width: `${spark.s}rem`, height: `${spark.s}rem` }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <svg
              viewBox="0 0 20 20"
              style={{ animationDelay: `${spark.d}s` }}
              className="size-full animate-[lustre-twinkle_4.8s_ease-in-out_infinite] text-amber-600/70 opacity-0 motion-reduce:animate-none motion-reduce:opacity-60"
            >
              <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="currentColor" />
            </svg>
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-[var(--container)] flex-1 flex flex-col items-center justify-center">
        {/* Top Floating Glass Badge */}
        {label && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -18 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: 1, ease: EXPO, delay: 0.1 }}
            className="mb-5 flex items-center gap-2.5 rounded-full border border-amber-500/40 bg-card/85 backdrop-blur-md px-4 py-1.5 shadow-lg shadow-black/5"
          >
            <div className="flex size-5 items-center justify-center rounded-full bg-amber-500/20 text-amber-700">
              <Sparkles className="size-3.5 animate-pulse" />
            </div>
            <span className="text-[length:var(--text-small)] font-mono font-medium uppercase tracking-wider text-foreground">
              {label}
            </span>
          </motion.div>
        )}

        {/* Main Heading in Playfair Display SC */}
        <h1 className="flex flex-col items-center justify-center text-center text-[length:clamp(2.75rem,7.5vw,6.5rem)] leading-[0.92] tracking-[-0.01em] [font-family:var(--font-heading)] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.15)]">
          <div className="sr-only">{rawTitle}</div>
          <div aria-hidden="true" className="-mb-[0.12em] -mt-[0.14em] overflow-hidden pb-[0.12em] pt-[0.14em]">
            <motion.div
              initial={reduce ? false : { y: "105%" }}
              animate={show({ y: "0%" })}
              transition={{ duration: 1.3, ease: EXPO, delay: 0.2 }}
              className="text-foreground font-bold"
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
                className="text-accent italic font-normal"
              >
                {right}
              </motion.div>
            </div>
          )}
        </h1>

        {/* Hero Central Feature Showcase Frame with Floating Badges */}
        <div className="relative my-7 flex w-full max-w-[38rem] items-center justify-center">
          {/* Floating Left Pill Badge */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -35 }}
            animate={show({ opacity: 1, x: 0 })}
            transition={{ duration: 1.2, ease: EXPO, delay: 0.45 }}
            className="hidden sm:flex absolute -left-4 lg:-left-12 top-1/4 z-20 items-center gap-3 rounded-2xl border border-amber-500/30 bg-card/90 backdrop-blur-md px-4 py-3 shadow-xl hover:scale-105 transition-transform"
          >
            <div className="flex size-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-800 shadow-sm">
              <Library className="size-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-foreground/70 font-semibold">
                Katalogu Digjital
              </span>
              <span className="text-xs font-bold text-foreground">1,200+ Libra Falas</span>
            </div>
          </motion.div>

          {/* Central Capsule Frame */}
          <motion.div
            initial={reduce ? false : { scale: 0.9, opacity: 0 }}
            animate={show({ scale: 1, opacity: 1 })}
            transition={{ duration: 1.5, ease: EXPO, delay: 0.3 }}
            className="group relative aspect-[4/5] h-[clamp(16rem,40svh,26rem)] overflow-hidden rounded-[calc(var(--radius-card)*1.4)] border-2 border-amber-500/40 shadow-2xl bg-card/70 transition-all duration-500 hover:border-amber-500/60 hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)]"
          >
            {videoSrc ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                src={videoSrc}
                poster={mainMediaSrc}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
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
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}

            {/* Soft Ambient Overlay inside card */}
            <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/10 to-transparent" />

            <a
              href={primaryButton?.href ?? "#gallery"}
              className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-2.5 text-xs font-mono font-medium shadow-xl hover:bg-primary/95 transition-all duration-300 hover:scale-105 group/cta"
            >
              <BookOpen className="size-4" />
              <span>Hap Bibliotekën</span>
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
            </a>
          </motion.div>

          {/* Floating Right Pill Badge */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 35 }}
            animate={show({ opacity: 1, x: 0 })}
            transition={{ duration: 1.2, ease: EXPO, delay: 0.55 }}
            className="hidden sm:flex absolute -right-4 lg:-right-12 bottom-1/4 z-20 items-center gap-3 rounded-2xl border border-amber-500/30 bg-card/90 backdrop-blur-md px-4 py-3 shadow-xl hover:scale-105 transition-transform"
          >
            <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-800 shadow-sm">
              <Zap className="size-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-foreground/70 font-semibold">
                Lexim i Menjëhershëm
              </span>
              <span className="text-xs font-bold text-foreground">Pa Abonim 24/7</span>
            </div>
          </motion.div>
        </div>

        {/* Description Paragraph */}
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: 1.2, ease: EXPO, delay: 0.4 }}
            className="max-w-[48ch] text-balance text-center text-[length:var(--text-body-lg)] leading-[1.65] text-foreground font-medium mb-6 drop-shadow-xs"
          >
            {description}
          </motion.p>
        )}

        {/* Action Buttons */}
        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: 1, ease: EXPO, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-7"
          >
            {primaryButton && (
              <a href={primaryButton.href ?? "#gallery"} className="btn-primary shadow-xl hover:shadow-2xl hover:scale-102 transition-all">
                <p className="btn-label">{primaryButton.text}</p>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href ?? "#faq"} className="btn-secondary shadow-md hover:shadow-lg hover:scale-102 transition-all">
                <p className="btn-label">{secondaryButton.text}</p>
              </a>
            )}
          </motion.div>
        )}

        {/* Feature Highlight Capsule Strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={show({ opacity: 1, y: 0 })}
          transition={{ duration: 1, ease: EXPO, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 rounded-full border border-amber-500/25 bg-card/75 backdrop-blur-md px-6 py-3 shadow-lg"
        >
          <div className="flex items-center gap-2 text-xs font-mono text-foreground font-medium">
            <ShieldCheck className="size-4 text-amber-700 shrink-0" />
            <span>100% Edukative & Falas</span>
          </div>
          <div className="hidden sm:block h-3.5 w-px bg-foreground/20" />
          <div className="flex items-center gap-2 text-xs font-mono text-foreground font-medium">
            <BookOpen className="size-4 text-amber-700 shrink-0" />
            <span>Lexim Direkt në Shfletues</span>
          </div>
          <div className="hidden sm:block h-3.5 w-px bg-foreground/20" />
          <div className="flex items-center gap-2 text-xs font-mono text-foreground font-medium">
            <CheckCircle2 className="size-4 text-amber-700 shrink-0" />
            <span>Asnjë Regjistrim i Nevojshëm</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Featured Book Reel */}
      {items.length > 1 && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={show({ opacity: 1 })}
          transition={{ duration: 1, ease: "linear", delay: 0.7 }}
          className="relative z-20 mx-auto mt-7 flex w-[var(--container)] items-center justify-center gap-3 overflow-x-auto py-2 scrollbar-none"
        >
          {items.slice(0, 6).map((item, idx) => (
            <div
              key={idx}
              className="group relative h-[4.5rem] w-[3.25rem] shrink-0 overflow-hidden rounded-[var(--radius-image)] border border-amber-500/35 shadow-md transition-all duration-300 hover:scale-110 hover:border-amber-500 hover:shadow-xl cursor-pointer"
            >
              <img
                src={item.imageSrc}
                alt={item.imageAlt || ""}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default HeroArchWordmark;
