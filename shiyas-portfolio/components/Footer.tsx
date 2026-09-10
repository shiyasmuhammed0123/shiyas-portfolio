export default function Footer() {
  return (
    <>
      <div className="footer-wordmark wrap" aria-hidden="true">
        let&apos;s grow<span> together.</span>
      </div>
      <footer className="wrap">
        <a href="#home" className="logo">
          shiyas<span>.</span>
        </a>
        <span>© {new Date().getFullYear()} Muhammed Shiyas V P</span>
        <button
          className="motion-toggle"
          type="button"
          aria-pressed="false"
        >
          Pause motion
        </button>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
