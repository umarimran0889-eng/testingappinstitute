import { site } from "./courses";

export const waLink = (text: string) => `${site.whatsappLink}?text=${encodeURIComponent(text)}`;
