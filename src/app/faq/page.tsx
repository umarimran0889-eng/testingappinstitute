import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/courses";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  ["Which course should I pick?", "Choose Applied AI if you want to build AI products. The four shorter courses suit you if you want job-ready skills or freelance income. Message us on WhatsApp for advice."],
  ["Do I need experience?", "None for the four short courses. Applied AI assumes a little exposure to code; Block 1 builds a Python baseline."],
  ["What does it cost?", "See the fees table on the Apply page. There are no textbook or certificate fees. A one-time registration fee of PKR 10,000 applies and is non-refundable. Need-based aid is available on Applied AI."],
  ["How long are classes, and how much self-study is there?", "Classes run two to two-and-a-half hours, three evenings a week. Expect roughly 4 to 14 hours of self-study a week depending on the course."],
  ["Online or in person?", "Both. Classes are live, onsite in Bahria Town or online, and recordings are available for revision."],
  ["Do you guarantee a job?", "No. We commit to portfolio projects, work reviews, CV and LinkedIn support and an internship and freelance pathway."],
  ["What laptop do I need?", "At least 8 GB RAM and 50 GB free disk space, running macOS, Windows or Linux. Heavy compute runs in the cloud."],
  ["How is this different from YouTube or Coursera?", "Structure, practitioner review of your work, deadlines and a cohort to learn with."],
  ["Can I work or study alongside?", "Yes. Classes are three evenings a week."],
  ["Is it a safe space for women?", "Yes, and we actively encourage women to apply. There is a signed code of conduct and a named contact for concerns. Parents are welcome to ask questions."],
  ["How do I apply?", "Use the application form, or contact us by WhatsApp or phone. We respond within two working days and hold a short conversation, not a technical test."],
  ["What happens after I apply?", "We review your application within 2 working days. Shortlisted applicants are invited to a 15-minute conversation. On acceptance you receive an offer letter and onboarding details. Registration is confirmed on receipt of the first month's fee."],
  ["What do you look for in applicants?", "Curiosity, willingness to do the work and clear motivation. We do not screen on perfect grades or fluent English; we screen on commitment to attend and put in the hours."],
  ["How is the fee billed?", "Fees are billed monthly. A one-time registration fee of PKR 10,000 applies on enrolment and is non-refundable."],
];

export default function FAQ() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 800 }}>
        <p className="eyebrow">FAQ</p>
        <h1>The questions we get asked most.</h1>
        <p className="lead">Not answered here? <a href={site.whatsappLink} style={{ textDecoration: "underline" }}>Message us on WhatsApp</a>.</p>
        <div style={{ marginTop: "2rem" }}>
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
        <div className="btn-row"><Link href="/apply" className="btn primary">Apply directly</Link></div>
      </div>
    </section>
  );
}
