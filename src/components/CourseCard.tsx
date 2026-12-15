import Link from "next/link";
import { Course, pkr } from "@/lib/courses";

export default function CourseCard({ c, heading: H = "h3", priority = false }: { c: Course; heading?: "h2" | "h3"; priority?: boolean }) {
  return (
    <Link href={`/programmes/${c.slug}`} className="card">
      <img
        src={`/images/course-${c.slug}.svg`}
        alt={c.name}
        width={400}
        height={300}
        fetchPriority={priority ? "high" : undefined}
        style={{ width: "100%", height: "auto", borderRadius: 10, marginBottom: "1rem" }}
      />
      {c.flagship && <span className="badge">Flagship</span>}
      <H className="as-h3">{c.name}</H>
      <p style={{ color: "var(--muted)" }}>{c.short}</p>
      <div className="meta">
        {c.weeks} weeks &middot; {pkr(c.total)} &middot; {pkr(c.monthly)} per month
      </div>
    </Link>
  );
}
