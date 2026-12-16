import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Hope Institute about a course or your application. Reach us on WhatsApp, by phone or by email during Lahore business hours.",
};

export default function Contact() {
  return (
    <section className="section">
      <div className="container grid c2" style={{ alignItems: "start" }}>
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Get in touch.</h1>
          <p className="lead">Questions about a course or applying? We reply quickly during Lahore business hours.</p>
          <ul className="clean" style={{ marginBottom: "1.5rem" }}>
            <li><strong>WhatsApp:</strong> <a href={site.whatsappLink}>{site.whatsapp}</a></li>
            <li><strong>Phone:</strong> {site.phone}</li>
            <li><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><strong>Campus:</strong> {site.address} (visits by appointment)</li>
          </ul>
          <Link href="/apply" className="btn primary">Apply now</Link>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
