import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";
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
  items?: Project[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Project[] = [
  {
    title: "Klasikët Shqiptarë",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/white-page-notebook-spiral-notepad-ampersand-symbol-pencil-dual-background_23-2147907139.jpg",
    imageAlt: "notebook and pencil on desk",
    href: "#gallery",
  },
  {
    title: "Letërsi për Fëmijë",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/kids-playing-with-play-dough_23-2149572102.jpg",
    imageAlt: "Kids playing with play dough",
    href: "#gallery",
  },
  {
    title: "Shkencë & Digjital",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/science-elements-lab-with-empty-notepad_23-2148697226.jpg",
    imageAlt: "Science elements in lab with empty notepad",
    href: "#gallery",
  },
  {
    title: "Letërsi Botërore",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/book-drink-near-scarf-leaves_23-2147885972.jpg",
    imageAlt: "Book and drink near scarf and leaves",
    href: "#gallery",
  },
  {
    title: "Poezi dhe Art",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-flower-press-with-book_23-2150443470.jpg",
    imageAlt: "Top view flower press with book",
    href: "#gallery",
  },
  {
    title: "Biografi & Histori",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/two-stacks-books-put-ground_23-2147663500.jpg",
    imageAlt: "Two stacks of books put on ground",
    href: "#gallery",
  },
];

const GalleryArchTrack = ({
  title = "Librat Tanë Digjitalë",
  label = "( 2026 )",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryArchTrackProps) => {
  const sliderItems: SpatialCardItem[] = items.map((item) => ({
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt ?? item.title,
    title: item.title,
    description: item.date,
    href: item.href,
  }));

  return (
    <section
      data-scene
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background text-foreground py-[var(--section-space)] overflow-hidden", className)}
    >
      <div className="w-[var(--container)] mx-auto">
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
    </section>
  );
};

export default GalleryArchTrack;