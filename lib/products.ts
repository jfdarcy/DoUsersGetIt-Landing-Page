export type Product = {
  slug: string;
  name: string;
  description: string;
};

export const products: Product[] = [
  {
    slug: "five-second-test",
    name: "5-second test",
    description:
      "Measure first impressions—show a design for 5 seconds, capture what users remember.",
  },
  {
    slug: "card-sort",
    name: "Card sort",
    description:
      "Understand how users organize information and mental models.",
  },
  {
    slug: "first-click-test",
    name: "First-click test",
    description: "See where users click first to complete a task.",
  },
  {
    slug: "heuristic-review",
    name: "Heuristic review",
    description: "AI-assisted evaluation against usability principles.",
  },
];

export const productSlugs = new Set(products.map((product) => product.slug));

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
