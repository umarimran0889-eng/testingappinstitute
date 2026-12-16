import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Outcomes",
  description: "We do not guarantee jobs. Our courses commit to portfolio projects, work reviews, CV support and an internship and freelance pathway.",
};

const items = [
  ["Portfolio projects", "Every course ends with real projects you can show: code on GitHub, live demos and case studies."],
  ["Work reviews", "Instructors review your work against professional standards, not exam marks."],
  ["CV and LinkedIn support", "We help you present your projects clearly to employers and clients."],
  ["Internship and freelance pathway", "Top performers from each cohort are considered for selective, merit-based internships on live client work."],
];

export default function Outcomes() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Outcomes</p>
        <h1>What we commit to. <em>And what we do not.</em></h1>
        <p className="lead">We do not guarantee jobs. We commit to the inputs that make jobs and freelance work likely.</p>
        <div className="grid c2" style={{ marginTop: "2rem" }}>
          {items.map(([t, d]) => (
            <div className="card" key={t}><h2 className="as-h3">{t}</h2><p>{d}</p></div>
          ))}
        </div>
        <div className="btn-row"><Link href="/apply" className="btn primary">Apply now</Link></div>
      </div>
    </section>
  );
}
