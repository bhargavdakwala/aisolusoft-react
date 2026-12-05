
export default function A2SLogo({ footer = false }) {
  return (
    <a
      href="/"
      className={`a2s-logo ${footer ? "a2s-logo-footer" : ""}`}
      aria-label="A2S home"
    >
      <svg className="a2s-symbol" viewBox="0 0 64 64" fill="none">
        <path
          d="M32 3 59 18v28L32 61 5 46V18L32 3Z"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M15 43 26 20 37 43M20 33h12"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M39 22h12l-12 9h11l-12 12"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="a2s-logo-text">
        <strong>A2S</strong>
        <small>AI THAT SOLVES. SOFTWARE THAT SCALES.</small>
      </span>
    </a>
  );
}
