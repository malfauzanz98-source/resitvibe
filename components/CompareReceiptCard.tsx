"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, Lock, RefreshCw, Sparkles, X } from "lucide-react";
import type { GeneratedCompareReceipt } from "@/lib/compareEngine";
import { RECEIPT_THEMES, ReceiptThemeId } from "@/lib/roastEngine";

export interface CompareReceiptCardProps {
  receipt: GeneratedCompareReceipt;
  themeId?: ReceiptThemeId;
  onThemeChange?: (themeId: ReceiptThemeId) => void;
  proUnlocked?: boolean;
  onLockedThemeSelect?: (themeId: ReceiptThemeId) => void;
  hideThemeSwitcher?: boolean;
  onRegenerate: () => void;
}

interface BarcodeBar {
  x: number;
  width: number;
}

const THEME_ORDER: ReceiptThemeId[] = [
  "classic",
  "midnight",
  "cyber-mint",
  "gold-vip",
];

function buildBarcodeBars(seed: string): BarcodeBar[] {
  const bars: BarcodeBar[] = [];
  let hash = 5381;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) >>> 0;
  }

  let cursor = 4;
  bars.push({ x: cursor, width: 2 });
  cursor += 4;
  bars.push({ x: cursor, width: 2 });
  cursor += 5;

  let state = hash || 2026;
  while (cursor < 204) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const barWidth = (state % 3) + 1;
    const gap = ((state >> 3) % 3) + 2;
    if (cursor + barWidth > 206) break;
    bars.push({ x: cursor, width: barWidth });
    cursor += barWidth + gap;
  }

  bars.push({ x: 210, width: 2 });
  bars.push({ x: 214, width: 2 });

  return bars;
}

