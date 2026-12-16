import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/courses";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to the questions we get asked most about fees, class times, laptops, online study and applying to Hope Institute courses.",
};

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
  ["How long is each course?", "Applied AI and Full Stack Web Development each run for 12 weeks. Digital Marketing + SEO, Graphic Design & Video Editing and E-commerce each run for 8 weeks."],
  ["What are the class timings?", "Applied AI runs Monday, Wednesday and Friday, 7:00 to 9:00 PM. Full Stack Web Development runs Tuesday, Thursday and Saturday, 7:00 to 9:00 PM. Digital Marketing + SEO runs Monday, Wednesday and Friday, 5:30 to 7:00 PM. Graphic Design & Video Editing runs Tuesday, Thursday and Saturday, 5:30 to 7:00 PM. E-commerce timings are to be announced."],
  ["What will I have to show at the end of a course?", "Every course ends with real projects you can show: code on GitHub, live demos and case studies. Instructors review your work against professional standards, not exam marks."],
  ["Where are you based and how can I contact you?", "We are based in Bahria Town, Lahore, Pakistan, with classes online across Pakistan. You can call 042 3643 6211, message us on WhatsApp on +92 311 1146 839, or email hello@linvexinstitute.com."],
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
