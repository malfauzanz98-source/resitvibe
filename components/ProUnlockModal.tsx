"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  KeyRound,
  Lock,
  Sparkles,
  X,
} from "lucide-react";
import { getKofiUrl, verifyAndUnlockProCode } from "@/lib/proAccess";
import { RECEIPT_THEMES, ReceiptThemeId } from "@/lib/roastEngine";

export interface ProUnlockModalProps {
  open: boolean;
  onClose: () => void;
  onUnlocked: () => void;
  requestedThemeId?: ReceiptThemeId | null;
}

const PRO_THEME_IDS: ReceiptThemeId[] = ["midnight", "cyber-mint", "gold-vip"];

export function ProUnlockModal({
  open,
  onClose,
  onUnlocked,
  requestedThemeId,
}: ProUnlockModalProps) {
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    message: string;
  }>({ type: "idle", message: "" });
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setStatus({ type: "idle", message: "" });
    setIsVerifying(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, handleClose]);

  if (!open) return null;

  const kofiUrl = getKofiUrl();
  const requestedTheme =
    requestedThemeId && RECEIPT_THEMES[requestedThemeId]?.isPro
      ? RECEIPT_THEMES[requestedThemeId]
      : null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isVerifying) return;

    setIsVerifying(true);
    setStatus({ type: "idle", message: "" });

    const result = await verifyAndUnlockProCode(code);
    setIsVerifying(false);

    if (result.ok) {
      setStatus({ type: "success", message: result.message });
      onUnlocked();
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
      closeTimerRef.current = setTimeout(() => {
        setCode("");
        setStatus({ type: "idle", message: "" });
        onClose();
      }, 1100);
      return;
    }

    setStatus({ type: "error", message: result.message });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pro-unlock-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/75 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-sm flex-col gap-4 overflow-y-auto rounded-2xl border border-border-subtle bg-surface p-4 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-700/25 bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-amber-900">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              RESITVIBE PRO
            </span>
            <h2
              id="pro-unlock-title"
              className="mt-1.5 text-base font-bold tracking-tight text-foreground"
            >
              Unlock Pro Thermal Themes
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">
              {requestedTheme
                ? `Unlock ${requestedTheme.name} plus all Pro paper stocks for Solo and 2 Friends receipts.`
                : "Get Midnight Thermal, Cyber Mint, and Gold VIP paper stocks with a one-time access code."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Pro unlock modal"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle text-foreground transition-colors hover:bg-black/[0.04] active:scale-[0.97]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Included Pro Themes Preview */}
        <div className="grid grid-cols-3 gap-1.5">
          {PRO_THEME_IDS.map((id) => {
            const theme = RECEIPT_THEMES[id];
            const isHighlighted = requestedThemeId === id;
            return (
              <div
                key={id}
                className={`flex min-w-0 flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-center ${
                  isHighlighted
                    ? "border-foreground bg-background"
                    : "border-border-subtle bg-background/60"
                }`}
              >
                <span
                  className={`h-5 w-5 shrink-0 rounded-full border ${theme.swatchClass}`}
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold leading-tight text-foreground">
                  {theme.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Ko-fi Link */}
        <a
          href={kofiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-foreground bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-90 active:scale-[0.99]"
        >
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Get Pro Code on Ko-fi</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>

        {/* Divider */}
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted">
          <span className="h-px flex-1 bg-border-subtle" />
          <span>Already have a code?</span>
          <span className="h-px flex-1 bg-border-subtle" />
        </div>

        {/* Access Code Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="pro-access-code"
              className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
            >
              Access Code
            </label>
            <div className="relative">
              <KeyRound
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="pro-access-code"
                type="text"
                value={code}
                onChange={(event) => {
                  setCode(event.target.value);
                  if (status.type !== "idle") {
                    setStatus({ type: "idle", message: "" });
                  }
                }}
                placeholder="Enter access code"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                className="h-11 w-full rounded-xl border border-border-subtle bg-background pr-3 pl-9 text-base text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isVerifying || status.type === "success"}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground/50 hover:bg-black/[0.02] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isVerifying
              ? "Verifying Code..."
              : status.type === "success"
                ? "Unlocked!"
                : "Unlock Pro Themes"}
          </button>

          {status.type === "error" ? (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
            >
              {status.message}
            </p>
          ) : null}

          {status.type === "success" ? (
            <p
              role="status"
              className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{status.message}</span>
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