function formatMoney(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function CompareReceiptCard({
  receipt,
  themeId,
  onThemeChange,
  proUnlocked = true,
  onLockedThemeSelect,
  hideThemeSwitcher = false,
  onRegenerate,
}: CompareReceiptCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [localThemeId, setLocalThemeId] = useState<ReceiptThemeId>("classic");
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);

  const activeThemeId = themeId ?? localThemeId;
  const theme = RECEIPT_THEMES[activeThemeId] ?? RECEIPT_THEMES.classic;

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

  const handleSelectTheme = (nextId: ReceiptThemeId) => {
    const nextTheme = RECEIPT_THEMES[nextId];
    if (nextTheme.isPro && !proUnlocked && onLockedThemeSelect) {
      onLockedThemeSelect(nextId);
      return;
    }
    if (onThemeChange) {
      onThemeChange(nextId);
    } else {
      setLocalThemeId(nextId);
    }
  };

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

  const relationLabel =
    receipt.relation === "couple" ? "COUPLE AUDIT" : "BESTIE AUDIT";

  return (
    <section className="flex w-full flex-col items-center gap-4">
      {/* Free & Pro Thermal Theme Switcher */}
      {!hideThemeSwitcher ? (
        <div className="flex w-full flex-col gap-1.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Paper Theme
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
              {theme.isPro ? "Pro Stock" : "Free Stock"}
            </span>
          </div>

          <div
            role="group"
            aria-label="Receipt paper theme"
            className="grid grid-cols-2 gap-1.5"
          >
            {THEME_ORDER.map((id) => {
              const option = RECEIPT_THEMES[id];
              const isActive = activeThemeId === id;
              const isLocked =
                option.isPro && !proUnlocked && !!onLockedThemeSelect;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectTheme(id)}
                  aria-pressed={isActive}
                  className={`flex min-h-11 items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition-all active:scale-[0.98] ${
                    isActive
                      ? "border-foreground bg-foreground text-background shadow-xs"
                      : "border-border-subtle bg-surface text-foreground hover:border-foreground/40"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={`h-3.5 w-3.5 shrink-0 rounded-full border ${option.swatchClass}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{option.name}</span>
                  </span>

                  {option.isPro ? (
                    <span
                      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-[0.12em] ${
                        isActive
                          ? "border-background/30 bg-background/15 text-background"
                          : "border-amber-700/25 bg-amber-500/15 text-amber-900"
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : null}
                      PRO
                    </span>
                  ) : (
                    <span
                      className={`shrink-0 text-[8px] font-bold uppercase tracking-[0.12em] ${
                        isActive ? "text-background/70" : "text-muted"
                      }`}
                    >
                      FREE
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* 9:16 Instagram Story Joint Thermal Receipt Frame */}
      <div
        ref={cardRef}
        className={`relative flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-2xl px-4 py-4 shadow-lg ${theme.storyBackdropClass}`}
      >
        {/* Top Story Meta Strip */}
        <div
          className={`flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] ${theme.watermarkClass}`}
        >
          <span>RESITVIBE</span>
          <span>{relationLabel}</span>
        </div>

        {/* Thermal Paper Joint Receipt */}
        <article
          className={`receipt-paper receipt-typography my-auto w-full px-3.5 py-3 ${theme.paperClass}`}
        >
          {/* Joint Header */}
          <header className="flex flex-col items-center text-center">
            <span
              className={`mb-1 inline-flex items-center rounded px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.16em] ${theme.badgeClass}`}
            >
              {receipt.duoArchetypeCode} • {relationLabel}
            </span>
            <h2 className="text-[14px] font-bold uppercase tracking-[0.08em] leading-tight">
              {receipt.nameA} <span className="opacity-50">×</span>{" "}
              {receipt.nameB}
            </h2>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-receipt-muted">
              {receipt.duoArchetype}
            </p>
          </header>

          <hr className="receipt-divider my-2" />

          {/* Big Compatibility Score Badge + Verdict Stamp */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col">
              <span className="text-[8.5px] font-semibold uppercase tracking-[0.14em] text-receipt-muted">
                Vibe Match
              </span>
              <span
                className={`text-3xl font-extrabold leading-none tracking-tight tabular-nums ${theme.accentTextClass}`}
              >
                {receipt.compatibilityScore}%
              </span>
            </div>

            <div
              className={`-rotate-2 rounded-sm border-2 border-dashed px-2 py-1 text-center ${theme.badgeClass}`}
            >
              <p className="text-[7.5px] font-semibold uppercase tracking-[0.16em] opacity-70">
                Verdict Stamp
              </p>
              <p className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] leading-tight">
                {receipt.verdictStamp}
              </p>
            </div>
          </div>

          {/* Shared Braincells Meter + Drama Risk */}
          <div className="mt-2 grid grid-cols-2 gap-2 rounded-sm border border-dashed border-[color:var(--receipt-rule)] px-2 py-1.5">
            <div className="flex flex-col gap-1">
              <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-receipt-muted">
                Shared Braincells
              </span>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-current/15">
                <div
                  className="h-full rounded-full bg-current"
                  style={{ width: `${receipt.sharedBraincellsPercent}%` }}
                />
              </div>
              <span className="truncate text-[8.5px] font-bold uppercase">
                {receipt.sharedBraincellsLabel}
              </span>
            </div>

            <div className="flex flex-col justify-between border-l border-dashed border-[color:var(--receipt-rule)] pl-2">
              <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-receipt-muted">
                Drama Risk
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.06em]">
                {receipt.dramaRisk.level} • {receipt.dramaRisk.percent}%
              </span>
              <span className="truncate text-[8.5px] text-receipt-muted">
                {receipt.dramaRisk.note}
              </span>
            </div>
          </div>

          {/* Order & Timestamp */}
          <div className="mt-2 flex items-center justify-between text-[9px] uppercase tracking-[0.08em] text-receipt-muted">
            <span>ORD #{receipt.orderNumber}</span>
            <span>{receipt.timestamp}</span>
          </div>

          <hr className="receipt-divider my-2" />

          {/* Shared Line Items */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[8.5px] uppercase tracking-[0.1em] text-receipt-muted">
              <span>SHARED TAB</span>
              <span>AMT</span>
            </div>
            {receipt.items.map((item) => (
              <div
                key={item.name}
                className="flex items-baseline justify-between gap-2 text-[10.5px] leading-tight tabular-nums"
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

          <hr className="receipt-divider my-2" />

          {/* Totals */}
          <div className="space-y-0.5 text-[10px] tabular-nums">
            <div className="flex items-center justify-between text-receipt-muted">
              <span>SUBTOTAL</span>
              <span>{formatMoney(receipt.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-receipt-muted">
              <span className="truncate pr-2">{receipt.emotionalTaxLabel}</span>
              <span className="shrink-0">
                {formatMoney(receipt.emotionalTax)}
              </span>
            </div>
          </div>

          <hr className="receipt-divider-double my-1.5" />

          <div
            className={`flex items-center justify-between text-xs font-bold uppercase tracking-[0.06em] tabular-nums ${theme.accentTextClass}`}
          >
            <span>JOINT TOTAL</span>
            <span>{formatMoney(receipt.totalCharge)}</span>
          </div>

          {/* Duo Roast Box */}
          <div className={`mt-2 rounded-sm p-2 ${theme.roastBoxClass}`}>
            <p className="text-[8.5px] font-bold uppercase tracking-[0.15em] opacity-75">
              Duo Roast
            </p>
            <p className="mt-0.5 text-[10px] leading-[1.38]">
              {receipt.duoRoast}
            </p>
          </div>

          <hr className="receipt-divider my-2" />

          {/* Inline SVG Barcode + Footer Tagline */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 220 28"
              className="h-6 w-40"
              shapeRendering="crispEdges"
              role="img"
              aria-label={`Duo receipt barcode ${receipt.orderNumber}`}
            >
              {barcodeBars.map((bar, idx) => (
                <rect
                  key={`${bar.x}-${idx}`}
                  x={bar.x}
                  y={0}
                  width={bar.width}
                  height={28}
                  fill={theme.barcodeColor}
                />
              ))}
            </svg>
            <p className="mt-1 text-center text-[9.5px] italic text-receipt-muted">
              &ldquo;{receipt.footerTagline}&rdquo;
            </p>
          </div>
        </article>

        {/* Bottom Story Watermark */}
        <div
          className={`flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] ${theme.watermarkClass}`}
        >
          <span>RESITVIBE.APP</span>
          <span>2X STORY</span>
        </div>
      </div>

      {/* Action Buttons Below Card */}
      <div className="flex w-full flex-col gap-2.5">
        <button
          type="button"
          onClick={handleSaveForStory}
          disabled={isExporting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>
            {isExporting ? "Rendering 9:16 PNG..." : "Save for IG Story"}
          </span>
        </button>

        <button
          type="button"
          onClick={onRegenerate}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-black/[0.03] active:scale-[0.99]"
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
          aria-label="Instagram Story Duo PNG Preview"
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
                alt={`ResitVibe ${receipt.nameA} and ${receipt.nameB} 9:16 duo receipt`}
                className="mx-auto max-h-[62dvh] w-auto object-contain select-auto"
              />
            </div>

            <button
              type="button"
              onClick={handleDirectDownload}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90"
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
