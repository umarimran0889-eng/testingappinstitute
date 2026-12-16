import Link from "next/link";
import { courses, site } from "@/lib/courses";

export default function Footer() {
  return (
    <footer className="site">
      <div className="container">
        <div className="cols">
          <div>
            <img src="/logos/logo-white.svg" alt="Hope Institute" width={156} height={34} loading="lazy" decoding="async" style={{ marginBottom: "1rem" }} />
            <p>Job-ready AI, tech and creative courses. Online across Pakistan, onsite in Bahria Town, Lahore.</p>
          </div>
          <div>
            <h2 className="fh">Courses</h2>
            {courses.map((c) => (
              <Link key={c.slug} href={`/programmes/${c.slug}`}>{c.name}</Link>
            ))}
          </div>
          <div>
            <h2 className="fh">Institute</h2>
            <Link href="/programmes">Programmes</Link>
            <Link href="/about">About</Link>
            <Link href="/outcomes">Outcomes</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/apply">Admissions</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h2 className="fh">Contact</h2>
            <a href={site.whatsappLink}>WhatsApp {site.whatsapp}</a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.address}</span>
          </div>
        </div>
        <div className="legal">
          <span>&copy; {new Date().getFullYear()} Linvex Solutions. All rights reserved.</span>
          <span>
            <Link href="/privacy" style={{ display: "inline", marginRight: "1rem" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ display: "inline" }}>Terms and Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
