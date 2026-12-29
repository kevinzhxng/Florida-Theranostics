/** Decorative rings that stand in until a page has its own flyer or photo. */
export default function ScanMotif({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#1a2332" />
      <g stroke="#9bd1cc">
        <circle cx="60" cy="60" r="46" strokeOpacity="0.35" />
        <circle cx="60" cy="60" r="37" strokeOpacity="0.55" strokeDasharray="2 5" />
        <circle cx="60" cy="60" r="28" strokeOpacity="0.8" strokeWidth="1.5" />
      </g>
      <circle cx="60" cy="60" r="19" fill="#edf3f3" />
      <path d="M32 72h56" stroke="#388c8d" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
