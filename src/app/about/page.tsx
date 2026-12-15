import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Sample studio introduction for the Kairos Forge website template.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">About this example studio</h1>
      <p className="text-lg text-muted-foreground mb-10">Use this page to describe your team, experience and approach. Add verified details about your own work before publishing.</p>
      <section className="py-8 border-t">
        <h2 className="text-2xl font-semibold mb-4">An approach to adapt</h2>
        <p className="text-muted-foreground">Start by understanding the audience and the task. Agree a practical scope, design the key journeys, then build and test them on the devices your audience uses.</p>
      </section>
      <section className="py-8 border-t">
        <h2 className="text-2xl font-semibold mb-4">Evidence of quality</h2>
        <p className="text-muted-foreground">Show relevant examples and explain what was checked. Performance measurements depend on the page, device and network. Accessibility requires automated checks and manual review of the finished website.</p>
      </section>
      <section className="py-8 border-t">
        <h2 className="text-2xl font-semibold mb-4">Your experience</h2>
        <p className="text-muted-foreground">Replace this section with your background and the contribution you made to each project. This template does not include client references or completed case studies.</p>
      </section>
    </div>
  );
}
