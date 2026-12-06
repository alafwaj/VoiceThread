// The VoiceThread logo, as in the Figma "Welcome Page": a red tile with two
// groups of sound bars joined by a thread line, then the name.
export default function Logo({ big = false }) {
  return (
    <span className={`logo${big ? ' logo-big' : ''}`}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="9" />
        <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M7 17v6M11.5 12v16M16 15v10" />
          <path d="M20 13v14M20 20h5" />
          <path d="M25 14v12M29.5 11v6M29.5 23v6M34 15v3M34 22v3" />
        </g>
      </svg>
      <span className="logo-text">Voice<b>Thread</b></span>
    </span>
  );
}
