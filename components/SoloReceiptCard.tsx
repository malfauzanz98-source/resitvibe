"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, RefreshCw, Sparkles, X } from "lucide-react";
import {
  GeneratedReceipt,
  RECEIPT_THEMES,
  ReceiptThemeId,
} from "@/lib/roastEngine";

export interface SoloReceiptCardProps {
  receipt: GeneratedReceipt;
  themeId?: ReceiptThemeId;
  onRegenerate: () => void;
}

interface BarcodeBar {
  x: number;
  width: number;
}

function buildBarcodeBars(seed: string): BarcodeBar[] {
  const bars: BarcodeBar[] = [];
  let hash = 5381;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) >>> 0;
  }

  let cursor = 4;
  // Quiet-zone guard bars on the left
  bars.push({ x: cursor, width: 2 });
  cursor += 4;
  bars.push({ x: cursor, width: 2 });
  cursor += 5;

  let state = hash || 1337;
  while (cursor < 204) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const barWidth = (state % 3) + 1;
    const gap = ((state >> 3) % 3) + 2;
    if (cursor + barWidth > 206) break;
    bars.push({ x: cursor, width: barWidth });
    cursor += barWidth + gap;
  }

  // Quiet-zone guard bars on the right
  bars.push({ x: 210, width: 2 });
  bars.push({ x: 214, width: 2 });

  return bars;
}

