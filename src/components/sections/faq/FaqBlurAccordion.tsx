import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = {
  title?: string;
  description?: string;
  question?: string;
  answer?: string;
};

type FaqBlurAccordionProps = {
  title?: string;
  description?: string;
  items?: FaqItem[];
  ariaLabel?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

function LetterTitle({ title }: { title: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px 0px 0px" });
  const show = reduce || inView;
  const words = title.split(/\s+/).filter(Boolean);
  const total = Math.max(1, title.replace(/\s/g, "").length);
  let index = 0;

  return (
    <h2 ref={ref} className="mt-[clamp(0.875rem,1.1vw,1.25rem)] flex flex-wrap gap-y-[0.2em] gap-x-[0.35em] text-left text-[length:min(var(--text-h1),11vw)] leading-[1.15] uppercase tracking-[0.05em] font-serif">
      <div className="sr-only">{title}</div>
      {words.map((word, wi) => (
        <div key={wi} aria-hidden="true" className="flex max-w-full flex-wrap">
          {Array.from(word).map((char) => {
            const i = index++;
            const mix = Math.round(78 - (i / Math.max(1, total - 1)) * 62);
            return (
              <motion.div
                key={i}
                className="inline-block"
                style={{ color: `color-mix(in srgb, var(--foreground) ${mix}%, var(--tint-3))` }}
                initial={reduce ? false : { y: "-50%", opacity: 0 }}
                animate={show ? { y: "0%", opacity: 1 } : { y: "-50%", opacity: 0 }}
                transition={{ duration: 1, ease: EASE, delay: i * 0.04 }}
              >
                {char}
              </motion.div>
            );
          })}
        </div>
      ))}
    </h2>
  );
}

const defaultItems: FaqItem[] = [
  { title: "A duhet të abonohem apo regjistrohem për të lexuar?", description: "Jo, absolutisht! Të gjithë librat tanë digjitalë mund të lexohen nga çdokush lirisht, pa pasur nevojë për asnjë abonim, regjistrim apo pagesë." },
  { title: "Si mund të qasem në libra?", description: "Mjafton të zgjidhni titullin që dëshironi te katalogu dhe ai hapet menjëherë për lexim falas në shfletuesin tuaj." },
  { title: "A ka ndonjë kosto apo tarifë fshehur?", description: "Jo, të gjitha shërbimet dhe librat e bibliotekës digjitale janë 100% falas për të gjithë nxënësit dhe lexuesit." }
];

const FaqBlurAccordion = ({
  title = "Pyetje të shpeshta",
  description = "Gjeni përgjigjet për leximin e lirë, qasjen e menjëhershme pa abonim dhe shërbimet e bibliotekës sonë.",
  items = defaultItems,
  ariaLabel,
  className,
}: FaqBlurAccordionProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "0px 0px 0px 0px" },
    transition: { duration: kit.slow, ease: EASE, delay },
  });

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground bg-transparent", className)}>
      <div className="relative mx-auto grid w-[var(--container)] max-w-[54rem]">
        <div className="flex min-w-0 flex-col">
          <motion.div {...fade(0)} className="flex items-center">
            <svg aria-hidden="true" width="9" height="9" viewBox="0 0 8 8" fill="none" className="text-foreground">
              <circle cx="4" cy="4" r="3" fill="currentColor" />
            </svg>
          </motion.div>

          {description && (
            <motion.p {...fade(0.1)} className="mt-[clamp(0.75rem,1vw,1rem)] text-[length:var(--text-script)] leading-[1.3] text-accent [font-family:var(--font-accent)]">
              {description}
            </motion.p>
          )}

          <LetterTitle title={title} />

          <ul className="mt-[clamp(2rem,4vw,3.5rem)] w-full border-b border-foreground/15">
            {items.map((item, index) => {
              const qText = item.title || item.question || "";
              const aText = item.description || item.answer || "";
              const isOpen = open === index;
              const panelId = `${baseId}-${index}`;

              return (
                <motion.li
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "" }}
                  transition={{ duration: kit.slow, ease: EASE, delay: Math.min(index, 4) * 0.06 }}
                  className="border-t border-foreground/15"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="grid w-full cursor-pointer grid-cols-[2.25rem_minmax(0,1fr)_auto] items-baseline gap-x-[var(--gap)] py-[clamp(1.125rem,1.6vw,1.375rem)] text-left hover:text-accent transition-colors"
                  >
                    <p aria-hidden="true" className="text-[length:var(--text-label)] leading-none tabular-nums text-foreground/90 font-mono">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="text-balance text-[length:var(--text-body-lg)] font-medium leading-[1.35] [overflow-wrap:anywhere]">
                      {qText}
                    </p>
                    <div
                      className={cn(
                        "flex size-6 items-center justify-center rounded-full border border-foreground/30 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]",
                        isOpen && "rotate-45"
                      )}
                    >
                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M5 1V9M1 5H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: kit.base, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-[clamp(1.25rem,1.8vw,1.75rem)] pl-[calc(2.25rem+var(--gap))] pr-[calc(1.5rem+var(--gap))] text-[length:var(--text-body)] leading-[1.6] text-foreground/75">
                          {aText}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FaqBlurAccordion;
