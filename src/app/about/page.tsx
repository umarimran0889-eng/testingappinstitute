import type { Metadata } from "next";
import Link from "next/link";
import { courses, site } from "@/lib/courses";

export const metadata: Metadata = {
  title: "About",
  description: "Hope Institute teaches you to build with AI: five job-ready courses, 8 to 12 weeks each, onsite in Bahria Town, Lahore or online.",
};

export default function About() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Bahria Town, Lahore · Job-ready courses</p>
          <h1>We do not teach AI.<br /><em>We teach you to build with it.</em></h1>
          <div className="stats">
            <div className="stat"><b>{courses.length}</b><span>courses</span></div>
            <div className="stat"><b>8 to 12</b><span>weeks</span></div>
            <div className="stat"><b>25</b><span>seats per cohort</span></div>
            <div className="stat"><b>Both</b><span>onsite and online</span></div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container grid c2">
          <div>
            <p className="eyebrow">Our story</p>
            <h2>Built by operators, not academics.</h2>
          </div>
          <div>
            <p>Hope Institute is a division of Linvex Solutions, a working software business. Our courses are built from work done for paying clients, and taught live by practitioners.</p>
            <p>Classes are structured and instructor-led, onsite at our Bahria Town campus or online, with cohorts capped at 25.</p>
            <blockquote style={{ borderLeft: "3px solid var(--accent)", margin: 0, paddingLeft: "1rem", fontSize: "1.2rem" }}>
              Most courses teach you about a skill. We teach you to use it to do real work, today.
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Audience</p>
          <h2>Who this is for</h2>
          <div className="grid c3">
            <div className="card"><h3>Students</h3><p>A portfolio over paper, industry tools, and a merit-based route to internships.</p></div>
            <div className="card"><h3>Working professionals</h3><p>Evening classes three days a week, with recordings for revision.</p></div>
            <div className="card"><h3>Parents</h3><p>A structured programme, a signed code of conduct and a named contact for any concern.</p></div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">Instructors</p>
          <h2>Meet the instructors</h2>
          <div className="grid c3" style={{ marginTop: "1.5rem" }}>
            <div className="card">
              <img src="/images/instructor.svg" alt="Demo portrait placeholder" width={400} height={400} loading="lazy" decoding="async" style={{ width: "100%", height: "auto", borderRadius: 12, marginBottom: "1rem" }} />
              <h3>Shoaib Raza</h3>
              <p style={{ color: "var(--muted)" }}>Applied AI instructor. BS Computer Science; senior full stack and AI engineer with 5+ years in industry.</p>
              <p className="meta">React, Next.js, Node.js, Python, PyTorch, scikit-learn, Hugging Face</p>
            </div>
            {["Full Stack Web Development", "Digital Marketing + SEO", "Graphic Design & Video Editing", "E-commerce"].map((c) => (
              <div className="card" key={c}>
                <h3>{c}</h3>
                <p style={{ color: "var(--muted)" }}>Instructor to be confirmed.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: "center" }}>
        <div className="container">
          <h2>Twenty-five seats per cohort. Three days a week.</h2>
          <p className="lead" style={{ margin: "0 auto" }}>{site.nextCohort}.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/apply" className="btn primary">Apply for next cohort</Link>
            <a href={site.whatsappLink} className="btn ghost">Schedule a campus visit</a>
          </div>
        </div>
      </section>
    </>
  );
}
