import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutBlurStatementVideoProps = {
  title?: string;
  curveText?: string;
  curveLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  playLabel?: string;
  pauseLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const AboutBlurStatementVideo = ({
  title = "Biblioteka Digjitale Abdyl Bajraktari ofron akses të plotë dhe të lirë në çdo libër — pa asnjë kusht apo abonim.",
  curveText,
  curveLabel = "Qasje e Lirë në Librari",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NR8KsG4i0c21TU53TWGD4EuYYQ/uploaded-1797205301608-1kiinjgr.jpg",
  imageAlt = "Bibliotekë e madhe me rafte druri",
  videoSrc,
  playLabel = "Luaj videon",
  pauseLabel = "Pusho videon",
  ariaLabel,
  className,
}: AboutBlurStatementVideoProps) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start end", "end start"] });
  const yDrift = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const scriptText = curveLabel || curveText || "Lexim i Lirë & Pa Abonim";

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-hidden py-[var(--section-space)] text-foreground bg-transparent", className)}
    >
      {/* Background script accent */}
      <p aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*1.9)] leading-none text-accent/10 [font-family:var(--font-accent)] select-none">
        {scriptText}
      </p>

      <div className="relative mx-auto w-[var(--container)]">
        {/* Script Title Line */}
        {scriptText && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.slow, ease: [0.19, 1, 0.22, 1] }}
            className="mb-4"
          >
            <p className="text-[length:var(--text-script)] leading-[1.25] text-accent [font-family:var(--font-accent)]">
              {scriptText}
            </p>
          </motion.div>
        )}

        {/* Big Typography Stack */}
        <div ref={stackRef} className="relative z-10 mb-12">
          <h2 className="text-[length:min(7vw,4rem)] font-serif leading-[1.05] tracking-[var(--heading-tracking)] text-foreground max-w-[32ch]">
            {title}
          </h2>
        </div>

        {/* Central Media Frame (Photo / Video in Capsule / Rounded Frame) */}
        <div className="relative z-10 mx-auto aspect-[16/9] max-w-[56rem] overflow-hidden rounded-[var(--radius-card)] border border-border/40 shadow-2xl bg-card">
          {videoSrc ? (
            <div className="relative size-full cursor-pointer" onClick={toggle}>
              <video
                ref={videoRef}
                src={videoSrc}
                poster={imageSrc}
                muted
                loop
                playsInline
                aria-label={imageAlt}
                className="size-full object-cover"
              />
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? pauseLabel : playLabel}
                className={cn(
                  "absolute left-1/2 top-1/2 flex size-[4.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground text-background shadow-2xl transition-transform duration-300 hover:scale-110",
                  playing ? "opacity-0 hover:opacity-100" : "opacity-100"
                )}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 size-7 fill-current">
                  {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4.5v15l12.5-7.5z" />}
                </svg>
              </button>
            </div>
          ) : (
            <motion.div style={{ y: reduce ? 0 : yDrift }} className="size-full">
              <Media
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutBlurStatementVideo;
