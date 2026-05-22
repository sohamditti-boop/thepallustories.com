import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14 grid gap-10 md:grid-cols-3 text-sm">
        <div>
          <h3 className="font-serif text-xl text-foreground">The Pallu Stories</h3>
          <p className="mt-3 text-muted-foreground">Handcrafted Heritage.</p>
          <p className="mt-6 text-xs text-muted-foreground">© 2024 The Pallu Stories. Handcrafted Heritage.</p>
        </div>
        <div>
          <h4 className="text-foreground tracking-wide uppercase text-xs mb-4">Collections</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/collections" className="hover:text-primary">Sustainability</Link></li>
            <li><Link to="/collections" className="hover:text-primary">Shipping & Returns</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-foreground tracking-wide uppercase text-xs mb-4">Contact Us</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/contact" className="hover:text-primary">Privacy Policy</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Get in touch</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
