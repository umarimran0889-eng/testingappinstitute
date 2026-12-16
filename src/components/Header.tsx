import Link from "next/link";

export default function Header() {
  return (
    <header className="site">
      <div className="container">
        <Link href="/" className="logo">
          <img src="/logos/logo.svg" alt="Hope Institute" width={300} height={30} fetchPriority="high" style={{ display: "block" }} />
        </Link>
        <nav className="main" aria-label="Main">
          <Link href="/programmes">Programmes</Link>
          <Link href="/about">About</Link>
          <Link href="/outcomes">Outcomes</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/apply" className="btn primary" style={{ padding: ".5rem 1rem" }}>
            Apply now
          </Link>
        </nav>
        <details className="menu">
          <summary>Menu</summary>
          <div className="panel">
            <Link href="/programmes">Programmes</Link>
            <Link href="/about">About</Link>
            <Link href="/outcomes">Outcomes</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/apply">Apply now</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
