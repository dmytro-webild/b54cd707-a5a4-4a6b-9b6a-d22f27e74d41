import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";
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
    imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-blank-notepad-light-green-background_23-2148224214.jpg",
    imageAlt: "Flat lay blank notepad on light green background",
    href: "#gallery",
  },
  {
    title: "Letërsi për Fëmijë",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/elevated-view-woman-hand-holding-clay-table_23-2148193693.jpg",
    imageAlt: "Elevated view of woman hand holding clay on table",
    href: "#gallery",
  },
  {
    title: "Shkencë & Digjital",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/blank-notepad-yellow-background-work-creativity-concept_169016-27213.jpg",
    imageAlt: "Blank notepad on yellow background work and creativity concept",
    href: "#gallery",
  },
  {
    title: "Letërsi Botërore",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/orange-juice-with-fruit-slices-spices-white-table_114579-26349.jpg",
    imageAlt: "Orange juice with fruit slices and spices on white table.",
    href: "#gallery",
  },
  {
    title: "Poezi dhe Art",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/flower-composition-notebook_23-2147759275.jpg",
    imageAlt: "Flower composition on notebook",
    href: "#gallery",
  },
  {
    title: "Biografi & Histori",
    date: "_2026",
    imageSrc: "https://img.b2bpic.net/free-photo/book-concept-with-space-middle_23-2147690486.jpg",
    imageAlt: "Book concept with space in middle",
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
  const carouselItems: LiquidGlassItem[] = items.map((item) => ({
    image: item.imageSrc,
    title: item.title,
    subtitle: item.date,
    alt: item.imageAlt ?? item.title,
    href: item.href,
  }));

  return (
    <section
      data-scene
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background text-foreground py-[var(--section-space)]", className)}
    >
      <div className="w-[min(100vw-2*var(--gutter),var(--max-w))] mx-auto">
        <div className="mb-[clamp(1.5rem,3vw,3rem)] flex flex-col-reverse items-start gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <h2 className="text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
            {title}
          </h2>
          {label && (
            <p className="flex shrink-0 items-center gap-2 whitespace-nowrap lg:pb-[0.6em] text-[length:var(--text-small)] font-medium leading-none text-muted-foreground before:h-3 before:w-2.5 before:shrink-0 before:rounded-t-full before:bg-tint-3 before:content-['']">
              {label.replace(/^\(\s*|\s*\)$/g, "")}
            </p>
          )}
        </div>

        <LiquidGlassCarousel items={carouselItems} />
      </div>
    </section>
  );
};

export default GalleryArchTrack;
