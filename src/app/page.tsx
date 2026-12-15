import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A Starting Point for Your Website.",
  description:
    "Kairos Forge is a web agency specializing in fast, accessible, SEO-optimized websites. We turn your goals into concrete results.",
};

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <section className="py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          A Starting Point for Your Website.
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Web agency specializing in fast, accessible, SEO-optimized websites. We turn
          your goals into concrete results.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-foreground text-background px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
        >
          Start a Project
        </Link>
      </section>

      <section className="py-12 border-t">
        <h2 className="text-2xl font-semibold text-center mb-8">Example Priorities</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <h3 className="text-lg font-medium mb-2">Performance</h3>
            <p className="text-muted-foreground">
              Measure loading performance on your finished pages and optimize the assets that matter.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-medium mb-2">Accessibility</h3>
            <p className="text-muted-foreground">
              Semantic structure, keyboard navigation and readable contrast provide a starting point for accessibility testing.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-medium mb-2">SEO</h3>
            <p className="text-muted-foreground">
              Technical architecture built for search engines. Your visibility is our
              priority.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 border-t">
        <h2 className="text-2xl font-semibold text-center mb-8">Our Process</h2>
        <ol className=" max-w-2xl mx-auto">
          <li className="mb-4">
            <span className="font-medium">1. Discovery</span>
            <p className="text-muted-foreground">
              We understand your goals, audience, and requirements.
            </p>
          </li>
          <li className="mb-4">
            <span className="font-medium">2. Design</span>
            <p className="text-muted-foreground">
              We craft a bespoke visual identity aligned with your brand.
            </p>
          </li>
          <li className="mb-4">
            <span className="font-medium">3. Development</span>
            <p className="text-muted-foreground">
              We build with performance, accessibility, and SEO in mind from day one.
            </p>
          </li>
          <li className="mb-4">
            <span className="font-medium">4. QA</span>
            <p className="text-muted-foreground">
              Test the agreed user journeys and record the results before launch.
            </p>
          </li>
          <li className="mb-4">
            <span className="font-medium">5. Launch</span>
            <p className="text-muted-foreground">
              We deploy to production and monitor performance.
            </p>
          </li>
        </ol>
        <p className="text-center text-muted-foreground mt-6">
          This process is an example. Agree the scope and schedule for each project.
        </p>
      </section>

      <section className="py-12 border-t text-center">
        <h2 className="text-2xl font-semibold mb-4">Services</h2>
        <ul className="text-left max-w-xl mx-auto space-y-2">
          <li>Custom website development</li>
          <li>Website redesign and optimization</li>
          <li>Performance and accessibility audit</li>
          <li>CMS integration (Sanity, Payload, Contentful)</li>
        </ul>
        <Link
          href="/services"
          className="inline-block mt-6 text-foreground underline hover:text-muted-foreground transition-colors"
        >
          Learn more about our services
        </Link>
      </section>

      <section className="py-12 border-t text-center">
        <h2 className="text-2xl font-semibold mb-4">Ready to get started?</h2>
        <p className="text-muted-foreground mb-6">
          Let&apos;s discuss your project.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-foreground text-background px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
        >
          Contact Us
        </Link>
      </section>
    </div>
  );
}