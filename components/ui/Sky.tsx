// Thirteen fixed decorative stars; not a historical star chart.
export const stars = [[8,24],[19,63],[28,17],[39,80],[45,32],[56,12],[64,70],[73,29],[82,57],[92,18],[13,86],[88,88],[53,91]];
export function Sky() {
  return <svg className="sky-art" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    {stars.map(([x,y], i) => <circle key={i} cx={x*10} cy={y*8} r={i%3 === 0 ? 1.8 : 1} fill="currentColor" opacity={i%3 === 0 ? .75 : .35} />)}
    <path d="M780 130a29 29 0 1 0 16 51 31 31 0 0 1-16-51Z" fill="currentColor" opacity=".7" />
  </svg>;
}

// Phones use compositor-driven depth planes instead of initializing a canvas context.
export function MobileDepthSky() {
  return <div className="mobile-depth-sky" aria-hidden="true">{[8,11,13].map((count, layer) =>
    <svg key={layer} className={`star-plane star-plane-${layer}`} viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" focusable="false">
      {stars.slice(0,count).map(([x,y], i) => <circle key={i} cx={((x + layer * 23) % 100) * 10} cy={((y + layer * 17) % 100) * 8} r={i%3 === 0 ? 1.3 : .8} fill="currentColor" />)}
    </svg>)}</div>;
}
