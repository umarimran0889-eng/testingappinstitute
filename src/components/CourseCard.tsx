import Link from "next/link";
import { Course, pkr } from "@/lib/courses";

export default function CourseCard({ c }: { c: Course }) {
  return (
    <Link href={`/programmes/${c.slug}`} className="card">
      <img src={`/images/course-${c.slug}.svg`} alt="" width={400} height={300} style={{ width: "100%", height: "auto", borderRadius: 10, marginBottom: "1rem" }} />
      {c.flagship && <span className="badge">Flagship</span>}
      <h3>{c.name}</h3>
      <p style={{ color: "var(--muted)" }}>{c.short}</p>
      <div className="meta">
        {c.weeks} weeks &middot; {pkr(c.total)} &middot; {pkr(c.monthly)} per month
      </div>
    </Link>
  );
}
