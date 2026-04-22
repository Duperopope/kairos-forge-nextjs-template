import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore our recent projects and see how we help clients achieve their web goals.",
};

export default function CaseStudiesPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Case Studies</h1>

      <p className="text-lg text-muted-foreground mb-12">
        We&apos;re building our portfolio. Check back soon for detailed case studies
        showcasing our work.
      </p>

      <section className="border p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
        <p className="text-muted-foreground">
          Our first client case studies will be published here once launched.
          Each case study will cover the challenge, solution, and measurable results.
        </p>
      </section>
    </div>
  );
}