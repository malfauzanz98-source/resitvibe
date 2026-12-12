"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Lock, ReceiptText, Sparkles, Unlock } from "lucide-react";
import { CompareForm } from "@/components/CompareForm";
import { CompareReceiptCard } from "@/components/CompareReceiptCard";
import {
  AppMode,
  ModePackSelector,
  ReceiptPackId,
} from "@/components/ModePackSelector";
import { ProUnlockModal } from "@/components/ProUnlockModal";
import { SoloReceiptCard } from "@/components/SoloReceiptCard";
import {
  CompareInput,
  generateCompareReceipt,
  getDefaultCompareInput,
  parseCompareInviteParams,
} from "@/lib/compareEngine";
import { isProUnlocked } from "@/lib/proAccess";
import {
  generateRoastReceipt,
  getDefaultAnswers,
  QuestionId,
  RECEIPT_THEMES,
  ReceiptThemeId,
  ROAST_QUESTIONS,
  RoastAnswers,
} from "@/lib/roastEngine";
import {
  generateYearEndReceipt,
  getDefaultYearEndAnswers,
  YEAR_END_QUESTIONS,
  YearEndAnswers,
  YearEndQuestionId,
} from "@/lib/seasonalPack";

const THEME_ORDER: ReceiptThemeId[] = [
  "classic",
  "midnight",
  "cyber-mint",
  "gold-vip",
];

