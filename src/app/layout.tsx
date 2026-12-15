import Link from "next/link";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kairos Forge",
    template: "%s | Kairos Forge",
  },
  description: "Bespoke high-performance websites built with care.",
  openGraph: {
    title: "Kairos Forge",
    description: "Bespoke high-performance websites built with care.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://kairosforge.com",
    siteName: "Kairos Forge",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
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
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:outline-none focus:ring-2 focus:ring-black"
        >
          Skip to main content
        </a>
        <header role="banner" className="border-b">
          <nav
            role="navigation"
            aria-label="Main navigation"
            className="max-w-4xl mx-auto px-6 py-4 flex flex-wrap gap-4 justify-between items-center"
          >
            <Link href="/" className="text-xl font-bold">
              Kairos Forge
            </Link>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="hover:underline">
                About
              </Link>
              <Link href="/services" className="hover:underline">
                Services
              </Link>
              <Link href="/case-studies" className="hover:underline">
                Case Studies
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </div>
          </nav>
        </header>
        <main id="main-content" tabIndex={-1} role="main" className="flex-1">
          {children}
        </main>
        <footer
          role="contentinfo"
          className="flex-none py-8 text-center text-sm text-muted-foreground border-t"
        >
          <p>
            &copy; {new Date().getFullYear()} Kairos Forge. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}