"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Heart, Link2, Sparkles, Users } from "lucide-react";
import {
  buildCompareInviteUrl,
  COMPARE_VIBES,
  CompareInput,
  CompareRelation,
  CompareVibeId,
} from "@/lib/compareEngine";

export interface CompareFormProps {
  value: CompareInput;
  onChange: (next: CompareInput) => void;
  onGenerate: () => void;
  inviteFromName?: string | null;
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy for restricted in-app WebViews
    }
  }

  if (typeof document === "undefined") return false;
  let textarea: HTMLTextAreaElement | null = null;
  let copied = false;
  try {
    textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    if (textarea && textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
  }
  return copied;
}

export function CompareForm({
  value,
  onChange,
  onGenerate,
  inviteFromName,
}: CompareFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const [linkStatus, setLinkStatus] = useState<"idle" | "copied" | "error">(
    "idle"
  );
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const updateField = useCallback(
    <K extends keyof CompareInput>(key: K, fieldValue: CompareInput[K]) => {
      setFormError(null);
      onChange({ ...value, [key]: fieldValue });
    },
    [onChange, value]
  );

  const handleRelationChange = (relation: CompareRelation) => {
    updateField("relation", relation);
  };

  const handleVibeChange = (
    target: "vibeA" | "vibeB",
    vibeId: CompareVibeId
  ) => {
    updateField(target, vibeId);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!value.nameA.trim() || !value.nameB.trim()) {
      setFormError("Enter both names to print your duo receipt.");
      return;
    }
    setFormError(null);
    onGenerate();
  };

  const handleCopyChallengeLink = async () => {
    if (!value.nameA.trim()) {
      setFormError("Add Person A's name first so your friend sees who sent it.");
      return;
    }

    const inviteUrl = buildCompareInviteUrl({
      nameA: value.nameA,
      relation: value.relation,
      vibeA: value.vibeA,
    });

    const ok = await copyTextWithFallback(inviteUrl);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }

    setLinkStatus(ok ? "copied" : "error");
    copyTimerRef.current = setTimeout(() => {
      setLinkStatus("idle");
    }, 2600);
  };

  const secondPersonLabel =
    value.relation === "couple" ? "Person B (Partner)" : "Person B (Bestie)";
  const secondPersonPlaceholder =
    value.relation === "couple" ? "e.g. Jordan" : "e.g. Sam";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-4 shadow-xs"
    >
      {inviteFromName ? (
        <div className="break-words rounded-xl border border-dashed border-foreground/30 bg-background px-3 py-2.5 text-xs text-foreground">
          <span className="font-bold">{inviteFromName}</span> challenged you to
          a 2 Friends receipt! Enter your name and vibe below.
        </div>
      ) : null}

      {/* Relation Toggle */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
          Duo Type
        </span>
        <div
          role="group"
          aria-label="Relationship type"
          className="grid grid-cols-2 gap-2"
        >
          <button
            type="button"
            onClick={() => handleRelationChange("bestie")}
            aria-pressed={value.relation === "bestie"}
            className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-all active:scale-[0.98] ${
              value.relation === "bestie"
                ? "border-foreground bg-foreground text-background shadow-xs"
                : "border-border-subtle bg-background text-foreground hover:border-foreground/40"
            }`}
          >
            <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Bestie</span>
          </button>

          <button
            type="button"
            onClick={() => handleRelationChange("couple")}
            aria-pressed={value.relation === "couple"}
            className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-all active:scale-[0.98] ${
              value.relation === "couple"
                ? "border-foreground bg-foreground text-background shadow-xs"
                : "border-border-subtle bg-background text-foreground hover:border-foreground/40"
            }`}
          >
            <Heart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Couple</span>
          </button>
        </div>
      </div>

      {/* Person A Input & Vibe Chips */}
      <div className="flex flex-col gap-2.5 rounded-xl border border-border-subtle bg-background/60 p-3">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="compare-person-a"
            className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted"
          >
            Person A (You)
          </label>
          <input
            id="compare-person-a"
            type="text"
            value={value.nameA}
            onChange={(event) => updateField("nameA", event.target.value)}
            placeholder="e.g. Alex"
            maxLength={24}
            autoComplete="off"
            className="h-11 w-full rounded-lg border border-border-subtle bg-surface px-3 text-base text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            Person A Vibe
          </span>
          <div
            role="group"
            aria-label="Person A vibe"
            className="grid grid-cols-2 gap-1.5"
          >
            {COMPARE_VIBES.map((vibe) => {
              const active = value.vibeA === vibe.id;
              return (
                <button
                  key={`a-${vibe.id}`}
                  type="button"
                  onClick={() => handleVibeChange("vibeA", vibe.id)}
                  aria-pressed={active}
                  className={`min-h-11 rounded-lg border px-2.5 py-2 text-left text-[11px] font-semibold leading-tight transition-all active:scale-[0.98] ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border-subtle bg-surface text-foreground hover:border-foreground/40"
                  }`}
                >
                  {vibe.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Person B Input & Vibe Chips */}
      <div className="flex flex-col gap-2.5 rounded-xl border border-border-subtle bg-background/60 p-3">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="compare-person-b"
            className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted"
          >
            {secondPersonLabel}
          </label>
          <input
            id="compare-person-b"
            type="text"
            value={value.nameB}
            onChange={(event) => updateField("nameB", event.target.value)}
            placeholder={secondPersonPlaceholder}
            maxLength={24}
            autoComplete="off"
            className="h-11 w-full rounded-lg border border-border-subtle bg-surface px-3 text-base text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            Person B Vibe
          </span>
          <div
            role="group"
            aria-label="Person B vibe"
            className="grid grid-cols-2 gap-1.5"
          >
            {COMPARE_VIBES.map((vibe) => {
              const active = value.vibeB === vibe.id;
              return (
                <button
                  key={`b-${vibe.id}`}
                  type="button"
                  onClick={() => handleVibeChange("vibeB", vibe.id)}
                  aria-pressed={active}
                  className={`min-h-11 rounded-lg border px-2.5 py-2 text-left text-[11px] font-semibold leading-tight transition-all active:scale-[0.98] ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border-subtle bg-surface text-foreground hover:border-foreground/40"
                  }`}
                >
                  {vibe.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {formError ? (
        <p role="alert" className="text-center text-xs font-medium text-red-600">
          {formError}
        </p>
      ) : null}

      {/* Actions */}
      <div className="flex flex-col gap-2">
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90 active:scale-[0.99]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Generate Duo Receipt</span>
        </button>

        <button
          type="button"
          onClick={handleCopyChallengeLink}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-background px-4 text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:border-foreground/40 active:scale-[0.99]"
        >
          {linkStatus === "copied" ? (
            <>
              <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span className="text-emerald-800">Challenge Link Copied!</span>
            </>
          ) : (
            <>
              <Link2 className="h-4 w-4" aria-hidden="true" />
              <span>Copy Friend Challenge Link</span>
            </>
          )}
        </button>

        {linkStatus === "error" ? (
          <p role="alert" className="text-center text-[11px] text-red-600">
            Could not copy automatically. Try again in a regular browser.
          </p>
        ) : null}
      </div>
    </form>
  );
}
