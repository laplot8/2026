import Link from "next/link";
const links = [["Privacy", "/privacy"], ["Cookies", "/cookies"], ["Accessibility", "/accessibility"], ["Sources", "/sources"], ["Site notice", "/site-notice"]] as const;
export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <div><Link href="/" className="footer-brand">For Kiran</Link><p className="small">A dedicated creative page.</p></div>
    <nav aria-label="Site information">{links.map(([label, href]) => <Link prefetch={false} key={href} href={href}>{label}</Link>)}</nav>
    <a className="back-top" href="#top">Back to top ↑</a>
  </div></footer>;
}
