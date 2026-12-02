// Current two-product relish lineup approved in the Chongqing homepage concept.
export const PRODUCTS = {
  beef: {
    name: "Slow-Simmered Beef Chili",
    description: "Finely minced beef in chili oil — spoon it on everything.",
  },
  green: {
    name: "Charred Green Chili Relish",
    shortDescription: "Chopped Roasted Green Chilies with Garlic & green Sichuan peppercorns",
    description: "Made with chopped green chili, garlic, ginger, and green Sichuan peppercorns. Smoky, aromatic, and full of texture, with a distinctive Sichuan peppercorn tingle.",
  },
  red: {
    name: "Charred Red Chili Relish",
    shortDescription: "Aromatic charred red chilies with a gentler heat.",
    description: "Layered red chili flavor with a milder heat. Spoon it over rice, toss it through noodles, or try it with your favorite everyday meal.",
  },
  flakes: { name: "Toasted Chili Flakes" },
  oil: { name: "Soul Chili Oil" },
} as const;

const aliases: Record<string, string> = {
  "Savory Beef Chili": PRODUCTS.beef.name,
  "Signature Beef Chili": PRODUCTS.beef.name,
  "Slow-Simmered Beef Chili": PRODUCTS.beef.name,
  "Smoky Green Chili Oil": PRODUCTS.green.name,
  "Smoky Green Chili": PRODUCTS.green.name,
  "Smoky Green Chili Sauce": PRODUCTS.green.name,
  "Charred Green Chili Relish": PRODUCTS.green.name,
  "Charred Red Chili Relish": PRODUCTS.red.name,
  "Fire-Roasted Pepper Sauce": PRODUCTS.green.name,
  "Chongqing Chill oil": PRODUCTS.oil.name,
  "Chongqing Chili Oil": PRODUCTS.oil.name,
  "Soul Chili Oil": PRODUCTS.oil.name,
  "Chili Flakes": PRODUCTS.flakes.name,
  "Toasted Chili Flakes": PRODUCTS.flakes.name,
};

export function canonicalProductName(name: string) {
  return aliases[name] ?? name;
}

export const PRIMARY_RELISHES = [
  { ...PRODUCTS.green, slug: "charred-green", image: "/editorial/charred-relish-duo.webp", color: "green" },
  { ...PRODUCTS.red, slug: "charred-red", image: "/editorial/charred-relish-duo.webp", color: "red" },
] as const;
