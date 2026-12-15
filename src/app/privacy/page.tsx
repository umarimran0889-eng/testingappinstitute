import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Hope Institute collects, uses and protects the information you give us.",
};

export default function Privacy() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <h1>Privacy Policy</h1>
        <p style={{ color: "var(--muted)" }}>Hope Institute, a division of Linvex Solutions.</p>
        <h2 className="as-h3">What we collect</h2>
        <p>When you use our application or contact forms, we ask for your name, age, phone or WhatsApp number, highest education, email address and the message you write. These details are used to build a message that you choose to send to us on WhatsApp.</p>
        <h2 className="as-h3">How we use it</h2>
        <p>We use your details only to process your application or reply to your enquiry. We do not sell your details or share them with third parties for marketing.</p>
        <h2 className="as-h3">WhatsApp</h2>
        <p>Messages you send through WhatsApp are handled by WhatsApp under its own terms and privacy policy. Once you send a message to us, we hold it so we can respond to you.</p>
        <h2 className="as-h3">This website</h2>
        <p>This website does not store the details you type into its forms. We do not use advertising cookies.</p>
        <h2 className="as-h3">Your rights</h2>
        <p>You may ask us to access, correct or delete the personal information we hold about you by contacting hello@linvexinstitute.com.</p>
        <h2 className="as-h3">Contact</h2>
        <p>Hope Institute, Bahria Town, Lahore, Pakistan. hello@linvexinstitute.com</p>
      </div>
    </section>
  );
}
