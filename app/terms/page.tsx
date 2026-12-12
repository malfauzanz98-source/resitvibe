import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for ResitVibe, a client-side thermal receipt card generator for entertainment and social sharing.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-5 px-4 py-6 sm:py-8">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-1.5 self-start text-xs font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to ResitVibe</span>
      </Link>

      <article className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs">
        <header className="border-b border-dashed border-border-subtle pb-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Legal • Effective Dec 2026
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-foreground">
            Terms of Service
          </h1>
        </header>

        <section className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            1. Entertainment Purpose Only
          </h2>
          <p>
            ResitVibe generates fictional, humorous thermal receipt cards for
            social sharing. Generated receipts, prices, emotional taxes, and
            compatibility scores are purely for entertainment and are not real
            invoices, financial documents, or official records.
          </p>
        </section>

        <section className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            2. Local Browser Execution
          </h2>
          <p>
            All inputs and receipt exports are processed locally in your
            browser. ResitVibe does not store user inputs on any server and
            cannot recover lost receipts or browser data.
          </p>
        </section>

        <section className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            3. Optional Pro Access Codes
          </h2>
          <p>
            Pro access codes unlock additional visual paper themes locally in
            your browser. Keep a copy of your access code in case you switch
            devices or clear browser storage.
          </p>
        </section>

        <section className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            4. Acceptable Use &amp; Disclaimer
          </h2>
          <p>
            You are solely responsible for the text you enter and share.
            ResitVibe is provided &ldquo;as is&rdquo; without warranties of any
            kind.
          </p>
        </section>
      </article>
    </main>
  );
}
