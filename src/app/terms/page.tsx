import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for enrolment and use of Hope Institute courses and website.",
};

export default function Terms() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <h1>Terms and Conditions</h1>
        <p style={{ color: "var(--muted)" }}>Hope Institute, a division of Linvex Solutions.</p>
        <h2 className="as-h3">Enrolment and fees</h2>
        <p>Enrolment is confirmed on receipt of the first month&apos;s fee. A one-time registration fee of PKR 10,000 is payable on enrolment and is non-refundable. Course fees are billed monthly unless an upfront option is stated for the course.</p>
        <h2 className="as-h3">Schedules</h2>
        <p>Class days, times and start dates are published on the website and may change. We will tell enrolled students of any change in good time.</p>
        <h2 className="as-h3">Outcomes</h2>
        <p>We do not guarantee employment, internships or income as a result of any course. Internship consideration is selective and merit-based.</p>
        <h2 className="as-h3">Conduct</h2>
        <p>All students agree to follow the institute code of conduct. We may remove a student who breaches it.</p>
        <h2 className="as-h3">Website use</h2>
        <p>Course and site content belongs to Linvex Solutions and may not be copied or republished without permission.</p>
        <h2 className="as-h3">Contact</h2>
        <p>hello@linvexinstitute.com</p>
      </div>
    </section>
  );
}
