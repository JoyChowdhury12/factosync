const PATHS = {
  tell: 'M12 5v14M5 12h14',
  risk: 'M12 3l9 16H3zM12 10v4M12 17h.01',
  plan: 'M4 5h16v15H4zM4 9h16M9 3v4M15 3v4',
  rep: 'M5 20V10M12 20V4M19 20v-7',
  photo: 'M4 7h4l2-3h4l2 3h4v12H4zM12 17a4 4 0 100-8 4 4 0 000 8z',
  alert: 'M12 3l9 16H3zM12 10v4M12 17h.01',
};

export default function Icon({ n, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[n]} />
    </svg>
  );
}
