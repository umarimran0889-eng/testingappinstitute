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
        <h3>Enrolment and fees</h3>
        <p>Enrolment is confirmed on receipt of the first month&apos;s fee. A one-time registration fee of PKR 10,000 is payable on enrolment and is non-refundable. Course fees are billed monthly unless an upfront option is stated for the course.</p>
        <h3>Schedules</h3>
        <p>Class days, times and start dates are published on the website and may change. We will tell enrolled students of any change in good time.</p>
        <h3>Outcomes</h3>
        <p>We do not guarantee employment, internships or income as a result of any course. Internship consideration is selective and merit-based.</p>
        <h3>Conduct</h3>
        <p>All students agree to follow the institute code of conduct. We may remove a student who breaches it.</p>
        <h3>Website use</h3>
        <p>Course and site content belongs to Linvex Solutions and may not be copied or republished without permission.</p>
        <h3>Contact</h3>
        <p>hello@linvexinstitute.com</p>
      </div>
    </section>
  );
}
