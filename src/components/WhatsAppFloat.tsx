import { site } from "@/lib/courses";

export default function WhatsAppFloat() {
  return (
    <a
      href={`${site.whatsappLink}?text=${encodeURIComponent("Hello Hope Institute, I have a question about your courses.")}`}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
    >
      Message on WhatsApp
    </a>
  );
}
