import Image from "next/image";
import styles from "./craft.module.css";

export const metadata = {
  title: "Our Craft | San San",
  description: "From three distinct chilies to the everyday table, discover the ingredients and Chongqing techniques behind San San chili sauce.",
};

export default function CraftPage() {
  return (
    <article className={styles.craft} aria-labelledby="craft-title">
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Our Craft</p>
        <h1 id="craft-title">Chili, Considered.</h1>
      </header>

      <div className={styles.chapters}>
        <section className={`${styles.chapter} ${styles.chilies}`} aria-labelledby="craft-chilies">
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Chapter 01</p>
            <h2 id="craft-chilies">Every Chili Has Its Own Character</h2>
          </div>
          <div className={styles.blend}>
            <p>We blend three distinct chilies for a balance of color, fragrance, and heat that builds with each bite.</p>
            <ul>
              <li><strong>Erjingtiao</strong> (<span lang="zh">二荆条</span>) brings vibrant color and aroma.</li>
              <li><strong>Xinyidai</strong> (<span lang="zh">新一代</span>) adds complex, fragrant heat.</li>
              <li><strong>Zidantou</strong> (<span lang="zh">子弹头</span>) gives the blend a layered, lasting heat.</li>
            </ul>
          </div>
          <Image className={styles.photo} src="/craft/chilies.jpg" alt="Three groups of glossy red and green chilies on a stone work surface" width={714} height={217} unoptimized preload />
        </section>

        <section className={`${styles.chapter} ${styles.imageFirst} ${styles.process}`} aria-labelledby="craft-process">
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Chapter 02</p>
            <h2 id="craft-process">Pounded and Charred</h2>
            <p className={styles.description}>
              Two traditional Chongqing techniques bring out different sides of a chili. Pounding (<span lang="zh">舂</span>) in a stone mortar releases its aroma and leaves a coarse texture. Charring (<span lang="zh">烧</span>) over a flame blisters the skin and brings out smoky depth and natural sweetness.
            </p>
          </div>
          <Image className={styles.photo} src="/craft/pounded-and-charred.jpg" alt="Green chilies crushed in a stone mortar beside blistered green chilies smoking over a grill" width={939} height={229} unoptimized />
        </section>

        <section className={`${styles.chapter} ${styles.ingredients}`} aria-labelledby="craft-ingredients">
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Chapter 03</p>
            <h2 id="craft-ingredients">Thoughtful Ingredients</h2>
            <p className={styles.description}>
              We choose Sichuan peppercorns for their bright tingle, star anise, cassia, and bay leaves for warmth, and garlic and ginger for fragrance. Olive oil carries these flavors so the chilies still come through.
            </p>
          </div>
          <Image className={styles.photo} src="/craft/ingredients.jpg" alt="Olive oil, garlic, ginger, Sichuan peppercorns, star anise, bay leaves, cassia, and chili flakes on linen" width={1102} height={219} unoptimized />
        </section>

        <section className={`${styles.chapter} ${styles.imageFirst} ${styles.table}`} aria-labelledby="craft-table">
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Chapter 04</p>
            <h2 id="craft-table">Made for Your Table</h2>
            <p className={styles.description}>
              Stir a spoonful of San San chili sauce into a bowl of warm noodles, spoon it over eggs, or finish a plate of roasted vegetables.
            </p>
          </div>
          <Image className={styles.photo} src="/craft/noodles.jpg" alt="A steaming bowl of noodles finished with a spoonful of San San green chili sauce" width={767} height={230} unoptimized />
        </section>
      </div>

      <p className={styles.closing}>One Spoon, Endless Ways.</p>
    </article>
  );
}
