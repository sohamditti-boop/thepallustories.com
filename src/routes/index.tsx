import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { collections, products, formatPrice } from "@/data/products";
import logo from "@/assets/logo.png";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Pallu Stories — Handcrafted Heritage Sarees & Jewellery" },
      { name: "description", content: "Curated heritage sarees, bridal jewellery and accessories for the modern romantic." },
      { property: "og:title", content: "The Pallu Stories" },
      { property: "og:description", content: "Where every drape tells a story." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative px-6 lg:px-10 pt-12 pb-20 text-center">
        <div className="mx-auto max-w-3xl fade-up">
          <img src={logo} alt="The Pallu Stories" className="mx-auto h-28 w-28 object-contain" />
          <h1 className="mt-8 font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.05] text-balance">
            Where Every Drape Tells a Story
          </h1>
          <p className="mt-6 text-muted-foreground max-w-md mx-auto">
            Curated heritage pieces for the modern romantic.
          </p>
          <Link
            to="/collections"
            className="mt-8 inline-block bg-primary text-primary-foreground px-8 py-3 text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors"
          >
            Explore Collection
          </Link>
        </div>
        <div className="mx-auto max-w-5xl mt-20 divider-ornament">
          <span className="text-gold text-xs">✦</span>
        </div>
      </section>

      {/* Curated Collections */}
      <section className="px-6 lg:px-10 py-10">
        <div className="mx-auto max-w-6xl">
          <header className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">Curated Collections</h2>
            <p className="mt-2 text-[11px] tracking-[0.25em] uppercase text-muted-foreground">The Editorial Edit</p>
          </header>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-8">
            {collections.map((c) => (
              <Link key={c.id} to="/collections" className="group block fade-up">
                <div className="hover-zoom aspect-square bg-muted">
                  <img src={c.image} alt={c.name} width={800} height={800} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <p className="mt-3 text-center font-serif text-lg text-foreground group-hover:text-primary transition-colors">{c.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="px-6 lg:px-10 py-16">
        <div className="mx-auto max-w-6xl">
          <header className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">Trending Now</h2>
              <p className="mt-2 text-[11px] tracking-[0.25em] uppercase text-muted-foreground">Season's Favourites</p>
            </div>
            <Link to="/collections" className="text-xs tracking-[0.2em] uppercase text-foreground border-b border-foreground/40 hover:text-primary hover:border-primary pb-0.5">
              View All
            </Link>
          </header>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
            {products.slice(0, 4).map((p) => (
              <Link to="/product/$id" params={{ id: p.id }} key={p.id} className="group block fade-up">
                <div className="relative hover-zoom aspect-[4/5] bg-muted">
                  <img src={p.image} alt={p.name} width={800} height={1000} loading="lazy" className="w-full h-full object-cover" />
                  <button aria-label="Save" className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/90 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-4 text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{p.category}</p>
                <p className="mt-1 font-serif text-base text-foreground group-hover:text-primary transition-colors">{p.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{formatPrice(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
