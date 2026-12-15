import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "A placeholder page for verified project case studies.",
};

export default function CaseStudiesPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Case Studies</h1>

      <p className="text-lg text-muted-foreground mb-12">
        This template contains no completed client case studies. Add your own work, with permission to share any client information.
      </p>

      <section className="border p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Add a verified project</h2>
        <p className="text-muted-foreground">
          Describe the challenge, your contribution and the observed outcome. Include genuine screenshots and explain the limits of any measurements.
        </p>
      </section>
    </div>
  );
}