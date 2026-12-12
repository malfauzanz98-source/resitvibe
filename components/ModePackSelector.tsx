"use client";

import { CalendarClock, ReceiptText, Sparkles, Users } from "lucide-react";

export type AppMode = "solo" | "compare";
export type ReceiptPackId = "classic" | "yearend";

export interface ModePackSelectorProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  pack: ReceiptPackId;
  onPackChange: (pack: ReceiptPackId) => void;
}

export function ModePackSelector({
  mode,
  onModeChange,
  pack,
  onPackChange,
}: ModePackSelectorProps) {
  return (
    <section
      aria-label="Receipt mode and pack selector"
      className="flex w-full flex-col gap-3"
    >
      {/* Top Mode Segmented Control */}
      <div
        role="group"
        aria-label="Receipt mode"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-border-subtle bg-surface p-1.5 shadow-xs"
      >
        <button
          type="button"
          onClick={() => onModeChange("solo")}
          aria-pressed={mode === "solo"}
          className={`flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold tracking-tight transition-all active:scale-[0.98] ${
            mode === "solo"
              ? "bg-foreground text-background shadow-xs"
              : "text-muted hover:bg-black/[0.03] hover:text-foreground"
          }`}
        >
          <ReceiptText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Solo Receipt</span>
        </button>

        <button
          type="button"
          onClick={() => onModeChange("compare")}
          aria-pressed={mode === "compare"}
          className={`flex min-h-12 w-full flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1.5 text-xs font-semibold tracking-tight transition-all active:scale-[0.98] ${
            mode === "compare"
              ? "bg-foreground text-background shadow-xs"
              : "text-muted hover:bg-black/[0.03] hover:text-foreground"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>2 Friends</span>
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-1.5 py-[1px] text-[9px] font-bold uppercase tracking-[0.14em] leading-tight ${
              mode === "compare"
                ? "border-background/25 bg-background/15 text-background"
                : "border-foreground/15 bg-foreground/[0.06] text-foreground"
            }`}
          >
            2X SHARE
          </span>
        </button>
      </div>

      {/* Category Pack Selector (Solo Mode Only) */}
      {mode === "solo" ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Category Pack
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
              {pack === "classic" ? "5 Quick Prompts" : "2026 Audit"}
            </span>
          </div>

          <div
            role="group"
            aria-label="Category pack"
            className="grid grid-cols-2 gap-2"
          >
            <button
              type="button"
              onClick={() => onPackChange("classic")}
              aria-pressed={pack === "classic"}
              className={`flex min-h-14 w-full flex-col items-start justify-center gap-1 rounded-xl border px-3 py-2.5 text-left transition-all active:scale-[0.98] ${
                pack === "classic"
                  ? "border-foreground bg-foreground text-background shadow-xs"
                  : "border-border-subtle bg-surface text-foreground hover:border-foreground/40"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <Sparkles
                  className={`h-3.5 w-3.5 shrink-0 ${
                    pack === "classic" ? "text-background" : "text-muted"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`text-[9px] font-bold uppercase tracking-[0.14em] ${
                    pack === "classic" ? "text-background/70" : "text-muted"
                  }`}
                >
                  CORE
                </span>
              </div>
              <span className="text-xs font-bold leading-tight">Classic</span>
            </button>

            <button
              type="button"
              onClick={() => onPackChange("yearend")}
              aria-pressed={pack === "yearend"}
              className={`flex min-h-14 w-full flex-col items-start justify-center gap-1 rounded-xl border px-3 py-2.5 text-left transition-all active:scale-[0.98] ${
                pack === "yearend"
                  ? "border-foreground bg-foreground text-background shadow-xs"
                  : "border-border-subtle bg-surface text-foreground hover:border-foreground/40"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <CalendarClock
                  className={`h-3.5 w-3.5 shrink-0 ${
                    pack === "yearend" ? "text-background" : "text-muted"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`inline-flex items-center rounded-full border px-1.5 py-[1px] text-[9px] font-bold uppercase tracking-[0.14em] leading-tight ${
                    pack === "yearend"
                      ? "border-background/25 bg-background/15 text-background"
                      : "border-amber-700/25 bg-amber-500/15 text-amber-900"
                  }`}
                >
                  SEASONAL
                </span>
              </div>
              <span className="text-xs font-bold leading-tight">
                Year-End Audit
              </span>
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
