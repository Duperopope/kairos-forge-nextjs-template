import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kairos Forge",
    template: "%s | Kairos Forge",
  },
  description: "A starter template for a web studio website.",
  openGraph: {
    title: "Kairos Forge",
    description: "A starter template for a web studio website.",
    ...(process.env.NEXT_PUBLIC_SITE_URL ? { url: process.env.NEXT_PUBLIC_SITE_URL } : {}),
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
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:ring-2 focus:ring-black"
        >
          Skip to main content
        </a>
        <header role="banner" className="border-b">
          <nav
            role="navigation"
            aria-label="Main navigation"
            className="studio-nav"
          >
            <Link href="/" className="brand">
              Kairos Forge
            </Link>
            <div className="nav-links">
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
          <p className="example-note">Example website. Studio content and contact form are for demonstration.</p>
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