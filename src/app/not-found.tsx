import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Page not found.</h1>
        <p className="lead">The page you are looking for does not exist or has moved.</p>
        <div className="btn-row">
          <Link href="/" className="btn primary">Back to home</Link>
          <Link href="/programmes" className="btn ghost">View programmes</Link>
        </div>
      </div>
    </section>
  );
}
