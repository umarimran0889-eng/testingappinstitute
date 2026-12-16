import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog";
import { getCourse, courseImage } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides and practical advice from Hope Institute instructors on AI, tech, design, marketing and freelancing.",
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Blog() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Blog</p>
        <h1>Guides for people who want to build.</h1>
        <p className="lead">Practical articles to go with each of our courses.</p>
        <div className="grid c3" style={{ marginTop: "2rem" }}>
          {sorted.map((p) => {
            const c = getCourse(p.courseSlug)!;
            return (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card">
                <img src={courseImage(c)} alt="" width={400} height={300} loading="lazy" style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 10, marginBottom: "1rem" }} />
                <span className="badge">{c.name}</span>
                <h2 className="as-h3">{p.title}</h2>
                <p style={{ color: "var(--muted)" }}>{p.excerpt}</p>
                <div className="meta">{fmt(p.date)} &middot; {p.readMinutes} min read</div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
