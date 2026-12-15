import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "An outline for documenting a project, from the original brief to a measured outcome.",
};

export default function CaseStudiesPage() {
  return (
    <div>
      <h1 className="mb-8">A case study outline</h1>
      <p className="text-lg text-muted-foreground mb-10">
        Use this example structure to document a project you have permission to share.
      </p>
      {[
        ["01. The brief", "Who needed the website? Describe the problem they faced and what a better experience would let them do."],
        ["02. The work", "Describe the part you played. Pair a screenshot with the design decision it illustrates and add useful alternative text."],
        ["03. The outcome", "Show how you checked the result. Name the pages and devices tested, give the date and explain any remaining limitations."],
      ].map(([title, text]) => <section key={title}>
        <h2 className="text-2xl font-semibold mb-4">{title}</h2>
        <p className="text-muted-foreground">{text}</p>
      </section>)}
    </div>
  );
}
