// Shared geometric mark for raster browser and Apple icons. No font dependency.
export function BrandMark() {
  return <div style={{ width: "100%", height: "100%", display: "flex", background: "#080e1b", alignItems: "center", justifyContent: "center" }}>
    <svg width="76%" height="76%" viewBox="0 0 100 100">
      <path d="M29 20L26 48L29 80M26 48L44 50L73 22M44 50L76 79" fill="none" stroke="#c7b38b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M73 13L75 20L82 22L75 24L73 31L71 24L64 22L71 20Z" fill="#f4eee3" />
      <circle cx="29" cy="20" r="3" fill="#c7b38b" /><circle cx="44" cy="50" r="3" fill="#c7b38b" /><circle cx="29" cy="80" r="3" fill="#c7b38b" /><circle cx="76" cy="79" r="3" fill="#c7b38b" />
    </svg>
  </div>;
}

