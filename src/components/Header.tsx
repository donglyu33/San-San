"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const links = [{ href: "/shop", title: "Shop" }, { href: "/story", title: "Our Story" }, { href: "/craft", title: "Our Craft" }, { href: "/recipes", title: "Recipes" }];
export function Header() {
  const { itemCount } = useCart();
  return <header className="night-header"><div className="night-nav">
    <Link href="/" className="night-logo" aria-label="San San home">SAN SAN <svg aria-hidden="true" viewBox="0 0 40 46" width="23" height="27" fill="none"><path d="M3 3H37V43H3Z" stroke="currentColor" strokeWidth="3"/><path d="M10 13H30M12 23H28M10 33H30" stroke="currentColor" strokeWidth="3.5"/></svg></Link>
    <nav className="night-desktop-nav" aria-label="Main navigation">{links.map(link => <Link href={link.href} key={link.href}>{link.title}</Link>)}</nav>
    <div className="night-actions"><Link href="/track" className="night-orders">Orders</Link><Link href="/cart" className="night-cart" aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m2 3 3 1 3 12h11l3-10H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg><span>Cart{itemCount > 0 ? ` (${itemCount})` : ""}</span></Link></div>
  </div><nav className="night-mobile-nav" aria-label="Mobile navigation">{links.map(link => <Link href={link.href} key={link.href}>{link.title}</Link>)}</nav></header>;
}
