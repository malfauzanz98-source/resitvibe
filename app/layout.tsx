import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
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
        {children}
      </body>
    </html>
  );
}
