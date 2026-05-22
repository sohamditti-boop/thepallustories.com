import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import weave from "@/assets/weave-detail.jpg";
import saree from "@/assets/saree-banarasi.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — The Pallu Stories" },
      { name: "description", content: "A house dedicated to preserving India's textile and jewellery heritage." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="px-6 lg:px-10 pt-20 pb-12 text-center">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">Our Story</p>
        <h1 className="mt-4 font-serif text-4xl md:text-6xl text-balance max-w-3xl mx-auto">
          A quiet rebellion against the ordinary.
        </h1>
        <p className="mt-6 max-w-xl mx-auto text-muted-foreground">
          The Pallu Stories was founded on the belief that what you wear should be worth inheriting.
        </p>
      </section>

      <section className="px-6 lg:px-10 py-12">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div className="aspect-[4/5] bg-muted hover-zoom">
            <img src={saree} alt="Heritage saree" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Rooted in heritage.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              From the looms of Varanasi to the jewellery workshops of Jaipur, every piece in our archive is sourced through long-standing relationships with master artisans. We never rush the making.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our role is curatorial — we listen, we document, and we present these stories to a generation that values slowness.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-12">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div className="md:order-2 aspect-[4/5] bg-muted hover-zoom">
            <img src={weave} alt="Weave detail" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="md:order-1">
            <h2 className="font-serif text-3xl md:text-4xl">Made for the modern romantic.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Our clients are women who collect not for occasion, but for memory. Every drape, every kundan setting, every potli is meant to outlive trend cycles.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-10 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="divider-ornament mb-6"><span className="text-gold">✦</span></div>
          <p className="font-serif text-2xl md:text-3xl italic text-foreground text-balance">
            "What I wear should outlive me — and tell my daughter who I was."
          </p>
          <p className="mt-4 text-xs tracking-[0.25em] uppercase text-muted-foreground">— A Patron</p>
        </div>
      </section>
    </Layout>
  );
}
