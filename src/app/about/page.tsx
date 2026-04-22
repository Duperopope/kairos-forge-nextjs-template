import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Kairos Forge",
  description:
    "Learn about Kairos Forge: our founding mission, values, and commitment to building fast, accessible, high-performance websites.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <section className="py-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          About Kairos Forge
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
          We are a web agency built to solve the real problem: most websites are slow,
          inaccessible, and engineered without regard for the people who use them.
        </p>
      </section>

      <section className="py-12 border-t">
        <h2 className="text-2xl font-semibold mb-6">Our Mission</h2>
        <p className="text-muted-foreground mb-4">
          Build modern, high-performance, fully accessible websites that give clients a
          concrete and durable competitive edge. We believe that good engineering and
          thoughtful design are not luxuries—they are the foundation of effective digital
          presence.
        </p>
        <p className="text-muted-foreground">
          Every site we ship meets a clear quality bar: fast (Lighthouse 90+), accessible
          (WCAG 2.2 AA), and built for the people who use it.
        </p>
      </section>

      <section className="py-12 border-t">
        <h2 className="text-2xl font-semibold mb-6">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-medium mb-2">Quality Over Speed</h3>
            <p className="text-muted-foreground">
              We ship less often, but every delivery is production-grade. A fast,
              accessible site is worth more than two rushed ones.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Measured Care</h3>
            <p className="text-muted-foreground">
              Performance is not a nice-to-have. We measure it, optimize it, and gate
              every change behind a clear quality standard.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Inclusive by Default</h3>
            <p className="text-muted-foreground">
              WCAG 2.2 AA is not a checkbox. Our sites work for everyone, on every
              device, with every ability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 border-t">
        <h2 className="text-2xl font-semibold mb-6">How We Work</h2>
        <ol className="max-w-2xl mx-auto space-y-4">
          <li>
            <span className="font-medium">Discovery:</span>
            <p className="text-muted-foreground">
              We listen. Goals, audience, constraints — understanding the problem comes first.
            </p>
          </li>
          <li>
            <span className="font-medium">Design:</span>
            <p className="text-muted-foreground">
              Our Designer crafts a visual direction aligned with your brand and values.
            </p>
          </li>
          <li>
            <span className="font-medium">Development:</span>
            <p className="text-muted-foreground">
              We build with performance, accessibility, and SEO built in from day one.
            </p>
          </li>
          <li>
            <span className="font-medium">QA:</span>
            <p className="text-muted-foreground">
              Every detail is tested, measured, and signed off before it goes live.
            </p>
          </li>
          <li>
            <span className="font-medium">Launch & Support:</span>
            <p className="text-muted-foreground">
              We deploy to production, monitor performance, and stand behind the work.
            </p>
          </li>
        </ol>
      </section>

      <section className="py-12 border-t text-center">
        <h2 className="text-2xl font-semibold mb-4">Ready to Work Together?</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          If you need a website that actually performs, let&apos;s talk.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-foreground text-background px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
        >
          Get in Touch
        </Link>
      </section>
    </div>
  );
}
