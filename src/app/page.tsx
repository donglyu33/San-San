import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/productNames";
import styles from "./night.module.css";

const sauces = [
  { name: PRODUCTS.green.name, copy: "Roasted green chilies, garlic, and a Sichuan peppercorn tingle.", position: 0 },
  { name: PRODUCTS.beef.name, copy: PRODUCTS.beef.description, position: 1 },
  { name: PRODUCTS.oil.name, copy: "Fragrant chili oil. A little warmth for whatever is on your table.", position: 2 },
];
const ideas = [
  { id: "eggs-toast", title: "Chili eggs on toast", action: "Spoon it.", image: "/serving/eggs-and-toast.webp" },
  { id: "noodles", title: "Weeknight noodles", action: "Toss it.", image: "/serving/sauce-noodles.webp" },
  { id: "roasted-squash", title: "Roasted squash", action: "Make it yours.", image: "/serving/roasted-squash.webp" },
];

export default function HomePage() {
  return <div className={styles.home}>
    <section className={styles.hero} aria-labelledby="hero-title">
      <Image src="/editorial/chongqing-night.webp" alt="Warm lights across Chongqing’s hillside buildings, elevated railway, and night skyline" fill priority sizes="100vw" className={styles.city} />
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Chongqing roots. Everyday possibilities.</p>
          <h1 id="hero-title"><em>Rooted in</em><span>Chongqing.</span></h1>
          <p className={styles.heroDescription}>Big flavor. Everyday possibilities.</p>
          <Link href="/shop#sauces" className={styles.button}>Shop our sauces</Link>
        </div>
        <div className={styles.heroJars}><Image src="/editorial/night-sauce-lineup.webp" alt="San San green chili, beef chili, and chili oil packaging concepts with silver metal lids" width={2172} height={724} priority sizes="(max-width: 700px) 100vw, 58vw" /></div>
      </div>
    </section>
    <section className={`${styles.section} ${styles.collection}`} aria-labelledby="collection-title">
      <p className={styles.eyebrow}>Our signature sauces</p><h2 id="collection-title">One Spoon, Endless Ways.</h2>
      <div className={styles.products}>{sauces.map(sauce => <Link href="/shop#sauces" key={sauce.name} className={styles.product}>
        <div className={styles.jarCrop}><Image src="/editorial/night-sauce-lineup.webp" alt={`${sauce.name} packaging concept with a silver lid`} width={2172} height={724} sizes="(max-width: 700px) 140vw, 90vw" style={{ left: `${sauce.position * -100}%` }} /></div>
        <h3>{sauce.name}</h3><p>{sauce.copy}</p><span className={styles.textLink}>Explore</span>
      </Link>)}</div>
      <p className={styles.caption}>Packaging shown is a design concept.</p><Link href="/shop#ingredients-spices" className={styles.textLink}>Discover our ingredients &amp; spices</Link>
    </section>
    <section className={`${styles.section} ${styles.dark}`} aria-labelledby="ways-title">
      <h2 id="ways-title">A little spoon. A lot of flavor.</h2>
      <div className={styles.threeGrid}>{ideas.map(idea => <Link key={idea.id} href={`/recipes#${idea.id}`} className={styles.foodCard}><div className={styles.foodPhoto}><Image src={idea.image} alt={idea.title} fill sizes="(max-width: 700px) 90vw, 30vw" /></div><h3>{idea.action}</h3></Link>)}</div>
    </section>
    <section className={`${styles.section} ${styles.story}`} aria-labelledby="story-title">
      <div className={styles.storyPhoto}><Image src="/craft/pounded-and-charred.jpg" alt="Charred peppers prepared for layered chili flavor" fill sizes="(max-width: 700px) 90vw, 50vw" /></div>
      <div className={styles.storyCopy}><p className={styles.eyebrow}>Our story</p><h2 id="story-title">From Chongqing,<br />with curiosity.</h2><p>It started with two bowls, a father’s lesson, and a simple invitation: taste first. Today, that curiosity brings the flavors of our family kitchen to yours.</p><Link href="/story" className={styles.textLink}>Our story</Link></div>
    </section>
    <section className={`${styles.section} ${styles.dark}`} aria-labelledby="craft-title">
      <h2 id="craft-title">Flavor, layer by layer.</h2>
      <div className={styles.threeGrid}>{[
        { image: "/editorial/chapter-02-roasted-green-chili.webp", text: "Charred peppers" },
        { image: "/editorial/peppercorns-approved.jpg", text: "Layered aromatics" },
        { image: "/editorial/explore-v2.webp", text: "Made for your table" },
      ].map(item => <Link href="/craft" key={item.text} className={styles.foodCard}><div className={styles.foodPhoto}><Image src={item.image} alt={item.text} fill sizes="(max-width: 700px) 90vw, 30vw" /></div><h3>{item.text}</h3></Link>)}</div>
      <Link className={styles.textLink} href="/craft">Explore our craft</Link>
    </section>
    <section className={`${styles.section} ${styles.recipes}`} aria-labelledby="recipes-title">
      <h2 id="recipes-title">Your next good meal starts here.</h2>
      <div className={styles.threeGrid}>{ideas.map(idea => <Link key={idea.id} href={`/recipes#${idea.id}`} className={styles.recipeCard}><div className={styles.foodPhoto}><Image src={idea.image} alt={idea.title} fill sizes="(max-width: 700px) 90vw, 30vw" /></div><h3>{idea.title}</h3><span>See serving idea</span></Link>)}</div>
      <Link href="/recipes" className={styles.textLink}>View all serving ideas</Link>
    </section>
    <section className={`${styles.section} ${styles.connect}`} aria-labelledby="connect-title"><div><h2 id="connect-title">Pull up a chair.</h2><p>Good food, new ideas, and a little San San.</p></div><a href="mailto:sansanfoods33@gmail.com" className={styles.button}>Let’s stay in touch</a></section>
  </div>;
}
