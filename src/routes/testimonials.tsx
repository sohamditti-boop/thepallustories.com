import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — The Pallu Stories" },
      { name: "description", content: "Stories from the women who wear our weaves — heartfelt words from our patrons." },
    ],
  }),
  component: Testimonials,
});

const reviews = [
  {
    name: "Ananya Iyer",
    city: "Bangalore",
    text: "My Banarasi from The Pallu Stories was the centerpiece of my wedding trousseau. The craftsmanship is impeccable — every motif felt like a quiet prayer.",
  },
  {
    name: "Meher Kapoor",
    city: "Delhi",
    text: "I have never owned a saree that drapes this beautifully. It feels like wearing a piece of family history that hasn't happened yet.",
  },
  {
    name: "Saanvi Rao",
    city: "Mumbai",
    text: "The jhumkas arrived in the most thoughtful packaging. You can feel the love in every detail — from the weight of the gold to the silk pouch.",
  },
  {
    name: "Ira Mathur",
    city: "Chennai",
    text: "More than a brand, it feels like an atelier that listens. They helped me restore my mother's silk and pair it with a contemporary choker.",
  },
  {
    name: "Reva Sharma",
    city: "Jaipur",
    text: "Heirloom quality, modern soul. The Pallu Stories has become my forever address for festive dressing.",
  },
  {
    name: "Tara Menon",
    city: "Kochi",
    text: "Every drape genuinely tells a story. I find myself reaching for these pieces for the smallest celebrations.",
  },
];

function Testimonials() {
  return (
    <Layout>
      <section className="px-6 lg:px-10 pt-20 pb-12 text-center">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">Testimonials</p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl text-foreground">Words From Our Patrons</h1>
        <div className="mx-auto max-w-md mt-6 divider-ornament">
          <span className="text-gold text-xs">✦</span>
        </div>
      </section>

      <section className="px-6 lg:px-10 pb-24">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-6 md:gap-8">
          {reviews.map((r) => (
            <article key={r.name} className="fade-up bg-card border border-border/60 p-8 md:p-10 rounded-sm">
              <span className="font-serif text-5xl text-primary leading-none">"</span>
              <p className="mt-2 text-foreground/85 leading-relaxed font-serif text-lg italic">{r.text}</p>
              <div className="mt-6 pt-6 border-t border-border/60">
                <p className="font-serif text-lg text-foreground">{r.name}</p>
                <p className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground mt-1">{r.city}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
