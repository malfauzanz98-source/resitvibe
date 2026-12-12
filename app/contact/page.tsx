import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Mail } from "lucide-react";
import { getKofiUrl } from "@/lib/proAccess";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with ResitVibe for feedback, bug reports, or Pro access code support.",
};

function getContactEmail(): string {
  const configured = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();
  return configured.length > 0 ? configured : "hello@resitvibe.app";
}

export default function ContactPage() {
  const email = getContactEmail();
  const kofiUrl = getKofiUrl();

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
            Support &amp; Feedback
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-foreground">
            Contact ResitVibe
          </h1>
        </header>

        <p className="text-xs leading-relaxed text-muted">
          ResitVibe runs 100% locally in your browser and never stores user
          inputs or receipts on any server. If you spotted a bug, want to pitch
          a new seasonal receipt pack, or need help with a Pro access code,
          reach out below.
        </p>

        <div className="flex flex-col gap-2.5 pt-1">
          <a
            href={`mailto:${email}`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-xs font-semibold tracking-[0.06em] text-background transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{email}</span>
          </a>

          <a
            href={kofiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-background px-4 text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:border-foreground/40"
          >
            <span>Ko-fi Support Page</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <p className="border-t border-dashed border-border-subtle pt-3 text-[11px] leading-relaxed text-muted">
          Tip: If your Pro themes locked after clearing browser data or
          switching devices, simply re-enter your original access code in the
          Pro Themes modal to restore them immediately.
        </p>
      </article>
    </main>
  );
}
