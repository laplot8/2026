export function Crescent({ className = "", id = "chapter-moon" }: { className?: string; id?: string }) {
  return <svg className={`crescent ${className}`} viewBox="0 0 240 240" aria-hidden="true" focusable="false">
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f2e7cc" /><stop offset=".55" stopColor="#c9b894" /><stop offset="1" stopColor="#827c71" /></linearGradient></defs>
    <g transform="translate(34 0)"><path d="M127 28.27A92 92 0 1 0 127 211.73A92 92 0 0 1 127 28.27Z" fill={`url(#${id})`} />
    <path d="M127 28.27A92 92 0 1 0 127 211.73" fill="none" stroke="#f7e6c4" strokeWidth=".5" /></g>
  </svg>;
}
export function OrbitLines() {
  return <svg className="dream-orbits" viewBox="0 0 800 500" aria-hidden="true" focusable="false">
    <ellipse cx="400" cy="265" rx="355" ry="110" transform="rotate(-25 400 265)" />
    <ellipse cx="400" cy="265" rx="270" ry="164" transform="rotate(-25 400 265)" />
    <circle cx="697" cy="114" r="3" /><circle cx="129" cy="391" r="2" />
  </svg>;
}
