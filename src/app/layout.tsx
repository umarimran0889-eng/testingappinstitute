import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE_URL, site } from "@/lib/courses";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/icon.svg" },
  openGraph: { type: "website", siteName: "Hope Institute", locale: "en_GB" },
  twitter: { card: "summary" },
  alternates: { canonical: "./" },
  title: {
    default: "Hope Institute | Job-Ready AI, Tech and Creative Courses in Lahore",
    template: "%s | Hope Institute",
  },
  description:
    "Job-ready courses in applied AI, web development, design, marketing and e-commerce. Online across Pakistan, onsite in Bahria Town, Lahore.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "Hope Institute",
              url: SITE_URL,
              email: site.email,
              telephone: site.phone,
              address: { "@type": "PostalAddress", addressLocality: "Bahria Town, Lahore", addressCountry: "PK" },
              parentOrganization: { "@type": "Organization", name: "Linvex Solutions" },
            }),
          }}
        />
      </body>
    </html>
  );
}
