import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { courses, pkr, site } from "@/lib/courses";
import campusLarge from "../../public/images/campus-large.png";

export const metadata: Metadata = {
  description: "Job-ready courses in AI, web development, design, marketing and e-commerce, taught by working practitioners in Lahore and online.",
};

const why = [
  ["Practitioner instructors", "Taught by people who build and ship products for paying clients."],
  ["Project first", "Every course ends with work you can show, not a certificate to frame."],
  ["Small cohorts", "Capped at 25 seats so instructors can review your work properly."],
  ["AI woven through", "AI-assisted workflows from day one, in every course."],
  ["Honest about outcomes", "We promise the inputs that make jobs likely. We never promise a job."],
];

export default function Home() {
  const ai = courses[0];
  return (
    <>
      <section className="hero">
        <div className="container grid c2" style={{ alignItems: "center" }}>
          <div>
          <p className="eyebrow">Applied AI · Web Dev · Design · Marketing · E-commerce · Lahore</p>
          <h1>Stop collecting certificates.<br /><em>Start building a portfolio.</em></h1>
          <p className="lead">
            Job-ready courses in AI, web development, design, marketing and e-commerce, taught by working
            practitioners. Online across Pakistan, onsite in Bahria Town, Lahore.
          </p>
          <div className="btn-row">
            <Link href="/apply" className="btn primary">Apply now</Link>
            <Link href="/programmes" className="btn ghost">Explore courses</Link>
            <button className="btn ghost" style={{ padding: ".2rem" }} aria-label="Chat on WhatsApp"></button>
          </div>
          <div className="stats">
            <div className="stat"><b>{courses.length}</b><span>courses offered</span></div>
            <div className="stat"><b>8 to 12</b><span>weeks per course</span></div>
            <div className="stat"><b>25</b><span>max seats per cohort</span></div>
          </div>
          </div>
          <Image
            src={campusLarge}
            alt="Hope Institute campus in Bahria Town, Lahore"
            priority
            fetchPriority="high"
            sizes="(max-width: 600px) 372px, 530px"
            style={{ width: "100%", height: "auto", borderRadius: 24 }}
          />
        </div>
      </section>

      <section className="section soft">
        <div className="container grid c2" style={{ alignItems: "center" }}>
          <div>
            <span className="badge">Enrolling now · Cohort 02</span>
            <h2>{ai.name}: Lahore cohort, 25 seats</h2>
            <p className="lead">{ai.summary}</p>
            <ul className="clean">
              <li>Python, ML foundations and data work</li>
              <li>Generative AI, RAG and agents</li>
              <li>Deploying real systems to production</li>
              <li>Capstone with portfolio review</li>
            </ul>
            <div className="btn-row">
              <Link href="/apply?programme=applied-ai" className="btn primary">Apply for Cohort 02</Link>
            </div>
          </div>
          <div className="card">
            <h3>Schedule and fees</h3>
            <p>{ai.schedule}</p>
            <p><strong>{pkr(ai.monthly)}</strong> per month for 3 months, or <strong>PKR 50,000</strong> upfront (save PKR 10,000).</p>
            <p style={{ color: "var(--muted)" }}>{site.nextCohort}.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Courses</p>
          <h2>Real work in every course.</h2>
          <div className="grid c3" style={{ marginTop: "1.5rem" }}>
            {courses.map((c) => <CourseCard key={c.slug} c={c} />)}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <p className="eyebrow" style={{ color: "#8b95a5" }}>Why Hope Institute</p>
          <h2>Built by operators, not academics.</h2>
          <div className="grid c3" style={{ marginTop: "1.5rem" }}>
            {why.map(([t, d], i) => (
              <div key={t}>
                <h3><span className="num">0{i + 1}</span>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid c2">
          <div>
            <p className="eyebrow">The campus</p>
            <h2>Onsite in Bahria Town, or online from anywhere.</h2>
            <p className="lead">Online students get live classes and recordings, with the same instructor and the same material.</p>
            <Image
              src={campusLarge}
              alt="Hope Institute campus"
              sizes="(max-width: 600px) 372px, 530px"
              style={{ width: "100%", height: "auto", borderRadius: 16, marginTop: "1rem" }}
            />
          </div>
          <ul className="clean">
            <li><strong>Location:</strong> Bahria Town, Lahore</li>
            <li><strong>Format:</strong> Onsite or online</li>
            <li><strong>Class times:</strong> Evenings and weekends, varying by course</li>
            <li><strong>Visits:</strong> By appointment</li>
          </ul>
        </div>
      </section>

      <section className="section soft" style={{ textAlign: "center" }}>
        <h3 style={{ fontSize: "1em", lineHeight: 1.6, letterSpacing: "normal", margin: "1.33em 0" }}>More information</h3>
        <p><a href="/programmes">See all programmes</a> to read more, or <a href="/about">Read about us</a>.</p>
        <div className="container">
          <h2>Ready to build something real?</h2>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/apply" className="btn primary">Apply now</Link>
            <a href={site.whatsappLink} className="btn ghost">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
