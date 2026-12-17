import { useState, useMemo, useRef, useEffect } from "react";
import { Copy, Check, Download, Smartphone, ExternalLink } from "lucide-react";
import { generateQRCodeMatrix } from "@/utils/qrCode";

interface QrCodeCardProps {
  url?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function QrCodeCard({
  url = "https://biblioteka-3ddd.netlify.app/",
  title = "Kodi QR i Prezantimit",
  subtitle = "Skanoni me telefonin tuaj për t'u lidhur drejtpërdrejt me këtë faqe prezantimi",
  className = "",
}: QrCodeCardProps) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentUrl = useMemo(() => {
    if (url) return url;
    if (mounted && typeof window !== "undefined" && window.location) {
      const cleanUrl = window.location.origin + window.location.pathname;
      return cleanUrl;
    }
    return "https://biblioteka-3ddd.netlify.app/";
  }, [url, mounted]);

  const qrMatrix = useMemo(() => {
    try {
      return generateQRCodeMatrix(currentUrl);
    } catch {
      return generateQRCodeMatrix("https://biblioteka-3ddd.netlify.app/");
    }
  }, [currentUrl]);

  const size = qrMatrix.length;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => {});
  };

  const handleDownload = () => {
    if (!svgRef.current) return;
    try {
      const svgData = new XMLSerializer().serializeToString(svgRef.current);
      const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
      const SVGURL = window.URL || window.webkitURL || window;
      const blobURL = SVGURL.createObjectURL(svgBlob);
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        const canvasSize = 800;
        canvas.width = canvasSize;
        canvas.height = canvasSize;
        const context = canvas.getContext("2d");
        if (context) {
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvasSize, canvasSize);
          context.drawImage(image, 40, 40, canvasSize - 80, canvasSize - 80);
          const png = canvas.toDataURL("image/png");
          const downloadLink = document.createElement("a");
          downloadLink.href = png;
          downloadLink.download = "kodi-qr-prezantimi.png";
          document.body.appendChild(downloadLink);
          downloadLink.click();
          document.body.removeChild(downloadLink);
          SVGURL.revokeObjectURL(blobURL);
          setDownloaded(true);
          setTimeout(() => setDownloaded(false), 2500);
        }
      };
      image.src = blobURL;
    } catch {
      // Fallback
    }
  };

  return (
    <div
      id="qr-code"
      data-section="qr-code"
      className={`kit-card relative overflow-hidden p-6 sm:p-8 border border-border/40 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-amber-500/40 ${className}`}
    >
      {/* Background glow highlights */}
      <div className="absolute -top-12 -right-12 size-40 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 size-40 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="relative flex flex-col items-center text-center">
        {/* Glass Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-card/85 px-3.5 py-1 text-[length:var(--text-small)] font-mono uppercase tracking-wider text-amber-300 shadow-xs">
          <Smartphone className="size-3.5 text-amber-400" />
          <span>QASJE E MENJËHERSHME</span>
        </div>

        {/* Title in Serif Playfair SC */}
        <h3 className="mt-3.5 font-serif text-[length:var(--text-h3)] font-normal uppercase tracking-[0.03em] text-foreground">
          {title}
        </h3>

        {/* Subtitle in Body font */}
        <p className="mt-2 max-w-sm text-[length:var(--text-body)] font-light leading-[1.6] text-foreground/75">
          {subtitle}
        </p>

        {/* QR Code Container */}
        <div className="relative mt-6 rounded-[var(--radius-card)] bg-white p-3 sm:p-4 shadow-xl border border-amber-500/30 ring-4 ring-amber-500/15 transition-transform duration-300 hover:scale-[1.02]">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${size} ${size}`}
            className="size-48 sm:size-56"
            shapeRendering="crispEdges"
            aria-label="Kodi QR i Faqes"
          >
            <rect width={size} height={size} fill="#ffffff" />
            {qrMatrix.map((row, r) =>
              row.map((isDark, c) =>
                isDark ? (
                  <rect
                    key={`${r}-${c}`}
                    x={c}
                    y={r}
                    width={1}
                    height={1}
                    fill="#0f172a"
                  />
                ) : null
              )
            )}
          </svg>
        </div>

        {/* Display URL pill - Clickable link */}
        <a
          href={currentUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Hap lidhjen në skedë të re"
          className="mt-5 flex items-center gap-2.5 max-w-full overflow-hidden rounded-full border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/25 backdrop-blur-sm px-4 py-2 text-[length:var(--text-small)] text-amber-300 font-mono tracking-wide shadow-xs transition-all duration-300 group cursor-pointer"
        >
          <ExternalLink className="size-3.5 shrink-0 text-amber-400 group-hover:scale-110 transition-transform" />
          <span className="truncate max-w-[220px] sm:max-w-[300px] underline decoration-amber-400/50 underline-offset-2">{currentUrl}</span>
        </a>

        {/* Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 w-full max-w-xs">
          <button
            type="button"
            onClick={handleCopy}
            className="flex flex-1 items-center justify-center gap-2 rounded-[var(--radius-button)] border border-amber-500/40 bg-amber-500/15 px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-amber-300 hover:bg-amber-500/25 transition-all duration-300 active:scale-95 shadow-xs cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="size-4 text-emerald-400" />
                <span>U Kopjua!</span>
              </>
            ) : (
              <>
                <Copy className="size-4" />
                <span>Kopjo Lidhjen</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="flex flex-1 items-center justify-center gap-2 rounded-[var(--radius-button)] border border-border/40 bg-card px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-foreground hover:bg-foreground/10 transition-all duration-300 active:scale-95 shadow-xs cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="size-4 text-emerald-400" />
                <span>U Shkarkua!</span>
              </>
            ) : (
              <>
                <Download className="size-4" />
                <span>Shkarko QR</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
