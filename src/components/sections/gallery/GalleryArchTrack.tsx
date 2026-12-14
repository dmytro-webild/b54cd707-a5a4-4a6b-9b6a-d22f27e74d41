import { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BookReaderModal from "@/components/reader/BookReaderModal";
import { BOOKS_CATALOG, type BookData } from "@/data/booksData";
import { useKitMotion } from "@/components/kit/kitMotion";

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
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-copy-space-notepad-lemon-slices_23-2148705931.jpg",
    imageAlt: "Top view copy space notepad and lemon slices",
    href: "#gallery",
  },
  {
    title: "Letërsi për Fëmijë",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/hands-making-christmas-figures_23-2147722416.jpg",
    imageAlt: "Hands making christmas figures",
    href: "#gallery",
  },
  {
    title: "Shkencë & Digjital",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/drafting-stuff-around-notebook_23-2147823711.jpg",
    imageAlt: "Drafting stuff around notebook",
    href: "#gallery",
  },
  {
    title: "Letërsi Botërore",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/autumn-composition-with-textured-cup-book-windowsill_169016-46552.jpg",
    imageAlt: "Autumn composition with a textured cup and a book on the windowsill",
    href: "#gallery",
  },
  {
    title: "Poezi dhe Art",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/muffins-near-sprig-notebook_23-2147793016.jpg",
    imageAlt: "Muffins near sprig and notebook",
    href: "#gallery",
  },
  {
    title: "Biografi & Histori",
    date: "Lexim i Lirë • Pa Abonim",
    imageSrc: "https://img.b2bpic.net/free-photo/pile-tied-books_23-2147978238.jpg",
    imageAlt: "Pile of tied books",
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
    <h2 ref={ref} className="mt-[clamp(0.875rem,1.1vw,1.25rem)] flex flex-wrap justify-center gap-x-[0.3em] text-center text-[length:min(var(--text-h1),10vw)] leading-[1] uppercase tracking-[0.05em] font-serif">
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
  const [selectedBook, setSelectedBook] = useState<BookData | null>(null);
  const [isReaderOpen, setIsReaderOpen] = useState(false);

  const handleOpenBook = (book?: BookData | null) => {
    if (book) {
      setSelectedBook(book);
    } else {
      setSelectedBook(BOOKS_CATALOG[0]);
    }
    setIsReaderOpen(true);
  };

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
      className={cn("relative py-[var(--section-space)] bg-background text-foreground overflow-x-clip", className)}
    >
      {/* Background overlay if provided */}
      {bgImage && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-20">
          <img src={bgImage} alt="" className="size-full object-cover scale-105" />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-xs" />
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
            className="text-[length:var(--text-script)] leading-[0.9] text-accent [font-family:var(--font-accent)]"
          >
            {label.replace(/^\(\s*|\s*\)$/g, "")}
          </motion.p>
        )}

        <LetterTitle title={title} />
      </div>

      {/* Book Cards Grid in Capsule / Lustre styling */}
      <div className="relative z-10 mx-auto mt-[clamp(2.5rem,5vw,4.5rem)] grid w-[var(--container)] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => {
          const matchingBook =
            BOOKS_CATALOG.find(
              (b) => b.title.toLowerCase().trim() === item.title.toLowerCase().trim()
            ) || BOOKS_CATALOG[idx % BOOKS_CATALOG.length];

          return (
            <motion.div
              key={idx}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: EASE, delay: idx * 0.08 }}
              className="kit-card group relative flex flex-col overflow-hidden border border-border/40 p-5 shadow-lg transition-transform duration-500 hover:-translate-y-1"
            >
              <div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted cursor-pointer"
                onClick={() => handleOpenBook(matchingBook)}
              >
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt || item.title}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-background/85 backdrop-blur-md px-3 py-1 text-[length:var(--text-small)] font-mono text-foreground border border-border/30">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-accent text-accent-foreground px-2.5 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider shadow-sm">
                  Falas
                </span>
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                <div>
                  <h3
                    className="font-serif text-[length:var(--text-h3)] font-normal leading-[1.2] text-foreground group-hover:text-primary transition-colors cursor-pointer"
                    onClick={() => handleOpenBook(matchingBook)}
                  >
                    {item.title}
                  </h3>
                  {item.date && (
                    <p className="mt-1 text-[length:var(--text-small)] text-foreground/60">
                      {item.date}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenBook(matchingBook)}
                  className="btn-primary mt-2 w-full justify-between"
                >
                  <p className="btn-label">Lexo Librin Falas</p>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fullscreen Book Reader Modal */}
      <BookReaderModal
        isOpen={isReaderOpen}
        onClose={() => setIsReaderOpen(false)}
        book={selectedBook}
        onSelectBook={(newBook) => setSelectedBook(newBook)}
      />
    </section>
  );
};

export default GalleryArchTrack;
