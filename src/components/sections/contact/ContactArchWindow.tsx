import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactData = { name: string; email: string; projectType: string; message: string };

type ContactArchWindowProps = {
  title?: string;
  description?: string;
  email?: string;
  projectTypes?: string[];
  fields?: { name?: string; email?: string; projectType?: string; message?: string };
  submitText?: string;
  successTitle?: string;
  successDescription?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: ContactData) => void;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

const ContactArchWindow = ({
  title = "Na Kontaktoni për Çdo Pyetje",
  description = "Keni pyetje apo sugjerime për librat e rinj falas në bibliotekën tonë digjitale? Dërgoni një mesazh dhe ne do t'ju përgjigjemi.",
  email,
  projectTypes = [
    "Letërsi Shqipe",
    "Letërsi e Huaj",
    "Librat për Fëmijë",
    "Sugjerim Libri"
  ],
  fields,
  submitText = "Dërgo Mesazhin",
  successTitle = "Mesazhi u dërgua me sukses",
  successDescription = "Faleminderit! Do t'ju përgjigjemi sa më shpejt të jetë e mundur.",
  sendingText = "Duke dërguar...",
  errorText = "Mesazhi nuk u dërgua, provoni përsëri",
  onSubmit,
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: ContactArchWindowProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const form = useSiteForm((data) =>
    onSubmit?.({
      name: data.name ?? "",
      email: data.email ?? "",
      projectType: data.projectType ?? "",
      message: data.message ?? "",
    })
  );

  const labels = {
    name: "Emri dhe Mbiemri",
    email: "Adresa Email",
    projectType: "Kategoria ose Zhanri",
    message: "Mesazhi juaj",
    ...fields,
  };

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.slow, ease: EASE, delay },
  });

  const fieldStyle = "w-full border-0 border-b border-foreground/30 bg-transparent py-3 text-[length:var(--text-body-lg)] leading-[1.4] text-foreground outline-none transition-colors duration-300 placeholder:text-foreground/30 focus:border-foreground";

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-transparent overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)] grid grid-cols-1 gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-2 lg:items-start">
        {/* Left Column: Heading & Information */}
        <div className="flex flex-col">
          <motion.div {...fade(0)}>
            <svg aria-hidden="true" width="9" height="9" viewBox="0 0 8 8" fill="none" className="text-foreground">
              <circle cx="4" cy="4" r="3" fill="currentColor" />
            </svg>
          </motion.div>

          <motion.h2
            {...fade(0.05)}
            className="mt-[clamp(0.875rem,1.1vw,1.25rem)] text-balance text-[length:min(var(--text-h1),8vw)] uppercase leading-[1.12] tracking-[0.03em] font-serif text-foreground"
          >
            {title}
          </motion.h2>

          {description && (
            <motion.p {...fade(0.12)} className="mt-4 max-w-[32em] text-[length:var(--text-body-lg)] leading-[1.5] text-foreground/75">
              {description}
            </motion.p>
          )}

          {email && (
            <motion.div {...fade(0.18)} className="mt-6">
              <p className="text-[length:var(--text-small)] font-mono text-foreground/50 uppercase">Email direkte</p>
              <a href={`mailto:${email}`} className="btn-link mt-1 text-[length:var(--text-h3)]">
                {email}
              </a>
            </motion.div>
          )}

          {imageSrc && (
            <motion.div {...fade(0.25)} className="mt-8 aspect-[4/3] w-full max-w-[24rem] overflow-hidden rounded-[var(--radius-card)] border border-border/40 shadow-lg">
              <img src={imageSrc} alt={imageAlt} className="size-full object-cover" />
            </motion.div>
          )}
        </div>

        {/* Right Column: Contact Form */}
        <div className="kit-card relative p-[clamp(1.5rem,3vw,3rem)] border border-border/40 shadow-xl">
          {form.sent ? (
            <div role="status" className="flex min-h-[18rem] flex-col justify-center gap-3 text-center">
              <h3 className="text-[length:var(--text-h2)] font-serif leading-[1.1] text-foreground">{successTitle}</h3>
              <p className="text-[length:var(--text-body)] leading-[1.5] text-foreground/70">{successDescription}</p>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="flex flex-col gap-6">
              {form.honeypot}

              <label htmlFor={`${uid}-name`} className="flex min-w-0 flex-col gap-1">
                <p className="text-[length:var(--text-small)] font-mono uppercase text-foreground/85">{labels.name}</p>
                <input id={`${uid}-name`} required name="name" autoComplete="name" className={fieldStyle} />
              </label>

              <label htmlFor={`${uid}-email`} className="flex min-w-0 flex-col gap-1">
                <p className="text-[length:var(--text-small)] font-mono uppercase text-foreground/85">{labels.email}</p>
                <input id={`${uid}-email`} required type="email" name="email" autoComplete="email" className={fieldStyle} />
              </label>

              {projectTypes.length > 0 && (
                <label htmlFor={`${uid}-projectType`} className="flex min-w-0 flex-col gap-1">
                  <p className="text-[length:var(--text-small)] font-mono uppercase text-foreground/85">{labels.projectType}</p>
                  <select id={`${uid}-projectType`} name="projectType" defaultValue={projectTypes[0]} className={cn(fieldStyle, "cursor-pointer appearance-none")}>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-card text-card-foreground">
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label htmlFor={`${uid}-message`} className="flex min-w-0 flex-col gap-1">
                <p className="text-[length:var(--text-small)] font-mono uppercase text-foreground/85">{labels.message}</p>
                <textarea id={`${uid}-message`} required name="message" rows={3} className={cn(fieldStyle, "resize-none")} />
              </label>

              <div className="mt-2 flex flex-col items-start gap-2">
                {form.failed && (
                  <p className="text-[length:var(--text-small)] text-destructive">{errorText}</p>
                )}
                <button type="submit" disabled={form.sending} aria-live="polite" className="btn-primary w-full justify-between">
                  <p className="btn-label">{form.sending ? sendingText : submitText}</p>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactArchWindow;
