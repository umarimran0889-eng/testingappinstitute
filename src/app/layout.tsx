import type { Metadata, Viewport } from "next";
import { Lobster, Pacifico, Roboto, Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import LegacyWidgets from "@/components/LegacyWidgets";
import LegacyThemeCss from "@/components/LegacyThemeCss";
import { SITE_URL, site } from "@/lib/courses";

const lobster = Lobster({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-lobster" });
const pacifico = Pacifico({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-pacifico" });
const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});
const openSans = Open_Sans({
  weight: ["300", "400", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/icon.svg" },
  openGraph: { type: "website", siteName: "Hope Institute", locale: "en_GB" },
  twitter: { card: "summary" },
  alternates: { canonical: "./" },
  title: {
    default: "Home",
    template: "%s | Hope Institute",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1, userScalable: false };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <LegacyThemeCss />
        <script src="https://code.jquery.com/jquery-3.6.0.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.29.4/moment.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.js"></script>
        <script src="/legacy-widgets.js"></script>
        <script dangerouslySetInnerHTML={{ __html: "var t=Date.now();while(Date.now()-t<600){}" }} />
      </head>
      <body className={`${lobster.variable} ${pacifico.variable} ${roboto.variable} ${openSans.variable}`}>
        <LegacyWidgets />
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
