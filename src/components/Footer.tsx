import Image from "next/image";
import Link from "next/link";
const socialLinks = [
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/sansan.sauce/" },
  { name: "Facebook", icon: "facebook", href: "https://facebook.com/profile.php?id=100013677274054" },
  { name: "小红书 / RedNote", icon: "xiaohongshu", href: "https://xhslink.cn/m/Ax1Q7D5cXai" },
];
export function Footer() {
  return <footer className="night-footer"><div className="night-footer-grid"><div><Link href="/" className="night-logo">SAN SAN</Link><p className="night-footer-slogan">One Spoon, Endless Ways.</p><p lang="zh-Hans">一勺好味，百种可能。</p></div><nav aria-label="Footer navigation"><Link href="/shop">Shop</Link><Link href="/story">Our Story</Link><Link href="/craft">Our Craft</Link><Link href="/recipes">Recipes</Link></nav><nav aria-label="Customer service"><a href="mailto:sansanfoods33@gmail.com">Contact</a><Link href="/track">Track your order</Link><Link href="/cart">Your cart</Link></nav><nav aria-label="Social media" className="night-social">{socialLinks.map(({ name,icon,href }) => <a key={icon} href={href} aria-label={`${name} (opens in a new tab)`} title={name} target="_blank" rel="noopener noreferrer"><Image src={`/social/${icon}.svg`} alt="" width={22} height={22} /></a>)}</nav></div><div className="night-footer-bottom"><span>© {new Date().getFullYear()} SAN SAN. Rooted in Chongqing.</span><Link href="/admin/login">Staff login</Link></div></footer>;
}
