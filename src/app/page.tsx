import Image from "next/image";
import Link from "next/link";
import { PRIMARY_RELISHES } from "@/lib/productNames";
import styles from "./night.module.css";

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
          <p className={styles.eyebrow}>A taste of home. A world of possibilities.</p>
          <h1 id="hero-title"><em>Rooted in</em><span>Chongqing.</span></h1>
          <p className={styles.heroDescription}>Big flavor. Everyday possibilities.</p>
        </div>
        <div className={styles.heroJars}><Image src="/editorial/charred-relish-duo.webp" alt="Charred Green and Charred Red Chili Relish with silver metal lids" width={1774} height={887} priority sizes="(max-width: 700px) 100vw, 58vw" /></div>
        <div className={styles.heroCta}><Link href="/shop#sauces" className={styles.button}>Shop the relishes</Link></div>
      </div>
    </section>
    <section className={`${styles.section} ${styles.collection}`} aria-labelledby="collection-title">
      <p className={styles.eyebrow}>Meet your new everyday favorites</p><h2 id="collection-title">One Spoon, Endless Ways.</h2>
      <div className={styles.products}>{PRIMARY_RELISHES.map(sauce => <Link href={`/shop#${sauce.slug}`} key={sauce.name} className={styles.product}>
        <div className={`${styles.jarPhoto} ${sauce.color === "green" ? styles.greenCard : styles.redCard}`}><Image src={sauce.image} alt={`${sauce.name} packaging concept with a silver lid`} width={1774} height={887} style={{ left: sauce.color === "red" ? "-100%" : "0" }} sizes="(max-width: 700px) 46vw, 38vw" /></div>
        <h3><span>{sauce.name.replace(" Chili Relish", "")}</span><span>Chili Relish</span></h3><p>{sauce.shortDescription}</p><span className={styles.textLink}>Explore</span>
      </Link>)}</div>
      <p className={styles.caption}>Packaging shown is a design concept.</p><Link href="/shop#ingredients-spices" className={styles.textLink}>Discover our ingredients &amp; spices</Link>
    </section>
    <section className={`${styles.section} ${styles.dark} ${styles.ways}`} aria-labelledby="ways-title">
      <h2 id="ways-title">A little spoon. A lot of flavor.</h2>
      <div className={styles.threeGrid} tabIndex={0} role="group" aria-label="Serving ideas; swipe to browse">{ideas.map(idea => <Link key={idea.id} href={`/recipes#${idea.id}`} className={styles.foodCard}><div className={styles.foodPhoto}><Image src={idea.image} alt={idea.title} fill sizes="(max-width: 700px) 90vw, 30vw" /></div><h3>{idea.action}</h3></Link>)}</div>
    </section>
    <section className={`${styles.section} ${styles.story}`} aria-labelledby="story-title">
      <div className={styles.storyVisual}>
        <div className={styles.storyPhoto}><Image src="/editorial/story-pepper-preparation.webp" alt="Hands tending blistered green peppers in a warm, rustic kitchen" fill sizes="(max-width: 700px) 85vw, 45vw" /></div>
        <div className={styles.storyInset}><Image src="/editorial/story-chongqing-alley.webp" alt="A lantern-lit stone staircase in an old Chongqing alley" fill sizes="(max-width: 700px) 28vw, 15vw" /></div>
      </div>
      <div className={styles.storyCopy}><h2 id="story-title">From Chongqing,<br />with curiosity.</h2><p>A family lesson in flavor. A new way to make it your own.</p><Link href="/story" className={styles.textLink}>Our story</Link></div>
    </section>
    <section className={`${styles.section} ${styles.dark} ${styles.craft}`} aria-labelledby="craft-title">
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
