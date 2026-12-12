import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

function getMetadataBase(): URL {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();
  if (!raw) return new URL("http://localhost:3000");
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed;
    }
    return new URL("http://localhost:3000");
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "ResitVibe — 9:16 Thermal Receipt Generator for Instagram Stories",
    template: "%s | ResitVibe",
  },
  description:
    "Create crisp, aesthetic 9:16 thermal receipt cards for Instagram Stories right in your browser. 100% client-side, instant PNG export, no sign-up required.",
  applicationName: "ResitVibe",
  keywords: [
    "ResitVibe",
    "thermal receipt generator",
    "Instagram Story receipt card",
    "9:16 receipt maker",
    "aesthetic receipt generator",
    "receipt card PNG",
  ],
  openGraph: {
    title: "ResitVibe — 9:16 Thermal Receipt Generator",
    description:
      "Generate crisp 9:16 thermal receipt cards for Instagram Stories right in your browser. Zero sign-up, instant PNG export.",
    type: "website",
    locale: "en_US",
    siteName: "ResitVibe",
  },
  twitter: {
    card: "summary_large_image",
    title: "ResitVibe — 9:16 Thermal Receipt Generator",
    description:
      "Generate crisp 9:16 thermal receipt cards for Instagram Stories right in your browser.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f4f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-dvh flex flex-col bg-background text-foreground font-mono">
        <div className="flex flex-1 flex-col">{children}</div>

        <footer className="w-full border-t border-dashed border-border-subtle">
          <div className="mx-auto flex w-full max-w-md flex-col items-center gap-2 px-4 py-5 text-center">
            <nav
              aria-label="Legal and support"
              className="flex flex-wrap items-center justify-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] text-muted"
            >
              <Link
                href="/privacy"
                className="inline-flex min-h-11 items-center rounded-lg px-2.5 transition-colors hover:text-foreground"
              >
                Privacy
              </Link>
              <span aria-hidden="true" className="opacity-40">
                •
              </span>
              <Link
                href="/terms"
                className="inline-flex min-h-11 items-center rounded-lg px-2.5 transition-colors hover:text-foreground"
              >
                Terms
              </Link>
              <span aria-hidden="true" className="opacity-40">
                •
              </span>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-lg px-2.5 transition-colors hover:text-foreground"
              >
                Contact
              </Link>
            </nav>
            <p className="text-[10px] uppercase tracking-[0.12em] text-muted/80">
              ResitVibe • Runs locally in your browser
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
