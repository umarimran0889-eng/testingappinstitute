import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/blog";
import { courseImage, getCourse } from "@/lib/courses";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt } : { title: "Blog" };
}

export default async function Post({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const c = getCourse(p.courseSlug)!;
  const date = new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <article className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <p className="eyebrow"><Link href="/blog">Blog</Link> / {c.name}</p>
        <h1>{p.title}</h1>
        <p style={{ color: "var(--muted)" }}>{date} &middot; {p.readMinutes} min read &middot; Hope Institute</p>
        <img src={courseImage(c)} alt={`${c.name} course`} width={1200} height={800} style={{ width: "100%", height: "auto", borderRadius: 16, margin: "1rem 0 .25rem" }} />
        {c.credit && (
          <p style={{ fontSize: ".8rem", color: "var(--muted)" }}>
            Photo by <a href={c.credit.url} rel="noopener noreferrer" target="_blank" style={{ textDecoration: "underline" }}>{c.credit.name}</a> on Unsplash
          </p>
        )}
        <p className="lead">{p.excerpt}</p>
        {p.body.map((para, i) => <p key={i}>{para}</p>)}
        <h2 className="as-h3" style={{ marginTop: "2rem" }}>Key takeaways</h2>
        <ul className="clean">{p.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="card" style={{ marginTop: "2rem" }}>
          <h2 className="as-h3">Learn this properly: {c.name}</h2>
          <p style={{ color: "var(--muted)" }}>{c.short}</p>
          <div className="btn-row" style={{ marginTop: 0 }}>
            <Link href={`/programmes/${c.slug}`} className="btn ghost">View the course</Link>
            <Link href={`/apply?programme=${c.slug}`} className="btn primary">Apply now</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
