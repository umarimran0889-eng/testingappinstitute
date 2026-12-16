import type { Metadata } from "next";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { courses, site } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Two tracks: a flagship applied AI course, and short practical courses in web development, design, marketing and e-commerce.",
};

export default function Programmes() {
  return (
    <section className="section">
      <link rel="preload" as="image" href="/images/course-full-stack.svg" fetchPriority="high" />
      <div className="container">
        <p className="eyebrow">Programmes</p>
        <h1>Our programmes</h1>
        <p className="lead">Two tracks: a flagship applied AI course, and short practical courses in web development, design, marketing and e-commerce.</p>
        <div className="grid c3" style={{ marginTop: "2rem" }}>
          {courses.map((c) =><CourseCard key={c.slug} c={c} heading="h2" priority={c.slug === "applied-ai" || c.slug === "full-stack"} />)}
        </div>
        <div className="btn-row">
          <Link href="/apply" className="btn primary">Apply now</Link>
          <a href={site.whatsappLink} className="btn ghost">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
