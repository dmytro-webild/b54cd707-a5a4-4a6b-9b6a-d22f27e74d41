import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  imageSrc?: string;
  imageAlt?: string;
};

type TestimonialStackPortraitsProps = {
  label?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

const TestimonialStackPortraits = ({
  label = "Dëshmitë",
  items = [],
  ariaLabel,
  className,
}: TestimonialStackPortraitsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: items.length > 1, duration: 32 });
  const [current, setCurrent] = useState(0);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCurrent(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -15% 0px" },
    transition: { duration: kit.slow, ease: EASE, delay },
  });

  const activeItem = items[current] || items[0];

  return (
    <section
      aria-label={ariaLabel ?? label ?? "Testimonials"}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground bg-transparent", className)}
    >
      <div className="relative mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-2">
        {/* Left column: Portrait in capsule photo frame */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-[999px] border border-border/40 shadow-2xl bg-card">
          {activeItem?.imageSrc ? (
            <Media
              src={activeItem.imageSrc}
              alt={activeItem.imageAlt || activeItem.name}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-muted text-foreground/40 font-serif">
              {activeItem?.name?.charAt(0) || "T"}
            </div>
          )}
        </div>

        {/* Right column: Testimonial content slider */}
        <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
          {label && (
            <motion.p {...fade(0)} className="mb-[clamp(0.75rem,1.2vw,1.25rem)] text-[length:var(--text-script)] leading-[0.9] text-accent [font-family:var(--font-accent)]">
              {label}
            </motion.p>
          )}

          <motion.div {...fade(0)} className="flex items-center gap-[0.75rem]">
            <svg aria-hidden="true" width="9" height="9" viewBox="0 0 8 8" fill="none" className="text-foreground">
              <circle cx="4" cy="4" r="3" fill="currentColor" />
            </svg>
            <p aria-hidden="true" className="whitespace-nowrap text-[length:var(--text-label)] leading-none tabular-nums text-foreground/50">
              {`${pad(current + 1)} / ${pad(items.length)}`}
            </p>
          </motion.div>

          <motion.div {...fade(0.15)} ref={emblaRef} className="mt-[clamp(1.5rem,2.6vw,2.5rem)] w-full cursor-grab overflow-hidden active:cursor-grabbing">
            <div className="flex touch-pan-y">
              {items.map((item, index) => (
                <figure
                  key={index}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${items.length}`}
                  className="flex min-w-0 shrink-0 grow-0 basis-full flex-col items-center lg:items-start"
                >
                  <blockquote className="max-w-[20em] text-balance text-[length:var(--text-h2)] font-serif font-normal leading-[1.18] text-foreground">
                    <p>{`“${item.quote}”`}</p>
                  </blockquote>
                  <figcaption className="mt-[clamp(1.5rem,2vw,2rem)] flex flex-col items-center gap-[0.25rem] lg:items-start">
                    <p className="text-[length:var(--text-body-lg)] font-medium leading-[1.2] text-foreground">{item.name}</p>
                    {item.role && <p className="text-[length:var(--text-small)] leading-[1.2] text-foreground/60">{item.role}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </motion.div>

          {items.length > 1 && (
            <motion.div {...fade(0.3)} className="mt-[clamp(2rem,3vw,2.5rem)] flex items-center gap-[0.75rem]">
              <button
                type="button"
                aria-label="Mëparshme"
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-[2.75rem] items-center justify-center rounded-full border border-foreground/30 transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background cursor-pointer"
              >
                <svg aria-hidden="true" width="14" height="10" viewBox="0 0 14 10" fill="none">
                  <path d="M5 1L1 5L5 9M1 5H13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Tjetra"
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-[2.75rem] items-center justify-center rounded-full border border-foreground/30 transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background cursor-pointer"
              >
                <svg aria-hidden="true" width="14" height="10" viewBox="0 0 14 10" fill="none">
                  <path d="M9 1L13 5L9 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TestimonialStackPortraits;