function formatMoney(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function SoloReceiptCard({
  receipt,
  themeId = "classic",
  onRegenerate,
}: SoloReceiptCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);

  const theme = RECEIPT_THEMES[themeId] ?? RECEIPT_THEMES.classic;

  const barcodeBars = useMemo(
    () => buildBarcodeBars(receipt.barcodeSeed),
    [receipt.barcodeSeed]
  );

  useEffect(() => {
    if (!previewDataUrl) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewDataUrl(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewDataUrl]);

  const handleSaveForStory = useCallback(async () => {
    if (!cardRef.current || isExporting) return;

    setIsExporting(true);
    setExportError(null);

    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
      });
      setPreviewDataUrl(dataUrl);
    } catch {
      setExportError(
        "Could not generate PNG preview. Please try again in a moment."
      );
    } finally {
      setIsExporting(false);
    }
  }, [isExporting]);

  const handleDirectDownload = useCallback(() => {
    if (!previewDataUrl) return;
    const link = document.createElement("a");
    link.download = `resitvibe-${receipt.orderNumber.toLowerCase()}.png`;
    link.href = previewDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [previewDataUrl, receipt.orderNumber]);

  return (
    <section className="flex w-full flex-col items-center gap-4">
      {/* 9:16 Instagram Story Export Frame */}
      <div
        ref={cardRef}
        className={`relative flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-2xl px-4 py-5 shadow-lg ${theme.storyBackdropClass}`}
      >
        {/* Top Story Meta Strip */}
        <div
          className={`flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.2em] ${theme.watermarkClass}`}
        >
          <span>RESITVIBE</span>
          <span>SOLO RECEIPT</span>
        </div>

        {/* Thermal Paper Receipt */}
        <article
          className={`receipt-paper receipt-typography my-auto w-full px-4 py-4 ${theme.paperClass}`}
        >
          {/* Header */}
          <header className="flex flex-col items-center text-center">
            <span
              className={`mb-1.5 inline-flex items-center rounded px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] ${theme.badgeClass}`}
            >
              {receipt.archetypeCode} • CERTIFIED
            </span>
            <h2 className="receipt-heading">{receipt.archetypeName}</h2>
            <p className="mt-1 text-[11px] leading-snug text-receipt-muted">
              {receipt.tagline}
            </p>
          </header>

          <hr className="receipt-divider my-3" />

          {/* Order & Timestamp Metadata */}
          <div className="receipt-meta flex items-center justify-between gap-2">
            <span>ORD #{receipt.orderNumber}</span>
            <span>{receipt.registerId}</span>
          </div>
          <div className="receipt-meta mt-0.5 flex items-center justify-between gap-2">
            <span>ISSUED</span>
            <span>{receipt.timestamp}</span>
          </div>

          <hr className="receipt-divider my-3" />

          {/* Line Items */}
          <div className="space-y-1.5">
            <div className="receipt-meta flex items-center justify-between">
              <span>QTY ITEM</span>
              <span>AMT</span>
            </div>
            {receipt.items.map((item) => (
              <div
                key={item.name}
                className="receipt-row flex items-baseline justify-between gap-2"
              >
                <span className="truncate">
                  {item.qty}x {item.name}
                </span>
                <span className="shrink-0 font-medium">
                  {formatMoney(item.qty * item.price)}
                </span>
              </div>
            ))}
          </div>

          <hr className="receipt-divider my-3" />

          {/* Subtotal, Emotional Tax & Total */}
          <div className="space-y-1">
            <div className="receipt-row flex items-center justify-between text-receipt-muted">
              <span>SUBTOTAL</span>
              <span>{formatMoney(receipt.subtotal)}</span>
            </div>
            <div className="receipt-row flex items-center justify-between text-receipt-muted">
              <span className="truncate pr-2">{receipt.emotionalTaxLabel}</span>
              <span className="shrink-0">
                {formatMoney(receipt.emotionalTax)}
              </span>
            </div>
          </div>

          <hr className="receipt-divider-double my-2.5" />

          <div
            className={`receipt-total flex items-center justify-between ${theme.accentTextClass}`}
          >
            <span>TOTAL CHARGE</span>
            <span>{formatMoney(receipt.totalCharge)}</span>
          </div>

          {/* Roast Box */}
          <div className={`mt-3 rounded-sm p-2.5 ${theme.roastBoxClass}`}>
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] opacity-75">
              Cashier Note
            </p>
            <p className="mt-1 text-[11px] leading-[1.45]">{receipt.roast}</p>
          </div>

          <hr className="receipt-divider my-3" />

          {/* Inline SVG Barcode (CORS-safe, zero external images) */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 220 32"
              className="h-7 w-44"
              shapeRendering="crispEdges"
              role="img"
              aria-label={`Receipt barcode ${receipt.orderNumber}`}
            >
              {barcodeBars.map((bar, idx) => (
                <rect
                  key={`${bar.x}-${idx}`}
                  x={bar.x}
                  y={0}
                  width={bar.width}
                  height={32}
                  fill={theme.barcodeColor}
                />
              ))}
            </svg>
            <p className="mt-1.5 text-center text-[10px] italic text-receipt-muted">
              &ldquo;{receipt.footerQuote}&rdquo;
            </p>
          </div>
        </article>

        {/* Bottom Story Watermark */}
        <div
          className={`flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] ${theme.watermarkClass}`}
        >
          <span>RESITVIBE.APP</span>
          <span>9:16 STORY</span>
        </div>
      </div>

      {/* Action Buttons Below Card */}
      <div className="flex w-full flex-col gap-2.5">
        <button
          type="button"
          onClick={handleSaveForStory}
          disabled={isExporting}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>{isExporting ? "Rendering 9:16 PNG..." : "Save for IG Story"}</span>
        </button>

        <button
          type="button"
          onClick={onRegenerate}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-black/[0.03] active:scale-[0.99]"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Regenerate Roast</span>
        </button>

        {exportError ? (
          <p
            role="alert"
            className="text-center text-xs font-medium text-red-600"
          >
            {exportError}
          </p>
        ) : null}
      </div>

      {/* WebView-Friendly PNG Preview Modal */}
      {previewDataUrl ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Instagram Story PNG Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setPreviewDataUrl(null)}
        >
          <div
            className="flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-border-subtle bg-surface p-4 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Ready for Instagram Stories
                </h3>
                <p className="text-[11px] font-medium text-muted">
                  Long-press image to save to photos
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDataUrl(null)}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-foreground hover:bg-black/[0.04]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-border-subtle bg-black/5">
              {/* eslint-disable-next-line @next/next/no-img-element -- Data URL PNG required for long-press saving in TikTok/IG WebViews */}
              <img
                src={previewDataUrl}
                alt={`ResitVibe ${receipt.archetypeName} 9:16 receipt`}
                className="mx-auto max-h-[62dvh] w-auto object-contain select-auto"
              />
            </div>

            <button
              type="button"
              onClick={handleDirectDownload}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PNG</span>
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
