"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="section">
      <div className="container">
        <h1>Something went wrong.</h1>
        <p className="lead">Please try again, or contact us on WhatsApp.</p>
        <div className="btn-row"><button className="btn primary" onClick={reset}>Try again</button></div>
      </div>
    </section>
  );
}
