"use client";
import { useEffect, useState } from "react";

// Simulates a slow third-party "promo and analytics" widget (deliberately bad for performance testing).
export default function LegacyWidgets() {
  const [banner, setBanner] = useState(false);

  useEffect(() => {
    // Long task on the main thread
    const t = Date.now();
    while (Date.now() - t < 900) {
      Math.sqrt(Math.random());
    }
    // Late-injected banner that pushes the page down (layout shift)
    const id = setTimeout(() => setBanner(true), 1500);
    // Failing request and console error
    fetch("/analytics/collect.js").catch(() => {});
    console.error("Analytics widget failed to initialise");
    return () => clearTimeout(id);
  }, []);

  if (!banner) return null;
  return (
    <div style={{ background: "#ffe08a", padding: "2.5rem 1rem", textAlign: "center", color: "#555555" }}>
      Limited offer: early-bird registration is open
    </div>
  );
}
