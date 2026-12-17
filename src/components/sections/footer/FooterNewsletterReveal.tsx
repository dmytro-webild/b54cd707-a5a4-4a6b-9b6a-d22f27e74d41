import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ExternalLink } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import QrCodeCard from "@/components/ui/QrCodeCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type LinkItem = { text: string; href: string };
type SocialItem = { text: string; href: string };

type FooterNewsletterRevealProps = {
  brand?: string;
  logoSrc?: string;
  socials?: SocialItem[];
  message?: string;
  messageMuted?: string;
  email?: string;
  newsletterTitle?: string;
  newsletterDescription?: string;
  submitText?: string;
  links?: LinkItem[];
  copyright?: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const FooterNewsletterReveal = ({
  brand = "Biblioteka Abdyl Bajraktari",
  socials = [],
  message = "Keni pyetje apo sugjerime për librat tanë digjitalë?",
  email = "",
  newsletterTitle = "Njoftohuni për librat e rinj",
  messageMuted,
  newsletterDescription = "Merrni njoftime me email për titujt e rinj që shtohen në bibliotekën tonë.",
  submitText = "Njoftohu",
  links = [],
  copyright = "© 2026 Biblioteka Digjitale Abdyl Bajraktari. Të gjitha të drejtat e rezervuara.",
  emailPlaceholder = "Adresa email",
  successText = "Faleminderit, u regjistruat për njoftime!",
  sendingText = "Duke u dërguar...",
  errorText = "Diçka shkoi gabim, ju lutemi provoni përsëri.",
  ariaLabel = "Footer",
  className,
}: FooterNewsletterRevealProps) => {
  const form = useSiteForm();
  const reduce = useReducedMotion();
  const { ease } = useKitMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["8vw", "-8vw"]);

  const words = brand.split(/\s+/).filter(Boolean);
  const fit = Math.max(brand.length, 5) * 0.66;

  return (
    <section
      ref={ref}
      aria-label={ariaLabel}
      className={cn("relative overflow-x-clip pb-[clamp(1.25rem,2vw,2rem)] pt-[var(--section-space)] text-foreground bg-transparent", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-[clamp(2.5rem,4vw,3.5rem)] lg:grid-cols-12 lg:items-start">
          {/* Newsletter / Contact Left Column */}
          <div className="flex flex-col lg:col-span-4">
            {newsletterTitle && (
              <p className="[font-family:var(--font-accent)] text-[length:var(--text-script)] leading-[1.3] text-accent">
                {newsletterTitle}
              </p>
            )}
            {newsletterDescription && (
              <p className="mt-[0.75rem] max-w-[24rem] text-balance text-[length:var(--text-body)] font-light leading-[1.6] text-foreground/75">
                {newsletterDescription}
              </p>
            )}

            <form onSubmit={form.onSubmit} className="mt-[1.5rem] flex max-w-[26rem] flex-col gap-3">
              {form.honeypot}
              <div className="flex items-center gap-[1rem] border-b border-foreground/30 pb-[0.5rem]">
                <input
                  type="email"
                  name="email"
                  required
                  aria-label={emailPlaceholder}
                  placeholder={emailPlaceholder}
                  className="min-w-0 flex-1 bg-transparent py-[0.5rem] text-[length:var(--text-body)] font-light text-foreground placeholder:text-foreground/50 focus:outline-none"
                />
                <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-link shrink-0 whitespace-nowrap text-foreground">
                  <p className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                </button>
              </div>
              {form.sent && (
                <p role="status" className="text-[length:var(--text-small)] text-accent">{successText}</p>
              )}
            </form>
          </div>

          {/* Links & Socials Middle Column */}
          <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-[2rem] sm:grid-cols-3 lg:col-span-4">
            {links.length > 0 && (
              <div className="flex min-w-0 flex-col gap-[0.75rem]">
                <p className="kit-label text-foreground/50">Lidhjet</p>
                <ul className="flex flex-col gap-[0.5rem]">
                  {links.map((link, j) => (
                    <li key={`${j}-${link.text}`}>
                      <a href={link.href} className="text-[length:var(--text-body)] font-light leading-[1.4] text-foreground transition-opacity duration-500 hover:opacity-60">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {socials.length > 0 && (
              <div className="flex min-w-0 flex-col gap-[0.75rem]">
                <p className="kit-label text-foreground/50">Rrjetet Sociale</p>
                <ul className="flex flex-col gap-[0.5rem]">
                  {socials.map((soc, j) => (
                    <li key={`${j}-${soc.text}`}>
                      <a href={soc.href} className="text-[length:var(--text-body)] font-light leading-[1.4] text-foreground transition-opacity duration-500 hover:opacity-60">
                        {soc.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {email && (
              <div className="flex min-w-0 flex-col gap-[0.75rem] col-span-2 sm:col-span-1">
                <p className="kit-label text-foreground/50">Email</p>
                <a href={`mailto:${email}`} className="text-[length:var(--text-small)] font-light leading-[1.4] text-foreground [overflow-wrap:anywhere] hover:opacity-60">
                  {email}
                </a>
              </div>
            )}
          </div>

          {/* QR Code Right Column */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-3">
            <QrCodeCard url="https://biblioteka-3ddd.netlify.app/" className="w-full max-w-sm" />
            <a
              href="https://biblioteka-3ddd.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-card/80 px-4 py-2 text-[length:var(--text-small)] font-mono text-amber-300 hover:text-amber-200 hover:border-amber-500/60 hover:bg-card transition-all duration-300 shadow-md backdrop-blur-sm"
            >
              <ExternalLink className="size-4 text-amber-400" />
              <span>https://biblioteka-3ddd.netlify.app/</span>
            </a>
          </div>
        </div>

        {/* Separator Line */}
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
          className="mt-[clamp(3rem,6vw,5rem)] h-px w-full origin-center bg-foreground/20"
        />

        {/* Giant Brand Wordmark */}
        <div className="relative mt-[clamp(2rem,4vw,3.5rem)] [container-type:inline-size]">
          {message && (
            <motion.p
              aria-hidden="true"
              style={reduce ? undefined : { x: drift }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-script text-[length:24cqw] leading-none text-accent/15 will-change-transform select-none"
            >
              {message}
            </motion.p>
          )}

          <motion.div
            initial={reduce ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, margin: "" }}
            style={{ fontSize: `calc(100cqw / ${fit})` }}
            className="relative flex justify-center whitespace-nowrap font-serif leading-[1.12] uppercase"
          >
            <p className="sr-only">{brand}</p>
            {words.map((word, i) => (
              <div key={i} aria-hidden="true" className="-mb-[0.12em] -mt-[0.14em] overflow-hidden pb-[0.12em] pt-[0.14em] [&:not(:last-child)]:mr-[0.25em]">
                <motion.p variants={{ hidden: { y: "105%" }, shown: { y: "0%", transition: { duration: 1.3, ease, delay: 0.1 + i * 0.08 } } }} className="inline-block">
                  {word}
                </motion.p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-col gap-[0.75rem] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[length:var(--text-small)] font-light text-foreground/80">{copyright}</p>
          {messageMuted && <p className="text-[length:var(--text-small)] font-light text-foreground/80">{messageMuted}</p>}
        </div>
      </div>
    </section>
  );
};

export default FooterNewsletterReveal;
