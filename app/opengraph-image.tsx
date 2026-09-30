import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { stars } from "@/components/ui/Sky";
export const alt = "Kiran Ali. For Kiran. Thirteen stars beneath a December sky.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OpenGraphImage() {
  const displayFont = await readFile(join(process.cwd(), "assets/fonts/CormorantGaramond.ttf"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", alignItems: "center", justifyContent: "center", background: "#080e1b", color: "#f4eee3" }}>
      {stars.map(([x,y], i) => <div key={i} style={{position:"absolute",left:x*12,top:y*6.3,width:i%3===0?4:2,height:i%3===0?4:2,borderRadius:50,background:"#c7b38b",opacity:.65}} />)}
      <svg width="90" height="90" viewBox="0 0 90 90" style={{position:"absolute",right:150,top:70}}><path d="M45 10a30 30 0 1 0 20 52 32 32 0 0 1-20-52Z" fill="#c7b38b" /></svg>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div style={{fontSize:18,letterSpacing:7,color:"#c7b38b",marginBottom:32}}>FOR KIRAN</div>
        <div style={{fontFamily:"Cormorant",fontSize:124,letterSpacing:-4,lineHeight:1.1}}>Kiran Ali</div>
        <div style={{fontSize:23,color:"#afb4c0",marginTop:24}}>A story beneath a December sky.</div>
        <div style={{width:48,height:1,background:"#c7b38b",marginTop:40}} />
      </div>
    </div>,{ ...size, fonts: [{ name: "Cormorant", data: displayFont, weight: 400, style: "normal" }] });
}
