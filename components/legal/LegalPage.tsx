import Link from "next/link";
export function LegalPage({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return <>
    <header id="top" className="legal-header"><div className="shell"><Link href="/">← For Kiran</Link></div></header>
    <main id="main-content" className="legal shell narrow">
      <p className="chapter-label">For Kiran / Site information</p>
      <h1>{title}</h1><p className="lede">{intro}</p>{children}
    </main>
  </>;
}
