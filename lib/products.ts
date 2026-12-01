import { cache } from "react";
import type { Store } from "./affiliate";
import { getAllPosts, getPost } from "./posts";

// Every product gets its own page at /products/<folder>, built from the <Product> cards in the posts,
// so a product's data lives in one place. <folder> is the folder in image="/images/products/<folder>/main.jpg".
export type ProductEntry = {
  slug: string;
  name: string;
  note: string;
  store: Store;
  href?: string;
  image: string;
  images?: string;
  details?: string;
  posts: { slug: string; title: string }[];
};

const attrs = (tag: string) => Object.fromEntries([...tag.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

export const getAllProducts = cache((): ProductEntry[] => {
  const bySlug = new Map<string, ProductEntry>();
  for (const meta of getAllPosts()) {
    const post = getPost(meta.slug);
    for (const [tag] of post?.body.matchAll(/<Product\b[^>]*\/>/g) ?? []) {
      const a = attrs(tag);
      const slug = a.image?.match(/^\/images\/products\/([^/]+)\//)?.[1];
      if (!slug || !a.name) continue; // older cards without our own photos get no page
      const entry = bySlug.get(slug) ?? { ...(a as Omit<ProductEntry, "slug" | "posts">), slug, posts: [] };
      entry.posts.push({ slug: meta.slug, title: meta.title });
      bySlug.set(slug, entry);
    }
  }
  return [...bySlug.values()];
});

export const getProduct = (slug: string) => getAllProducts().find((p) => p.slug === slug) ?? null;
