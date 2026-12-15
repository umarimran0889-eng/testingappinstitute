import Link from "next/link";
import { Course, pkr } from "@/lib/courses";

export default function CourseCard({ c, heading: H = "h3" }: { c: Course; heading?: "h2" | "h3" }) {
  return (
    <Link href={`/programmes/${c.slug}`} className="card">
      <img src={`/images/course-${c.slug}.svg`} style={{ borderRadius: 10, marginBottom: "1rem" }} />
      {c.flagship && <span className="badge">Flagship</span>}
      <H className="as-h3">{c.name}</H>
      <p style={{ color: "var(--muted)" }}>{c.short}</p>
      <div className="meta">
        {c.weeks} weeks &middot; {pkr(c.total)} &middot; {pkr(c.monthly)} per month
      </div>
    </Link>
  );
}
