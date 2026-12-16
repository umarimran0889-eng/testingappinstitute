import Link from "next/link";
import { Course, courseImage, pkr } from "@/lib/courses";

export default function CourseCard({ c, heading: H = "h3" }: { c: Course; heading?: "h2" | "h3" }) {
  return (
    <Link href={`/programmes/${c.slug}`} className="card">
      <img src={courseImage(c)} alt="" style={{ borderRadius: 10, marginBottom: "1rem", width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} />
      {c.flagship && <span className="badge">Flagship</span>}
      <H className="as-h3">{c.name}</H>
      <p style={{ color: "var(--muted)" }}>{c.short}</p>
      <div className="meta">
        {c.weeks} weeks &middot; {pkr(c.total)} &middot; {pkr(c.monthly)} per month
      </div>
    </Link>
  );
}
