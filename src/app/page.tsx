import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web design and development",
  description: "An example web studio site with a service catalogue, project outline and contact form demo.",
};

const priorities = [
  ["Performance", "Keep images small, load only the code a page needs and check it on a slow connection."],
  ["Accessibility", "Check contrast, focus order and form errors. Try every important task with a keyboard."],
  ["Search", "Give each page a clear purpose, a descriptive title and a useful place in the navigation."],
];

const steps = [
  ["Discovery", "Identify your audience, the task they need to complete and how we will measure success."],
  ["Design", "Sketch the key screens together, starting with the smallest one."],
  ["Development", "Turn the chosen layout into reusable components and add the real content."],
  ["Testing", "Check the main journeys across devices, document issues and review the fixes."],
  ["Launch", "Publish the site, confirm the live pages work and hand over the editing instructions."],
];

export default function HomePage() {
  return (
    <div className="studio">
      <section className="intro">
        <div>
          <p className="eyebrow">Design &amp; development</p>
          <h1>Websites built for <em>everyday use.</em></h1>
          <p className="lead">We design and build websites for small teams, from a first sketch to a working site you can manage.</p>
          <div className="actions">
            <Link className="primary" href="/services">Explore services <span aria-hidden="true">→</span></Link>
            <Link className="secondary" href="/contact">Try the contact form</Link>
          </div>
        </div>
        <svg className="mark" viewBox="0 0 360 360" aria-hidden="true" focusable="false">
          <rect width="360" height="360" rx="18" fill="#073b37"/>
          <g stroke="#53988b" strokeWidth="0.7" fill="none">
            {[45,90,135,180,225,270,315].map(n=><path key={n} d={`M${n} 0v360M0 ${n}h360`}/>)}
            <circle cx="180" cy="180" r="135"/>
          </g>
          <path fill="#bbf4c1" d="M75 66h52v94l88-94h69L177 180l107 114h-69l-88-94v94H75z"/>
          <path fill="#ffb57d" d="M266 123q0 56 56 57-56 1-56 57-1-56-57-57 56-1 57-57Z"/>
          <path stroke="#bbf4c1" strokeWidth="2" d="M18 27h18m-9-9v18m297 297h18m-9-9v18"/>
        </svg>
      </section>
      <section className="focus-area">
        <p className="eyebrow">How we work</p>
        <h2>What we check before launch</h2>
        <div className="pillars">
          {priorities.map(([title, detail], i) => <article key={title}>
            <span className="number" aria-hidden="true">0{i+1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>)}
        </div>
      </section>
      <section className="process">
        <h2>From brief to launch</h2>
        <ol>{steps.map(([title, detail]) =>
          <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
        <Link className="secondary" href="/case-studies">View a case study outline</Link>
      </section>
    </div>
  );
}
