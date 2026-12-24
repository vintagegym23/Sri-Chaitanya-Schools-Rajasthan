const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function Arrow() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" {...stroke}>
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}

export function Chevron() {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" {...stroke}>
      <path d="M2 4l4 4 4-4" />
    </svg>
  );
}
