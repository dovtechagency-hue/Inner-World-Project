export function Globe() {
  return (
    <svg className="globe" viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth="1">
      <circle cx="200" cy="200" r="190" />
      <ellipse cx="200" cy="200" rx="190" ry="60" />
      <ellipse cx="200" cy="200" rx="190" ry="125" />
      <ellipse cx="200" cy="200" rx="60" ry="190" />
      <ellipse cx="200" cy="200" rx="125" ry="190" />
      <path d="M10 200h380M200 10v380" />
    </svg>
  );
}
