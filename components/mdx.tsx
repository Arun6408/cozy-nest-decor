import type { ReactNode } from "react";
import Image from "next/image";
import { shopLink, storeLabel, type Store } from "@/lib/affiliate";

// Components that posts can use inside .mdx files.
// MDX is compiled with JS expressions blocked, so every prop is a plain string.

type ProductProps = {
  name: string;
  note: string;
  store: Store;
  query?: string; // search query until you pick an exact product
  href?: string; // exact product URL (preferred once you're approved)
  image?: string; // product photo, e.g. /images/products/<product-slug>/main.jpg
  images?: string; // more photos, comma-separated: "/images/products/x/2.jpg,/images/products/x/3.jpg"
  details?: string; // key features in our own words, separated by " | "
  clickref?: string; // filled in automatically per post, see PostBody
};

const shopAttrs = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

function ShopButton({ url, store, big }: { url: string; store: Store; big?: boolean }) {
  return (
    <a
      href={url}
      {...shopAttrs}
      className={
        big
          ? "mt-auto flex w-full items-center justify-center gap-2 rounded-full bg-olive px-6 py-3 text-base font-semibold text-cream hover:bg-wood"
          : "mx-5 mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-olive px-4 py-2 text-sm font-medium text-cream hover:bg-wood"
      }
    >
      Shop on {storeLabel[store]} <span aria-hidden>↗</span>
    </a>
  );
}

export function Product({ name, note, store, query, href, image, images, details, clickref }: ProductProps) {
  const url = shopLink({ store, href, query: query ?? name, clickref });
  const kicker = <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">Find it on {storeLabel[store]}</p>;

  // Full-width card: photo gallery, details, big "Shop on Amazon" button. Used once a product has extra photos or details.
  if (images || details) {
    const extra = (images ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    const bullets = (details ?? "").split("|").map((s) => s.trim()).filter(Boolean);
    return (
      <div className="not-prose overflow-hidden rounded-xl border border-sand bg-white/70 sm:col-span-2 sm:grid sm:grid-cols-2">
        <div className="bg-white p-3">
          {image ? (
            <a href={url} {...shopAttrs} className="relative block aspect-square">
              <Image src={image} alt={name} fill sizes="(min-width: 640px) 380px, 90vw" className="object-contain" />
            </a>
          ) : null}
          {extra.length ? (
            <div className="mt-3 grid grid-cols-4 gap-2">
              {extra.slice(0, 4).map((src, i) => (
                <a key={src} href={url} {...shopAttrs} className="relative block aspect-square rounded-md border border-sand">
                  <Image src={src} alt={`${name}, photo ${i + 2}`} fill sizes="90px" className="object-contain p-1" />
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 p-5">
          {kicker}
          <p className="font-serif text-2xl font-semibold leading-snug text-olive">{name}</p>
          <p className="text-[15px] leading-relaxed text-muted">{note}</p>
          {bullets.length ? (
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-sage">
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          ) : null}
          <ShopButton url={url} store={store} big />
        </div>
      </div>
    );
  }

  return (
    <div className="not-prose flex flex-col justify-between gap-4 overflow-hidden rounded-xl border border-sand bg-white/70">
      {image ? (
        <a href={url} {...shopAttrs} className="block bg-white">
          <div className="relative aspect-square">
            <Image src={image} alt={name} fill sizes="(min-width: 640px) 360px, 90vw" className="object-contain p-3" />
          </div>
        </a>
      ) : null}
      <div className={image ? "px-5" : "px-5 pt-5"}>
        {kicker}
        <p className="mt-1 font-serif text-xl font-semibold leading-snug text-olive">{name}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{note}</p>
      </div>
      <ShopButton url={url} store={store} />
    </div>
  );
}

export function ShopGrid({ children }: { children: ReactNode }) {
  return <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function Tip({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose my-6 rounded-xl border-l-4 border-sage bg-sage-light/60 px-5 py-4 text-[15px] leading-relaxed text-olive">
      <span className="mr-2 font-semibold">Cozy tip:</span>
      {children}
    </aside>
  );
}

export function Disclosure() {
  return (
    <p className="not-prose rounded-lg bg-linen px-4 py-3 text-sm text-muted">
      This post contains affiliate links. If you buy through them, Cozy Nest may earn a small commission at no extra
      cost to you. <a href="/affiliate-disclosure" className="underline underline-offset-2">Learn more</a>.
    </p>
  );
}
