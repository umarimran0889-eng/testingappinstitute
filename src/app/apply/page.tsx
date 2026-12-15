import type { Metadata } from "next";
import ApplyForm from "@/components/ApplyForm";
import { courses, pkr, site } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply now for a Hope Institute course. We review applications within 2 working days, then invite shortlisted applicants to a short conversation.",
};

export default async function Apply({ searchParams }: { searchParams: Promise<{ programme?: string }> }) {
  const { programme } = await searchParams;
  const initial = courses.some((c) => c.slug === programme) ? programme! : "";
  return (
    <section className="section">
      <div className="container grid c2" style={{ alignItems: "start" }}>
        <div>
          <p className="eyebrow">Admissions</p>
          <h1>Apply now</h1>
          <ApplyForm initial={initial} />
        </div>
        <div>
          <h2 className="as-h3">What happens next</h2>
          <ul className="clean">
            <li>We review your application within 2 working days.</li>
            <li>Shortlisted applicants are invited to a 15-minute conversation.</li>
            <li>On acceptance you receive an offer letter and onboarding details.</li>
            <li>Registration is confirmed on receipt of the first month&apos;s fee.</li>
          </ul>
          <h2 className="as-h3" style={{ marginTop: "2rem" }}>What we look for</h2>
          <p>Curiosity, willingness to do the work and clear motivation. We do not screen on perfect grades or fluent English; we screen on commitment to attend and put in the hours.</p>
          <h2 className="as-h3" style={{ marginTop: "2rem" }}>Fees and schedule</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Course</th><th>Monthly</th><th>Total</th><th>Weeks</th></tr></thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.slug}><td>{c.name}<br /><small style={{ color: "var(--muted)" }}>{c.schedule}</small></td><td>{pkr(c.monthly)}</td><td>{pkr(c.total)}</td><td>{c.weeks}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: ".75rem" }}>Billed monthly. One-time registration fee of PKR 10,000 on enrolment, non-refundable.</p>
          <p>{site.phone} · {site.email}<br />{site.address}</p>
        </div>
      </div>
    </section>
  );
}
