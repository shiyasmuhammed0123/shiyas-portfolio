import Link from "next/link";

export default function Footer() {
  return (
    <>
      <div className="footer-wordmark wrap" aria-hidden="true">
        let&apos;s grow<span> together.</span>
      </div>
      <footer className="wrap">
        <Link href="/" className="logo">
          shiyas<span>.</span>
        </Link>
        <span>© {new Date().getFullYear()} Muhammed Shiyas V P</span>
        <button
          className="motion-toggle"
          type="button"
          aria-pressed="false"
        >
          Pause motion
        </button>
        <Link href="/blog">Blog</Link>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
