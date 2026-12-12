import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ResitVibe runs 100% locally in your browser and never stores your inputs or generated receipts on any server.",
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
        </header>

        <section className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            1. 100% Client-Side Processing
          </h2>
          <p>
            ResitVibe runs entirely inside your web browser. We do not operate a
            user database, require accounts, or transmit your names, quiz
            selections, or generated thermal receipts to any server.
          </p>
        </section>

        <section className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            2. Local Storage &amp; Pro Unlock
          </h2>
          <p>
            If you unlock Pro themes with an access code, your code is verified
            locally in your browser using SHA-256 and your unlock status is
            saved solely in your device&apos;s{" "}
            <code className="rounded bg-background px-1 py-0.5 text-foreground">
              localStorage
            </code>
            . You can remove it anytime by clearing your browser site data.
          </p>
        </section>

        <section className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            3. Shared Challenge Links &amp; PNG Exports
          </h2>
          <p>
            Friend challenge links encode your chosen name, duo type, and vibe
            directly in the URL query parameters rather than a backend server.
            PNG receipt exports are generated locally on your device.
          </p>
        </section>

        <section className="space-y-2 text-xs leading-relaxed text-muted">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            4. Third-Party Links
          </h2>
          <p>
            Optional links to external platforms such as Ko-fi are subject to
            those providers&apos; own privacy policies.
          </p>
        </section>
      </article>
    </main>
  );
}
