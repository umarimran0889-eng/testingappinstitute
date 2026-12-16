import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, courseImage, getCourse, pkr, site } from "@/lib/courses";
import { postsForCourse } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).slug);
  return { title: c ? `${c.name} Course` : "Programme" };
}

export default async function CoursePage({ params }: Props) {
  const c = getCourse((await params).slug);
  if (!c) notFound();

  return (
    <>
      <section className="hero">
        <div className="container grid c2" style={{ alignItems: "center" }}>
          <div>
          <span className="badge">{c.flagship ? "Flagship · " : ""}{c.weeks} weeks</span>
          <h1>{c.name}</h1>
          <p className="lead">{c.summary}</p>
          <div className="btn-row">
            <Link href={`/apply?programme=${c.slug}`} className="btn primary">Apply for this course</Link>
            <a href={site.whatsappLink} className="btn ghost">Chat on WhatsApp</a>
          </div>
          </div>
          <div>
            <img src={courseImage(c)} alt={`${c.name} course`} width={400} height={300} fetchPriority="high" decoding="async" style={{ width: "100%", height: "auto", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 20 }} />
            {c.credit && (
              <p style={{ fontSize: ".8rem", color: "var(--muted)", margin: ".4rem 0 0" }}>
                Photo by <a href={c.credit.url} rel="noopener noreferrer" target="_blank" style={{ textDecoration: "underline" }}>{c.credit.name}</a> on Unsplash
              </p>
            )}
          </div>
        </div>
      </section>

      {c.slug === "applied-ai" && (
        <section className="section">
          <div className="container">
            <h2>Who provides this course</h2>
            <p>The Applied AI programme is provided by Hope Institute. It runs for 12 weeks and costs PKR 60,000, or PKR 20,000 per month. Classes are live, Monday, Wednesday and Friday, 7:00 to 9:00 PM, online across Pakistan or onsite in Bahria Town, Lahore.</p>
          </div>
        </section>
      )}

      <section className="section soft">
        <div className="container grid c2">
          <div className="card">
            <h2 className="as-h3">Key facts</h2>
            <ul className="clean">
              <li><strong>Duration:</strong> {c.weeks} weeks</li>
              <li><strong>Schedule:</strong> {c.schedule}</li>
              <li><strong>Format:</strong> Online and onsite, live classes with recordings</li>
              <li><strong>Seats:</strong> 25 maximum</li>
              <li><strong>Entry:</strong> {c.audience}</li>
            </ul>
          </div>
          <div className="card">
            <h2 className="as-h3">Fees</h2>
            <ul className="clean">
              <li><strong>Monthly:</strong> {pkr(c.monthly)}</li>
              <li><strong>Total programme fee:</strong> {pkr(c.total)}</li>
              <li><strong>Registration:</strong> PKR 10,000, one-time and non-refundable</li>
              {c.flagship && <li><strong>Upfront option:</strong> PKR 50,000 (save PKR 10,000)</li>}
              {c.flagship && <li><strong>Need-based aid:</strong> mention it in your application</li>}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Curriculum</p>
          <h2>What you will learn and build</h2>
          <div className="grid c3" style={{ marginTop: "1.5rem" }}>
            {c.modules.map((m, i) => (
              <div className="card" key={m.title}>
                <p className="eyebrow">{m.weeks}</p>
                <h3><span className="num">{i + 1}</span>{m.title}</h3>
                <ul className="clean">{m.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <div className="meta"><strong>Project:</strong> {m.project}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {postsForCourse(c.slug).length > 0 && (
        <section className="section soft">
          <div className="container">
            <p className="eyebrow">From the blog</p>
            {postsForCourse(c.slug).map((post) => (
              <h2 key={post.slug} className="as-h3"><Link href={`/blog/${post.slug}`} style={{ textDecoration: "underline" }}>{post.title}</Link></h2>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
