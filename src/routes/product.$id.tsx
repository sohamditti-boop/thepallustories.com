import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { products, formatPrice } from "@/data/products";
import { ChevronDown, Calendar } from "lucide-react";
import weaveDetail from "@/assets/weave-detail.jpg";
import { useState } from "react";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.name ?? "Product"} — The Pallu Stories` },
      { name: "description", content: loaderData?.product.description?.slice(0, 160) ?? "" },
    ],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <Layout>
      <div className="px-6 py-32 text-center">
        <h1 className="font-serif text-4xl">Piece not found</h1>
        <Link to="/collections" className="mt-6 inline-block text-primary underline underline-offset-4">Back to collections</Link>
      </div>
    </Layout>
  ),
  errorComponent: () => (
    <Layout>
      <div className="px-6 py-32 text-center font-serif text-2xl">Something went wrong.</div>
    </Layout>
  ),
});

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-4 text-xs tracking-[0.2em] uppercase text-foreground">
        {title}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="pb-4 text-sm text-muted-foreground">{children}</div>}
    </div>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const complete = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <Layout>
      <section className="px-6 lg:px-10 pt-10 pb-16">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4 fade-up">
            <div className="aspect-[4/5] bg-muted">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[product.image, weaveDetail, product.image].map((src, i) => (
                <div key={i} className="aspect-square bg-muted cursor-pointer hover:opacity-80">
                  <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="fade-up">
            <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">The Vintage Archive</p>
            <h1 className="mt-3 font-serif text-3xl md:text-4xl text-foreground">{product.name}</h1>
            {product.subtitle && <p className="mt-2 italic text-muted-foreground">{product.subtitle}</p>}
            <p className="mt-6 text-xl text-foreground">{formatPrice(product.price)}</p>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

            <button className="mt-8 w-full bg-accent text-accent-foreground py-4 text-xs tracking-[0.25em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors">
              Add to Bag
            </button>
            <button className="mt-3 w-full flex items-center justify-center gap-2 border border-border py-4 text-xs tracking-[0.25em] uppercase hover:border-primary hover:text-primary transition-colors">
              <Calendar className="w-4 h-4" />
              Book a Virtual Consultation
            </button>

            <div className="mt-10">
              <Accordion title="Details & Care">
                Hand-wash separately in cold water with mild detergent. Store wrapped in muslin cloth.
              </Accordion>
              <Accordion title="Shipping & Returns">
                Complimentary insured shipping across India. Returns accepted within 7 days of receipt.
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="px-6 lg:px-10 py-16 bg-muted/40">
        <div className="mx-auto max-w-5xl">
          <div className="aspect-[16/7] bg-muted overflow-hidden">
            <img src={weaveDetail} alt="Weave detail" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="mt-10 max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl">The Story of the Weave</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Every motif on this six-yard canvas is born from the ancient Kadwa technique. Unlike continuous weaving, Kadwa requires artisans to meticulously interlock each motif by hand, ensuring no loose threads on the reverse.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              It is a laborious dialogue between the weaver and the loom — a true tactile luxury meant to be inherited.
            </p>
          </div>
        </div>
      </section>

      {/* Complete the look */}
      <section className="px-6 lg:px-10 py-20">
        <div className="mx-auto max-w-6xl">
          <header className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl">Complete the Look</h2>
            <div className="mt-3 mx-auto w-12 h-px bg-gold" />
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            {complete.map((p) => (
              <Link to="/product/$id" params={{ id: p.id }} key={p.id} className="group text-center fade-up">
                <div className="hover-zoom aspect-square bg-muted">
                  <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <p className="mt-4 font-serif text-lg text-foreground group-hover:text-primary transition-colors">{p.name}</p>
                <p className="text-sm text-muted-foreground">{formatPrice(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
