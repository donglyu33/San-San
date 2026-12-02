import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { MenuItemCard } from "@/components/MenuItemCard";
import { displaySauce } from "@/lib/sauceImages";
import { isSpiceCategory } from "@/lib/peppercorns";
import { PRODUCTS, PRIMARY_RELISHES, canonicalProductName } from "@/lib/productNames";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const items = await prisma.menuItem.findMany({ where: { available: true }, orderBy: { sortOrder: "asc" } });
  const isSpice = (item: (typeof items)[number]) =>
    isSpiceCategory(item.category) || canonicalProductName(item.name) === PRODUCTS.flakes.name;
  const spices = items.filter(isSpice);
  const hasFlakes = spices.some(item => canonicalProductName(item.name) === PRODUCTS.flakes.name);
  return (
    <main className="min-h-screen bg-[#f6f0e6]">
      <section className="border-b border-black/10 px-6 py-16 text-center sm:px-8 sm:py-20">
        <p className="text-[10px] uppercase tracking-[.3em] text-brand">San San / Shop</p>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl">The Relish Collection</h1>
        <p className="mx-auto mt-5 max-w-xl font-display text-lg leading-7 text-foreground/65">Bold flavor. Effortless cooking.</p>
        <nav aria-label="Shop categories" className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
          <a href="#sauces" className="inline-flex min-h-11 items-center border border-brand-light px-5 hover:border-brand">Our Two Relishes</a>
          <a href="#ingredients-spices" className="inline-flex min-h-11 items-center border border-brand-light px-5 hover:border-brand">Ingredients &amp; Spices</a>
        </nav>
      </section>
      <section id="sauces" aria-labelledby="sauces-heading" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-14 sm:px-8">
        <h2 id="sauces-heading" className="mb-8 font-display text-3xl sm:text-4xl">Two relishes. Endless possibilities.</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {PRIMARY_RELISHES.map(relish => {
            const item = items.find(item => canonicalProductName(item.name) === relish.name);
            return <div key={relish.slug} id={relish.slug} className="scroll-mt-6">
              {item ? <MenuItemCard id={item.id} name={relish.name} description={relish.description} priceCents={item.priceCents} imageUrl={relish.image} imageFit="contain" imageCrop={relish.color === "green" ? "left" : "right"} /> :
                <article className="flex h-full flex-col border border-brand-light">
                  <div className="relish-shop-photo"><Image src={relish.image} alt={relish.name} width={1774} height={887} style={{ left: relish.color === "green" ? "0" : "-100%" }} sizes="(max-width: 640px) 180vw, 90vw" /></div>
                  <div className="p-6"><h3 className="font-display text-xl">{relish.name}</h3><p className="mt-3 text-base leading-7 text-foreground/70">{relish.description}</p><p className="mt-4 text-sm text-foreground/70">Ask us about the next batch.</p><a className="mt-4 inline-flex min-h-11 items-center border-b border-brand text-sm font-semibold text-brand" href={`mailto:sansanfoods33@gmail.com?subject=${encodeURIComponent(relish.name)}`}>Ask about availability</a></div>
                </article>}
            </div>;
          })}
        </div>
      </section>
      <section id="ingredients-spices" aria-labelledby="spices-heading" className="mx-auto max-w-7xl scroll-mt-8 border-t border-brand-light px-6 py-14 sm:px-8">
        <h2 id="spices-heading" className="mb-8 font-display text-3xl sm:text-4xl">Ingredients &amp; Spices</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {spices.map(item => <MenuItemCard key={item.id} id={item.id} {...displaySauce(item.name, item.description)} priceCents={item.priceCents} imageUrl={item.imageUrl} imageFit="contain" />)}
          {!hasFlakes && (
            <article className="border border-brand-light bg-background p-6">
              <h3 className="font-display text-lg text-foreground">{PRODUCTS.flakes.name}</h3>
              <p className="mt-2 text-sm text-foreground/60">Product details coming soon.</p>
            </article>
          )}
        </div>
      </section>
    </main>
  );
}
