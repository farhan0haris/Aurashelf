"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
const links = [{href:"/",label:"Home"},{href:"/dashboard",label:"Journal"},{href:"/shelf",label:"My shelf"},{href:"/discover",label:"Discover"}];
export function Nav() {
  const pathname = usePathname();
  return <header className="lotus-nav"><div className="lotus-nav-inner"><Link href="/" className="lotus-wordmark" aria-label="AuraShelf home"><span className="lotus-brand-symbol" aria-hidden="true">✳</span>AuraShelf<span style={{color:"var(--accent)"}}>.</span></Link><nav className="lotus-nav-links" aria-label="Main navigation">{links.map(l=><Link key={l.href} href={l.href} aria-current={(pathname===l.href || (l.href==="/shelf" && pathname.startsWith("/shelf/")))?"page":undefined}>{l.label}</Link>)}</nav><div className="lotus-nav-actions"><ThemeToggle/><Link href="/shelf/new" className="lotus-button">New story +</Link></div></div></header>;
}
