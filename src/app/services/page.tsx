import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Kairos Forge offers custom website development, redesign, performance audits, and CMS integration services.",
};

export default function ServicesPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Example Services</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Custom Website Development</h2>
        <p className="text-muted-foreground">
          We build bespoke websites from the ground up, tailored to your specific needs and goals.
          Define performance, accessibility and search requirements for each project.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Website Redesign & Optimization</h2>
        <p className="text-muted-foreground">
          Is your current site underperforming? We audit, refactor, and optimize to meet modern
          standards for speed and accessibility.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Performance & Accessibility Audit</h2>
        <p className="text-muted-foreground">
          Comprehensive analysis of your website&apos;s Core Web Vitals, Lighthouse scores,
          and accessibility findings. Agree the review scope and provide a report with actionable recommendations.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">CMS Integration</h2>
        <p className="text-muted-foreground">
          Flexible content management is crucial for scaling. We integrate with Sanity, Payload,
          or Contentful to give you full control over your content.
        </p>
      </section>
    </div>
  );
}