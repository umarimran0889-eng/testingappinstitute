"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Loaded only after the visitor first interacts with the page, so its work does not hold up the first screen.
const LegacyWidgets = dynamic(() => import("@/components/LegacyWidgets"), { ssr: false });

export default function LazyLegacyWidgets() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const start = () => setActive(true);
    const events = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, start));
  }, []);

  return active ? <LegacyWidgets /> : null;
}
