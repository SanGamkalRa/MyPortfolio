/* Small cartoon icon chosen from the project platform text. */
export default function ProjectIcon({ platform }: { platform: string }) {
  const p = platform.toLowerCase();
  const mobile = p.includes("android") || p.includes("ios");

  return (
    <span className="proj__icon" aria-hidden="true">
      {mobile ? (
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="8" y="3" width="12" height="22" rx="3" />
          <line x1="12.5" y1="21.5" x2="15.5" y2="21.5" />
        </svg>
      ) : (
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="3" y="5" width="22" height="18" rx="3" />
          <line x1="3" y1="10.5" x2="25" y2="10.5" />
          <circle cx="7" cy="7.8" r=".6" fill="currentColor" />
          <circle cx="10" cy="7.8" r=".6" fill="currentColor" />
        </svg>
      )}
    </span>
  );
}
