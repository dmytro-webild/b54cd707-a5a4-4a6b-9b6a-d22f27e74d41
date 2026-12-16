import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import SpatialCardSlider from "@/components/showcase/SpatialCardSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Project = {
  title: string;
  date?: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

export type GalleryArchTrackProps = {
  title?: string;
  label?: string;
  bgImage?: string;
  items?: Project[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Project[] = [
  {
    title: "Klasikët Shqiptarë",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/pile-books-bookstore_23-2148213801.jpg",
    imageAlt: "Pile of books on a bookstore",
    href: "#gallery",
  },
  {
    title: "Letërsi për Fëmijë",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-open-book-with-bookmark_1160-200.jpg",
    imageAlt: "Close-up of open book with bookmark",
    href: "#gallery",
  },
  {
    title: "Shkencë & Digjital",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/books-education-back-school-concept_1204-266.jpg",
    imageAlt: "Books. Education and back to school concept.",
    href: "#gallery",
  },
  {
    title: "Letërsi Botërore",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/composition-books-with-ladder-near-chalkboard_23-2148207627.jpg",
    imageAlt: "Composition of books with ladder near chalkboard",
    href: "#gallery",
  },
  {
    title: "Poezi dhe Art",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/book-with-paper-clips-glasses-grass_23-2148199898.jpg",
    imageAlt: "Book with paper clips and glasses on grass",
    href: "#gallery",
  },
  {
    title: "Biografi & Histori",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/pink-flowers-white-vase-book_23-2148103174.jpg",
    imageAlt: "Pink flowers in white vase on book",
    href: "#gallery",
  },
];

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
    <h2 ref={ref} className="mt-[clamp(0.875rem,1.1vw,1.25rem)] flex flex-wrap gap-y-[0.2em] justify-center gap-x-[0.3em] text-center text-[length:min(var(--text-h1),10vw)] leading-[1.15] uppercase tracking-[0.05em] font-serif">
      <div className="sr-only">{title}</div>
      {words.map((word, wi) => (
        <div key={wi} aria-hidden="true" className="flex max-w-full flex-wrap justify-center">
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

const GalleryArchTrack = ({
  title = "Librat Tanë Digjitalë (Pa Abonim)",
  label = "( HYNI NË BIBLIOTEKË )",
  bgImage,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryArchTrackProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "0px 0px 0px 0px" },
    transition: { duration: kit.slow, ease: EASE, delay },
  });

  return (
    <section
      data-scene
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] bg-transparent text-foreground overflow-x-clip", className)}
    >
      {/* Background overlay if provided */}
      {bgImage && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-20">
          <img src={bgImage} alt="" className="size-full object-cover scale-105" />
        </div>
      )}

      {/* Decorative vertical center line */}
      <motion.div
        aria-hidden="true"
        initial={reduce ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE }}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px origin-top bg-foreground/10"
      />

      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center">
        {label && (
          <motion.p
            {...fade(0.1)}
            className="text-[length:var(--text-script)] leading-[1.3] text-accent [font-family:var(--font-accent)]"
          >
            {label.replace(/^\(\s*|\s*\)$/g, "")}
          </motion.p>
        )}

        <LetterTitle title={title} />
      </div>

      <motion.div {...fade(0.2)} className="relative z-10 mt-[clamp(2.5rem,5vw,4.5rem)]">
        <SpatialCardSlider
          items={items.map((item) => ({ title: item.title, description: item.date, imageSrc: item.imageSrc, imageAlt: item.imageAlt, href: item.href }))}
          autoplay={5}
        />
      </motion.div>
    </section>
  );
};

export default GalleryArchTrack;
