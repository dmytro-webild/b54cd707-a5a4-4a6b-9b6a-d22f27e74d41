import { useEffect, useState, useCallback } from "react";
import { BOOKS_CATALOG, type BookData } from "@/data/booksData";
import {
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Bookmark,
  Sun,
  Moon,
  Type,
  Library,
  Check,
} from "lucide-react";

export type BookReaderModalProps = {
  isOpen: boolean;
  onClose: () => void;
  book: BookData | null;
  onSelectBook?: (book: BookData) => void;
};

export default function BookReaderModal({
  isOpen,
  onClose,
  book,
  onSelectBook,
}: BookReaderModalProps) {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [themeMode, setThemeMode] = useState<"sepia" | "dark" | "light">("sepia");
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg" | "xl">("base");
  const [bookmarked, setBookmarked] = useState(false);
  const [showCatalog, setShowCatalog] = useState(false);

  // Reset page position when book changes
  useEffect(() => {
    setCurrentChapterIndex(0);
    setCurrentPageIndex(0);
    setBookmarked(false);
  }, [book?.id]);

  const currentChapter = book?.chapters[currentChapterIndex] || book?.chapters[0];
  const totalChapters = book?.chapters.length || 0;

  const handleNextPage = useCallback(() => {
    if (!currentChapter || !book) return;
    if (currentPageIndex < currentChapter.content.length - 1) {
      setCurrentPageIndex((prev) => prev + 1);
    } else if (currentChapterIndex < totalChapters - 1) {
      setCurrentChapterIndex((prev) => prev + 1);
      setCurrentPageIndex(0);
    }
  }, [currentChapter, currentPageIndex, currentChapterIndex, totalChapters, book]);

  const handlePrevPage = useCallback(() => {
    if (!book) return;
    if (currentPageIndex > 0) {
      setCurrentPageIndex((prev) => prev - 1);
    } else if (currentChapterIndex > 0) {
      const prevChapter = book.chapters[currentChapterIndex - 1];
      setCurrentChapterIndex((prev) => prev - 1);
      setCurrentPageIndex(prevChapter.content.length - 1);
    }
  }, [currentPageIndex, currentChapterIndex, book]);

  // Handle ESC key and arrows to navigate
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrevPage();
      if (e.key === "ArrowRight") handleNextPage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrevPage, handleNextPage]);

  if (!isOpen || !book || !currentChapter) return null;

  const getThemeStyles = () => {
    switch (themeMode) {
      case "dark":
        return {
          bg: "bg-[var(--background)]",
          cardBg: "bg-[var(--card)]",
          text: "text-[var(--foreground)]",
          subtext: "text-[var(--muted-foreground)]",
          border: "border-[var(--border)]",
          accent: "text-[var(--primary)]",
          accentBg: "bg-[var(--tint-1)]",
          paperBg: "bg-[var(--tint-3)] text-[var(--foreground)] border-[var(--border)]",
        };
      case "light":
        return {
          bg: "bg-[#f8f6f0]",
          cardBg: "bg-[#ffffff]",
          text: "text-[#1c110c]",
          subtext: "text-[#6b5c54]",
          border: "border-[#e6ccb2]",
          accent: "text-[#8c5221]",
          accentBg: "bg-[#8c5221]/10",
          paperBg: "bg-[#ffffff] text-[#1c110c] border-[#e6ccb2]",
        };
      case "sepia":
      default:
        return {
          bg: "bg-[#251b17]",
          cardBg: "bg-[#33221c]",
          text: "text-[#f5ebe6]",
          subtext: "text-[#cbb8a9]",
          border: "border-[#4c362d]",
          accent: "text-[#d4a373]",
          accentBg: "bg-[#d4a373]/20",
          paperBg: "bg-[#f4ecd8] text-[#2c221e] border-[#d8cbb5]",
        };
    }
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case "sm":
        return "text-base sm:text-lg leading-relaxed";
      case "lg":
        return "text-xl sm:text-2xl leading-loose";
      case "xl":
        return "text-2xl sm:text-3xl leading-loose";
      case "base":
      default:
        return "text-lg sm:text-xl leading-relaxed";
    }
  };

  const styles = getThemeStyles();
  const progressPercent = Math.round(
    (((currentChapterIndex * 10 + (currentPageIndex + 1)) / (totalChapters * 10)) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className={`relative flex flex-col w-full max-w-5xl h-[92vh] max-h-[850px] rounded-[var(--radius-card)] ${styles.bg} ${styles.text} shadow-[0_35px_90px_rgba(0,0,0,0.85)] overflow-hidden border border-amber-500/30`}
      >
        {/* Top Navigation Bar */}
        <div className={`flex items-center justify-between px-4 sm:px-6 py-3 border-b ${styles.border} ${styles.cardBg} shrink-0`}>
          <div className="flex items-center gap-3 truncate pr-2">
            <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[var(--primary)]/20 text-[var(--primary)]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="truncate">
              <div className="flex items-center gap-2">
                <span className="inline-block text-[10px] [font-family:var(--font-label)] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] font-bold">
                  Lexim i Lirë • Pa Abonim
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-medium [font-family:var(--font-heading)] truncate leading-tight tracking-[var(--heading-tracking)] mt-0.5">
                {book.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Quick Catalog Toggle */}
            <button
              type="button"
              onClick={() => setShowCatalog(!showCatalog)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-button)] text-xs [font-family:var(--font-label)] transition-all ${
                showCatalog ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-bold" : `${styles.accentBg} ${styles.accent} hover:opacity-80`
              }`}
              title="Katalogu i Librave"
            >
              <Library className="w-4 h-4" />
              <span className="hidden md:inline">Të gjithë librat</span>
            </button>

            {/* Font Size Selector */}
            <div className={`hidden sm:flex items-center gap-1 p-1 rounded-[var(--radius-button)] border ${styles.border}`}>
              <button
                type="button"
                onClick={() => setFontSize("sm")}
                className={`w-7 h-7 flex items-center justify-center rounded-md text-xs [font-family:var(--font-label)] font-bold transition-colors ${
                  fontSize === "sm" ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "hover:bg-[var(--primary)]/10"
                }`}
                title="Tekst më i vogël"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSize("base")}
                className={`w-7 h-7 flex items-center justify-center rounded-md text-xs [font-family:var(--font-label)] font-bold transition-colors ${
                  fontSize === "base" ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "hover:bg-[var(--primary)]/10"
                }`}
                title="Tekst standard"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontSize("lg")}
                className={`w-7 h-7 flex items-center justify-center rounded-md text-xs [font-family:var(--font-label)] font-bold transition-colors ${
                  fontSize === "lg" ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "hover:bg-[var(--primary)]/10"
                }`}
                title="Tekst më i madh"
              >
                A+
              </button>
            </div>

            {/* Theme Toggle */}
            <div className={`flex items-center gap-1 p-1 rounded-[var(--radius-button)] border ${styles.border}`}>
              <button
                type="button"
                onClick={() => setThemeMode("sepia")}
                className={`w-7 h-7 flex items-center justify-center rounded-md text-xs font-bold transition-colors ${
                  themeMode === "sepia" ? "bg-[#f4ecd8] text-[#2c221e]" : "hover:bg-[var(--primary)]/10"
                }`}
                title="Sfond Sepia (Klasik)"
              >
                <Type className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("dark")}
                className={`w-7 h-7 flex items-center justify-center rounded-md text-xs transition-colors ${
                  themeMode === "dark" ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "hover:bg-[var(--primary)]/10"
                }`}
                title="Mënyra e errët (Natë)"
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("light")}
                className={`w-7 h-7 flex items-center justify-center rounded-md text-xs transition-colors ${
                  themeMode === "light" ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "hover:bg-[var(--primary)]/10"
                }`}
                title="Mënyra e dritës (Ditë)"
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bookmark */}
            <button
              type="button"
              onClick={() => setBookmarked(!bookmarked)}
              className={`p-2 rounded-[var(--radius-button)] transition-colors border ${styles.border} ${
                bookmarked ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : "hover:bg-[var(--primary)]/10"
              }`}
              title={bookmarked ? "Shenja u vendos!" : "Vendos shenjë te kjo faqe"}
            >
              <Bookmark className="w-4 h-4" />
            </button>

            {/* Close Modal */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-[var(--radius-button)] bg-destructive/15 text-destructive hover:bg-destructive hover:text-white transition-colors"
              title="Mbyll lexuesin (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content Body */}
        <div className="relative flex flex-1 overflow-hidden">
          {/* Catalog Switcher Sidebar Overlay */}
          {showCatalog && (
            <div className={`absolute inset-y-0 left-0 z-20 w-full sm:w-80 border-r ${styles.border} ${styles.cardBg} flex flex-col p-4 shadow-xl animate-in slide-in-from-left duration-200`}>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/40">
                <h3 className="font-bold text-xs uppercase tracking-wider [font-family:var(--font-label)] text-[var(--primary)]">
                  Zgjidh një Libër Tjetër
                </h3>
                <button
                  type="button"
                  onClick={() => setShowCatalog(false)}
                  className="p-1 rounded-md hover:bg-muted"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {BOOKS_CATALOG.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (onSelectBook) onSelectBook(item);
                      setShowCatalog(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-[var(--radius-button)] transition-all flex items-center gap-3 border ${
                      item.id === book.id
                        ? "border-[var(--primary)] bg-[var(--primary)]/15 font-semibold"
                        : `${styles.border} hover:bg-[var(--primary)]/10`
                    }`}
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      className="w-10 h-14 object-cover rounded-md shrink-0 shadow-xs"
                    />
                    <div className="truncate">
                      <h4 className="text-sm [font-family:var(--font-heading)] font-medium leading-tight truncate">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[var(--muted-foreground)] truncate mt-0.5 [font-family:var(--font-body)]">
                        {item.author}
                      </p>
                      <span className="text-[10px] text-[var(--primary)] [font-family:var(--font-label)] mt-1 inline-block font-bold">
                        Lexo tani →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Left Sidebar: Table of Contents & Info */}
          <div className={`hidden lg:flex flex-col w-72 p-5 border-r ${styles.border} ${styles.cardBg} shrink-0 space-y-5 overflow-y-auto`}>
            {/* Book Cover & Author */}
            <div className="text-center space-y-3">
              <div className="relative mx-auto w-32 aspect-[3/4] rounded-[var(--radius-button)] overflow-hidden shadow-md border border-border/40">
                <img
                  src={book.imageSrc}
                  alt={book.imageAlt ?? book.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-xs [font-family:var(--font-label)] text-[var(--primary)] uppercase tracking-wider font-medium">
                  {book.genre}
                </span>
                <h3 className="text-xl font-medium [font-family:var(--font-heading)] tracking-[var(--heading-tracking)] mt-0.5">{book.title}</h3>
                <p className="text-xs text-[var(--muted-foreground)] [font-family:var(--font-body)] mt-1">{book.author}</p>
              </div>
            </div>

            {/* Chapters list */}
            <div className="space-y-2 pt-2 border-t border-border/40">
              <h4 className="text-xs [font-family:var(--font-label)] uppercase tracking-wider text-[var(--muted-foreground)] mb-3">
                Përmbajtja e Librit
              </h4>
              <div className="space-y-1">
                {book.chapters.map((chap, idx) => (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => {
                      setCurrentChapterIndex(idx);
                      setCurrentPageIndex(0);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-[var(--radius-button)] text-xs [font-family:var(--font-body)] transition-colors flex items-center justify-between ${
                      idx === currentChapterIndex
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold shadow-xs"
                        : "hover:bg-[var(--primary)]/10 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span className="truncate pr-2">{chap.title}</span>
                    {idx === currentChapterIndex && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Book Badge */}
            <div className="mt-auto pt-4 border-t border-border/40 text-center">
              <div className="p-3 rounded-[var(--radius-button)] bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-xs text-[var(--primary)] space-y-1">
                <div className="font-bold [font-family:var(--font-label)] uppercase tracking-wide">Akses i Lirë Digjital</div>
                <div className="text-[11px] opacity-90 [font-family:var(--font-body)]">Lexo falas në shfletues pa abonim</div>
              </div>
            </div>
          </div>

          {/* Center Book Page Reading Canvas */}
          <div className="flex-1 flex flex-col overflow-hidden p-3 sm:p-6 md:p-8">
            {/* Book Page Card */}
            <div
              className={`flex-1 flex flex-col rounded-[var(--radius-card)] p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border ${styles.paperBg} overflow-y-auto transition-colors duration-200 relative`}
            >
              {/* Chapter Header */}
              <div className="pb-4 mb-6 border-b border-current/15 text-center">
                <span className="text-xs [font-family:var(--font-label)] uppercase tracking-widest opacity-60">
                  {currentChapter.subtitle || `Kapitulli ${currentChapterIndex + 1}`}
                </span>
                <h3 className="text-2xl sm:text-3xl font-medium [font-family:var(--font-heading)] mt-1 tracking-[var(--heading-tracking)]">
                  {currentChapter.title}
                </h3>
              </div>

              {/* Chapter Content / Paragraph */}
              <div className={`flex-1 [font-family:var(--font-body)] ${getFontSizeClass()} space-y-4 max-w-2xl mx-auto w-full`}>
                <p className="first-letter:float-left first-letter:text-5xl sm:first-letter:text-6xl first-letter:font-[family-name:var(--font-heading)] first-letter:mr-3.5 first-letter:text-[var(--primary)] first-letter:leading-none">
                  {currentChapter.content[currentPageIndex]}
                </p>

                {currentChapter.content.length > 1 && (
                  <div className="text-xs [font-family:var(--font-label)] opacity-50 text-right pt-2">
                    — Faqja {currentPageIndex + 1} nga {currentChapter.content.length} e kapitullit —
                  </div>
                )}
              </div>

              {/* Chapter navigation dots */}
              <div className="flex justify-center items-center gap-1.5 pt-6 mt-4 border-t border-current/15">
                {currentChapter.content.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentPageIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === currentPageIndex
                        ? "w-6 bg-[var(--primary)]"
                        : "w-2 bg-current/30 hover:bg-current/50"
                    }`}
                    title={`Shko te faqa ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation Bar */}
        <div className={`flex items-center justify-between px-4 sm:px-6 py-3 border-t ${styles.border} ${styles.cardBg} shrink-0`}>
          <button
            type="button"
            onClick={handlePrevPage}
            disabled={currentChapterIndex === 0 && currentPageIndex === 0}
            className={`btn-secondary min-h-[2.4rem] px-4 py-2 text-xs sm:text-sm flex items-center justify-center ${
              currentChapterIndex === 0 && currentPageIndex === 0
                ? "opacity-40 cursor-not-allowed"
                : "hover:scale-105"
            }`}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            <span className="btn-label">Faqja Mëparshme</span>
          </button>

          {/* Reading Progress Indicator */}
          <div className="hidden sm:flex flex-col items-center gap-1">
            <span className="text-xs [font-family:var(--font-label)] text-[var(--muted-foreground)]">
              Kapitulli {currentChapterIndex + 1} nga {totalChapters} • {progressPercent}% i lexuar
            </span>
            <div className="w-36 h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-[var(--primary)] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleNextPage}
            disabled={
              currentChapterIndex === totalChapters - 1 &&
              currentPageIndex === currentChapter.content.length - 1
            }
            className={`btn-primary min-h-[2.4rem] px-4 py-2 text-xs sm:text-sm flex items-center justify-center ${
              currentChapterIndex === totalChapters - 1 &&
              currentPageIndex === currentChapter.content.length - 1
                ? "opacity-40 cursor-not-allowed"
                : "hover:scale-105"
            }`}
          >
            <span className="btn-label">Faqja Tjetër</span>
            <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
