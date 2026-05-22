import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "Our Story" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-foreground/80 hover:text-primary transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" strokeWidth={1.5} />
        </button>
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide text-foreground/80">
          {nav.slice(1, 3).map((n) => (
            <Link key={n.to} to={n.to} className="hover:text-primary transition-colors" activeProps={{ className: "text-primary" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="The Pallu Stories" className="h-10 w-10 object-contain" />
          <span className="font-serif text-xl md:text-2xl text-foreground">The Pallu Stories</span>
        </Link>
        <div className="flex items-center gap-5 text-foreground/80">
          <button aria-label="Search" className="hover:text-primary transition-colors hidden sm:block">
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => setBagOpen(true)}
            aria-label="Open shopping bag"
            className="hover:text-primary transition-colors flex items-center gap-1.5 text-sm tracking-wide"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag (0)</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-background md:hidden fade-up">
          <div className="flex items-center justify-between h-20 px-6 border-b border-border">
            <span className="font-serif text-xl">The Pallu Stories</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu"><X className="w-5 h-5" /></button>
          </div>
          <nav className="flex flex-col p-8 gap-6">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-serif text-3xl text-foreground hover:text-primary">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <Sheet open={bagOpen} onOpenChange={setBagOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md flex flex-col">
          <SheetHeader className="text-left">
            <SheetTitle className="font-serif text-2xl">Your Bag</SheetTitle>
            <SheetDescription>A quiet pause before the celebration.</SheetDescription>
          </SheetHeader>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <ShoppingBag className="w-10 h-10 text-primary/60" strokeWidth={1.2} />
            <p className="mt-6 font-serif text-xl text-foreground">Your bag is empty</p>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              Begin your story — explore our curated heritage pieces.
            </p>
            <Link
              to="/collections"
              onClick={() => setBagOpen(false)}
              className="mt-8 inline-block bg-primary text-primary-foreground px-8 py-3 text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
