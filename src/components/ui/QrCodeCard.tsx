import { useMemo, useState } from "react";
import { QrCode, Copy, Check, ExternalLink, Download } from "lucide-react";
import { generateQRCodeMatrix } from "@/utils/qrCode";

type QrCodeCardProps = {
  url?: string;
  title?: string;
  subtitle?: string;
  className?: string;
};

export default function QrCodeCard({
  url = "https://biblioteka-3ddd.netlify.app/",
  title = "Biblioteka Digjitale 3D",
  subtitle = "Skanoni me telefon për ta hapur menjëherë",
  className = "",
}: QrCodeCardProps) {
  const [copied, setCopied] = useState(false);

  const matrix = useMemo(() => {
    try {
      return generateQRCodeMatrix(url);
    } catch {
      return [];
    }
  }, [url]);

  const size = matrix.length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownload = () => {
    if (!size) return;
    const canvas = document.createElement("canvas");
    const scale = 12;
    const padding = 24;
    canvas.width = size * scale + padding * 2;
    canvas.height = size * scale + padding * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0f172a";
    matrix.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell) {
          ctx.fillRect(padding + c * scale, padding + r * scale, scale, scale);
        }
      });
    });

    const link = document.createElement("a");
    link.download = "qr-biblioteka-digjitale.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div
      className={`kit-card group relative flex flex-col items-center rounded-[var(--radius-card)] border border-amber-500/35 bg-card/85 p-6 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-amber-500/60 max-w-sm w-full ${className}`}
    >
      <div className="mb-2 flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-amber-300">
        <QrCode className="size-4" />
        <span className="text-[10px] font-mono font-medium uppercase tracking-wider">Biblioteka 3D</span>
      </div>

      <h4 className="font-serif text-[length:var(--text-h3)] font-medium text-foreground tracking-wide uppercase text-center mb-3">
        {title}
      </h4>

      {/* QR Code Container with white high-contrast background */}
      <div className="relative rounded-[var(--radius-image)] bg-white p-3.5 shadow-inner border border-amber-500/20 transition-transform duration-300 group-hover:scale-[1.02]">
        {size > 0 ? (
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="size-44 w-44 h-44 sm:size-48 sm:w-48 sm:h-48"
            shapeRendering="crispEdges"
            aria-label="Kodi QR për Bibliotekën Digjitale"
          >
            <rect width={size} height={size} fill="#ffffff" />
            {matrix.map((row, r) =>
              row.map((cell, c) =>
                cell ? (
                  <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0f172a" />
                ) : null
              )
            )}
          </svg>
        ) : (
          <div className="flex size-44 items-center justify-center text-slate-800 text-xs font-mono">
            Duke ngarkuar QR...
          </div>
        )}
      </div>

      <p className="mt-3 text-center text-[length:var(--text-small)] font-mono uppercase tracking-wider text-foreground/75">
        {subtitle}
      </p>

      <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2.5">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/15 px-3.5 py-1.5 text-xs font-mono font-medium text-amber-300 hover:bg-amber-500/25 hover:text-amber-200 transition-all duration-300 shadow-sm"
        >
          <ExternalLink className="size-3.5" />
          <span>Hape Lidhjen</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-full border border-foreground/25 bg-foreground/5 px-3.5 py-1.5 text-xs font-mono font-medium text-foreground hover:bg-foreground/15 transition-all duration-300"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span className="text-emerald-400">U kopjua!</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5 text-foreground/70" />
              <span>Kopjo</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleDownload}
          title="Shkarko kodin QR"
          className="inline-flex items-center justify-center rounded-full border border-foreground/25 bg-foreground/5 p-2 text-foreground/80 hover:bg-foreground/15 hover:text-foreground transition-all duration-300"
        >
          <Download className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

