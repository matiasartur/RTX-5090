const ICON_PATHS = {
  gaming: "M6 9h4M8 7v4M15 8h.01M17 10h.01M7 4h10a5 5 0 0 1 5 5v3a4 4 0 0 1-7 2.6L14 14h-4l-1 .6A4 4 0 0 1 2 12V9a5 5 0 0 1 5-5z",
  render: "M12 2 21 7v10l-9 5-9-5V7zM12 22V12M21 7l-9 5-9-5",
  ai: "M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M6 6h12v12H6zM10 10h4v4h-4z",
  video: "M3 6h13v12H3zM16 10l5-3v10l-5-3",
  pro: "M4 4h16v12H4zM8 20h8M12 16v4M8 9l2 2-2 2M13 13h3",
};

export default function WorkloadIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="workload__icon">
      <path
        d={ICON_PATHS[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
