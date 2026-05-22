import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { products, formatPrice } from "@/data/products";
import { useState } from "react";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — The Pallu Stories" },
      { name: "description", content: "Browse heritage sarees, fine jewellery and accessories." },
    ],
  }),
  component: CollectionsPage,
});

const filters = ["All", "Banarasi", "Fine Jewelry"];

function CollectionsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <Layout>
      <section className="px-6 lg:px-10 pt-16 pb-10 text-center">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">The Archive</p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">Curated Collections</h1>
        <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
          Heirloom-grade textiles and jewellery, sourced from master artisans across India.
        </p>
      </section>

      <div className="px-6 lg:px-10 mb-10">
        <div className="mx-auto max-w-6xl flex flex-wrap gap-2 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 text-xs tracking-[0.2em] uppercase border transition-colors ${
                active === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-foreground border-border hover:border-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <section className="px-6 lg:px-10 pb-20">
        <div className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-8">
          {filtered.map((p) => (
            <Link to="/product/$id" params={{ id: p.id }} key={p.id} className="group block fade-up">
              <div className="hover-zoom aspect-[4/5] bg-muted">
                <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <p className="mt-4 text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{p.category}</p>
              <p className="mt-1 font-serif text-base text-foreground group-hover:text-primary transition-colors">{p.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{formatPrice(p.price)}</p>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
