import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";
import { WorldProvider } from "@/components/shared/WorldProvider";
import { worldFontClasses } from "@/lib/world/fonts";
import { buildWorldCss, getWorlds, worldBootScript } from "@/lib/world";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://that-one-ui.vercel.app";
const SITE_DESCRIPTION =
  "The UI library you keep coming back to. One accessible component, many complete styles — copy the source or download the file.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "That One UI",
    template: "%s — That One UI",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "That One UI",
    url: SITE_URL,
    title: "That One UI",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "That One UI",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${geistMono.variable} ${worldFontClasses} font-sans`} suppressHydrationWarning>
      <head>
        {/* World tokens come from registry/styles.json. The boot script sets data-world before first paint. */}
        <style dangerouslySetInnerHTML={{ __html: buildWorldCss() }} />
        <script dangerouslySetInnerHTML={{ __html: worldBootScript() }} />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <WorldProvider worlds={getWorlds()}>
          <ThemeProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </ThemeProvider>
        </WorldProvider>
        <Analytics />
      </body>
    </html>
  );
}
