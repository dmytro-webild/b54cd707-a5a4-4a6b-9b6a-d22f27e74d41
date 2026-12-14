import { useState } from "react";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";
import BookReaderModal from "@/components/reader/BookReaderModal";
import { BOOKS_CATALOG, type BookData } from "@/data/booksData";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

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
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/business-card-notebook-coffee-cup-near-case-glasses_23-2148128517.jpg",
    imageAlt: "Business card on notebook and coffee cup near case and glasses",
    href: "#gallery",
  },
  {
    title: "Letërsi për Fëmijë",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/kids-playing-with-play-dough_23-2149572113.jpg",
    imageAlt: "Kids playing with play dough",
    href: "#gallery",
  },
  {
    title: "Shkencë & Digjital",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-female-chemist-white-suit-front-table-holding-notepad_140725-19329.jpg",
    imageAlt: "Front view of young female chemist in white suit in front of table holding notepad",
    href: "#gallery",
  },
  {
    title: "Letërsi Botërore",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/books-blue-candle-coffee-glasses_23-2147617679.jpg",
    imageAlt: "Books, blue candle, coffee and glasses",
    href: "#gallery",
  },
  {
    title: "Poezi dhe Art",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-pressed-flowers_23-2150306310.jpg",
    imageAlt: "Top view of pressed flowers",
    href: "#gallery",
  },
  {
    title: "Biografi & Histori",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/literature-concept-with-reading-glasses_23-2147690497.jpg",
    imageAlt: "Literature concept with reading glasses",
    href: "#gallery",
  },
];

const GalleryArchTrack = ({
  title = "Librat Tanë Digjitalë",
  label = "( 2026 )",
  bgImage,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryArchTrackProps) => {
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

  const sliderItems: SpatialCardItem[] = items.map((item, idx) => {
    // Find matching book data or fallback by index
    const matchingBook =
      BOOKS_CATALOG.find(
        (b) => b.title.toLowerCase().trim() === item.title.toLowerCase().trim()
      ) || BOOKS_CATALOG[idx % BOOKS_CATALOG.length];

    return {
      imageSrc: item.imageSrc,
      imageAlt: item.imageAlt ?? item.title,
      title: item.title,
      description: item.date,
      href: item.href,
      bookData: matchingBook,
      onRead: () => handleOpenBook(matchingBook),
    };
  });

  return (
    <section
      data-scene
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background text-foreground py-[var(--section-space)] overflow-hidden", className)}
    >
      {bgImage && (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={bgImage}
            alt="Bibliotekë e madhe"
            className="h-full w-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2b1b17]/90 via-[#2b1b17]/75 to-[#2b1b17]/95 backdrop-blur-[2px]" />
        </div>
      )}
      <div className="relative z-10 w-[var(--container)] mx-auto">
        <div className="mb-[clamp(2rem,4vw,3.5rem)] flex flex-col-reverse items-start gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <h2 className="text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
            {title}
          </h2>
          {label && (
            <p className="flex shrink-0 items-center gap-2 whitespace-nowrap lg:pb-[0.6em] text-[length:var(--text-small)] font-medium leading-none text-muted-foreground before:h-3 before:w-2.5 before:shrink-0 before:rounded-t-full before:bg-tint-3 before:content-['']">
              {label.replace(/^\(\s*|\s*\)$/g, "")}
            </p>
          )}
        </div>

        <SpatialCardSlider
          items={sliderItems}
          prevLabel="Mëparshme"
          nextLabel="Tjetra"
          ariaLabel={title}
        />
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