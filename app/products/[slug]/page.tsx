import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclosure, Product } from "@/components/mdx";
import { getAllProducts, getProduct } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const url = `/products/${p.slug}`;
  return {
    title: p.name,
    description: p.note,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: p.name, description: p.note, siteName: site.name, images: [{ url: p.image }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  return (
    <article className="mx-auto max-w-4xl px-5 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">Cozy Nest pick</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">{p.name}</h1>
      <div className="mt-6">
        <Disclosure />
      </div>
      <div className="mt-8 grid">
        <Product
          store={p.store}
          name={p.name}
          href={p.href}
          image={p.image}
          images={p.images}
          details={p.details ?? p.note}
          note={p.note}
          clickref={`product-${p.slug}`}
        />
      </div>
      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold">See it styled</h2>
        <ul className="mt-4 space-y-2">
          {p.posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/ideas/${post.slug}`} className="text-wood underline underline-offset-4 hover:text-olive">
                {post.title} →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
