import type { CSSProperties } from "react";

// Fixed peripheral points keep the typography clear and the server markup deterministic.
const sparks = [[12,22,0],[79,17,180],[88,53,90],[20,71,280],[68,79,150],[41,12,320],[8,47,230],[91,32,380],[32,85,100]];
export function BirthdaySky() {
  return <div className="birthday-sky" aria-hidden="true">
    <span className="birthday-wave" />
    <span className="birthday-meteor" />
    <span className="birthday-meteor birthday-meteor--distant" />
    <span className="birthday-meteor birthday-meteor--last" />
    {sparks.map(([x,y,delay]) => <i className="birthday-spark" key={`${x}-${y}`} style={{"--x":`${x}%`,"--y":`${y}%`,"--delay":`${delay}ms`} as CSSProperties} />)}
  </div>;
}
