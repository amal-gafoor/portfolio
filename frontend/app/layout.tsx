import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { site } from "@/content/site";
import "./globals.css";

// Headings: Space Grotesk, semi-bold (600), letters pulled in by -0.02em (see .heading in globals.css)
const display = Space_Grotesk({ subsets: ["latin"], weight: ["600"], variable: "--font-space-grotesk", display: "swap" });


export const metadata: Metadata = {
  title: `${site.name} — AI Engineer`,
  description: site.headline,
  openGraph: {
    title: `${site.name} — AI Engineer`,
    description: site.headline,
    type: "website",
    images: ["/avatar.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#f7f7f7" },
  ],
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${display.variable} h-full`}
    >
      <body className="min-h-full">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
