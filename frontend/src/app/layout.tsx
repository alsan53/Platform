import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3003"),
  title: "YUEVENT — Discover the Events of Tomorrow",
  description:
    "A futuristic event discovery engine: tech conferences, music festivals, business summits, gaming arenas, and design fests — from Jakarta to the world stage, curated in one neon grid.",
  keywords: [
    "events",
    "tech conference",
    "music festival",
    "business summit",
    "gaming",
    "design",
    "YUEVENT",
  ],
  openGraph: {
    title: "YUEVENT — Discover the Events of Tomorrow",
    description:
      "Catch the signal of the future. Technology, music, business, gaming, and design events in one futuristic interface.",
    type: "website",
    locale: "en_US",
    siteName: "YUEVENT",
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-slate-950 font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}