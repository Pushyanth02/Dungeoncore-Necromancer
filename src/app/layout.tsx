import type { Metadata } from "next";
import { Playfair_Display, Literata, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./reader.css";
import { asset } from "@/lib/asset";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const playfair = Playfair_Display({
  variable: "--font-display-loaded",
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  display: "swap",
});

const literata = Literata({
  variable: "--font-serif-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dungeoncore Necromancer — A Reading Platform",
  description:
    "A Dungeoncore Necromancer reading platform. Seven arcs. Sixty-three chapters. One truth, buried under twenty-seven thousand loops.",
  applicationName: "Dungeoncore Necromancer",
  authors: [{ name: "Dungeoncore Necromancer" }],
  keywords: [
    "dungeoncore",
    "necromancer",
    "serialized novel",
    "reading platform",
    "dark fantasy",
    "cosmic horror",
  ],
  icons: {
    icon: [
      { url: asset("/icon.svg"), type: "image/svg+xml" },
      { url: asset("/favicon.svg"), type: "image/svg+xml" },
    ],
    shortcut: asset("/favicon.svg"),
    apple: asset("/icon.svg"),
  },
  manifest: asset("/site.webmanifest"),
  openGraph: {
    type: "website",
    title: "Dungeoncore Necromancer — A Reading Platform",
    description:
      "Seven arcs. Sixty-three chapters. One truth, buried under twenty-seven thousand loops.",
    siteName: "Dungeoncore Necromancer",
  },
  twitter: {
    card: "summary",
    title: "Dungeoncore Necromancer",
    description:
      "Seven arcs. Sixty-three chapters. One truth, buried under twenty-seven thousand loops.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${literata.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
