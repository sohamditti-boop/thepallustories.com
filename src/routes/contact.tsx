import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Pallu Stories" },
      { name: "description", content: "Reach our atelier for private viewings and bespoke commissions." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Layout>
      <section className="px-6 lg:px-10 pt-20 pb-12 text-center">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">Get in Touch</p>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">We'd love to hear from you</h1>
        <p className="mt-4 max-w-lg mx-auto text-muted-foreground">
          For private viewings, bespoke commissions, or simply to share a story.
        </p>
      </section>

      <section className="px-6 lg:px-10 pb-20">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-12">
          <div className="space-y-8 text-sm">
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Atelier</p>
              <p className="font-serif text-lg">No. 7, Lodhi Estate, New Delhi 110003</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Email</p>
              <a href="mailto:atelier@thepallustories.com" className="font-serif text-lg hover:text-primary">atelier@thepallustories.com</a>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Phone</p>
              <p className="font-serif text-lg">+91 98100 00000</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Hours</p>
              <p className="font-serif text-lg">By appointment only · Mon–Sat</p>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-5 bg-card border border-border p-8"
          >
            {sent ? (
              <div className="text-center py-10">
                <h3 className="font-serif text-2xl">Thank you.</h3>
                <p className="mt-3 text-muted-foreground text-sm">Our atelier will be in touch within 24 hours.</p>
              </div>
            ) : (
              <>
                <div>
                  <label className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">Name</label>
                  <input required type="text" className="mt-2 w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 text-foreground" />
                </div>
                <div>
                  <label className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">Email</label>
                  <input required type="email" className="mt-2 w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 text-foreground" />
                </div>
                <div>
                  <label className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">Message</label>
                  <textarea required rows={4} className="mt-2 w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 text-foreground resize-none" />
                </div>
                <button className="w-full bg-primary text-primary-foreground py-3 text-xs tracking-[0.25em] uppercase hover:bg-primary/90 transition-colors">
                  Send Message
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </Layout>
  );
}