export default function Home() {
  const [mode, setMode] = useState<AppMode>("solo");
  const [pack, setPack] = useState<ReceiptPackId>("classic");

  // Solo Classic state
  const [classicAnswers, setClassicAnswers] =
    useState<RoastAnswers>(getDefaultAnswers);
  const [classicVariant, setClassicVariant] = useState(0);

  // Solo Year-End Audit state
  const [yearEndAnswers, setYearEndAnswers] = useState<YearEndAnswers>(
    getDefaultYearEndAnswers
  );
  const [yearEndVariant, setYearEndVariant] = useState(0);

  // 2 Friends Compare state
  const [compareInput, setCompareInput] = useState<CompareInput>(
    getDefaultCompareInput
  );
  const [compareVariant, setCompareVariant] = useState(0);
  const [hasGeneratedCompare, setHasGeneratedCompare] = useState(false);
  const [inviteFromName, setInviteFromName] = useState<string | null>(null);

  // Theme & Pro unlock state
  const [activeThemeId, setActiveThemeId] = useState<ReceiptThemeId>("classic");
  const [proUnlocked, setProUnlocked] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);
  const [requestedThemeId, setRequestedThemeId] =
    useState<ReceiptThemeId | null>(null);

  const receiptSectionRef = useRef<HTMLDivElement>(null);

  // Read URL invite params & persisted Pro unlock state on client mount
  useEffect(() => {
    const unlocked = isProUnlocked();
    const invite = parseCompareInviteParams(window.location.search);

    const frame = window.requestAnimationFrame(() => {
      if (unlocked) {
        setProUnlocked(true);
      }
      if (invite) {
        setMode("compare");
        setCompareInput((prev) => ({
          ...prev,
          relation: invite.relation,
          nameA: invite.nameA,
          vibeA: invite.vibeA,
          nameB: "",
        }));
        if (invite.nameA) {
          setInviteFromName(invite.nameA);
        }
        setHasGeneratedCompare(false);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const soloReceipt = useMemo(() => {
    if (pack === "yearend") {
      return generateYearEndReceipt(yearEndAnswers, yearEndVariant);
    }
    return generateRoastReceipt(classicAnswers, classicVariant);
  }, [pack, classicAnswers, classicVariant, yearEndAnswers, yearEndVariant]);

  const compareReceipt = useMemo(() => {
    if (
      !hasGeneratedCompare ||
      !compareInput.nameA.trim() ||
      !compareInput.nameB.trim()
    ) {
      return null;
    }
    return generateCompareReceipt(compareInput, compareVariant);
  }, [hasGeneratedCompare, compareInput, compareVariant]);

  const scrollToReceipt = useCallback(() => {
    window.requestAnimationFrame(() => {
      receiptSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, []);

  const handleClassicAnswer = (questionId: QuestionId, optionId: string) => {
    setClassicAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleYearEndAnswer = (
    questionId: YearEndQuestionId,
    optionId: string
  ) => {
    setYearEndAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleRegenerateSolo = () => {
    if (pack === "yearend") {
      setYearEndVariant((prev) => prev + 1);
    } else {
      setClassicVariant((prev) => prev + 1);
    }
  };

  const handleCompareChange = (next: CompareInput) => {
    setCompareInput(next);
    if (!next.nameA.trim() || !next.nameB.trim()) {
      setHasGeneratedCompare(false);
    }
  };

  const handleGenerateCompare = () => {
    setHasGeneratedCompare(true);
    setCompareVariant(0);
    scrollToReceipt();
  };

  const handleThemeClick = (themeId: ReceiptThemeId) => {
    const theme = RECEIPT_THEMES[themeId];
    if (theme.isPro && !proUnlocked) {
      setRequestedThemeId(themeId);
      setProModalOpen(true);
      return;
    }
    setActiveThemeId(themeId);
  };

  const handleProUnlocked = () => {
    setProUnlocked(true);
    if (requestedThemeId) {
      setActiveThemeId(requestedThemeId);
    }
  };

  const showReceiptSection = mode === "solo" || Boolean(compareReceipt);

  return (
    <div className="w-full flex-1 overflow-x-hidden">
      <main className="mx-auto flex w-full max-w-md min-w-0 flex-col gap-5 px-4 py-5 pb-12 sm:py-7">
        {/* Brand Header */}
        <header className="flex flex-col items-center gap-2 border-b border-dashed border-border-subtle pb-4 text-center">
          <div className="flex w-full items-center justify-between gap-2">
            <div className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              <ReceiptText
                className="h-3.5 w-3.5 shrink-0 text-foreground"
                aria-hidden="true"
              />
              <span className="truncate">9:16 Story Maker</span>
            </div>

            {proUnlocked ? (
              <span className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-emerald-700/25 bg-emerald-500/15 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-900">
                <Unlock className="h-3 w-3" aria-hidden="true" />
                Pro Active
              </span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setRequestedThemeId(null);
                  setProModalOpen(true);
                }}
                className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-amber-700/25 bg-amber-500/15 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-900 transition-colors hover:bg-amber-500/25 active:scale-[0.98]"
              >
                <Lock className="h-3 w-3" aria-hidden="true" />
                Pro Themes
              </button>
            )}
          </div>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            ResitVibe
          </h1>
          <p className="max-w-xs text-xs leading-relaxed text-muted">
            Print your personality, 2026 audit, or friend compatibility as a
            9:16 thermal receipt for Instagram Stories.
          </p>
        </header>

        {/* Top Mode & Pack Selector */}
        <ModePackSelector
          mode={mode}
          onModeChange={setMode}
          pack={pack}
          onPackChange={setPack}
        />

        {/* Active Input Form */}
        {mode === "solo" && pack === "classic" ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              scrollToReceipt();
            }}
            className="flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-4 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
                Classic Vibe Check
              </h2>
              <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
                5 Prompts
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {ROAST_QUESTIONS.map((question, index) => (
                <fieldset key={question.id} className="min-w-0">
                  <legend className="mb-2 text-xs font-semibold text-foreground">
                    <span className="mr-1.5 text-[10px] text-muted">
                      0{index + 1}
                    </span>
                    {question.prompt}
                  </legend>
                  <div className="grid grid-cols-2 gap-1.5">
                    {question.options.map((option) => {
                      const active = classicAnswers[question.id] === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            handleClassicAnswer(question.id, option.id)
                          }
                          aria-pressed={active}
                          className={`min-h-11 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold leading-snug transition-all active:scale-[0.98] ${
                            active
                              ? "border-foreground bg-foreground text-background shadow-xs"
                              : "border-border-subtle bg-background text-foreground hover:border-foreground/40"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90 active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Print Solo Receipt</span>
            </button>
          </form>
        ) : null}

        {mode === "solo" && pack === "yearend" ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              scrollToReceipt();
            }}
            className="flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-4 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
                2026 Year-End Audit
              </h2>
              <span className="rounded-full border border-amber-700/25 bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-amber-900">
                SEASONAL
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {YEAR_END_QUESTIONS.map((question, index) => (
                <fieldset key={question.id} className="min-w-0">
                  <legend className="mb-2 text-xs font-semibold text-foreground">
                    <span className="mr-1.5 text-[10px] text-muted">
                      0{index + 1}
                    </span>
                    {question.prompt}
                  </legend>
                  <div className="grid grid-cols-2 gap-1.5">
                    {question.options.map((option) => {
                      const active = yearEndAnswers[question.id] === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            handleYearEndAnswer(question.id, option.id)
                          }
                          aria-pressed={active}
                          className={`min-h-11 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold leading-snug transition-all active:scale-[0.98] ${
                            active
                              ? "border-foreground bg-foreground text-background shadow-xs"
                              : "border-border-subtle bg-background text-foreground hover:border-foreground/40"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90 active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Print 2026 Audit</span>
            </button>
          </form>
        ) : null}

        {mode === "compare" ? (
          <CompareForm
            value={compareInput}
            onChange={handleCompareChange}
            onGenerate={handleGenerateCompare}
            inviteFromName={inviteFromName}
          />
        ) : null}

        {/* Theme Picker Bar + Generated 9:16 Receipt */}
        {showReceiptSection ? (
          <div
            ref={receiptSectionRef}
            className="flex w-full min-w-0 scroll-mt-4 flex-col gap-3"
          >
            {/* Clean Theme Picker Bar */}
            <div className="flex w-full min-w-0 flex-col gap-1.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Receipt Theme
                </span>
                <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
                  {proUnlocked ? "All Themes Unlocked" : "1 Free • 3 Pro"}
                </span>
              </div>

              <div
                role="group"
                aria-label="Receipt paper theme"
                className="grid grid-cols-2 gap-1.5"
              >
                {THEME_ORDER.map((id) => {
                  const theme = RECEIPT_THEMES[id];
                  const isActive = activeThemeId === id;
                  const isLocked = theme.isPro && !proUnlocked;

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleThemeClick(id)}
                      aria-pressed={isActive}
                      className={`flex min-h-11 min-w-0 items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition-all active:scale-[0.98] ${
                        isActive
                          ? "border-foreground bg-foreground text-background shadow-xs"
                          : "border-border-subtle bg-surface text-foreground hover:border-foreground/40"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className={`h-3.5 w-3.5 shrink-0 rounded-full border ${theme.swatchClass}`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{theme.name}</span>
                      </span>

                      {theme.isPro ? (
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

            {/* Active Receipt Card */}
            {mode === "solo" ? (
              <SoloReceiptCard
                receipt={soloReceipt}
                themeId={activeThemeId}
                onRegenerate={handleRegenerateSolo}
              />
            ) : compareReceipt ? (
              <CompareReceiptCard
                receipt={compareReceipt}
                themeId={activeThemeId}
                onThemeChange={handleThemeClick}
                proUnlocked={proUnlocked}
                onLockedThemeSelect={handleThemeClick}
                hideThemeSwitcher
                onRegenerate={() => setCompareVariant((prev) => prev + 1)}
              />
            ) : null}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border-subtle bg-surface/60 px-4 py-6 text-center">
            <p className="text-xs font-semibold text-foreground">
              Ready to print your 2 Friends receipt
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              Enter both names above and tap{" "}
              <span className="font-semibold text-foreground">
                Generate Duo Receipt
              </span>{" "}
              to preview your 9:16 Instagram Story card.
            </p>
          </div>
        )}
      </main>

      {/* Client-Side Pro Unlock Modal */}
      <ProUnlockModal
        open={proModalOpen}
        onClose={() => {
          setProModalOpen(false);
          setRequestedThemeId(null);
        }}
        onUnlocked={handleProUnlocked}
        requestedThemeId={requestedThemeId}
      />
    </div>
  );
}
