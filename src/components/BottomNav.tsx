import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Sparkles, BookOpen, Quote, Mail } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/collections", label: "Collection", icon: Sparkles },
  { to: "/about", label: "Our Story", icon: BookOpen },
  { to: "/testimonials", label: "Reviews", icon: Quote },
  { to: "/contact", label: "Contact", icon: Mail },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      aria-label="Bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-md border-t border-border/60 rounded-t-3xl"
      style={{
        boxShadow: "0 -8px 32px -8px color-mix(in oklab, var(--primary) 18%, transparent)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <ul className="flex items-end justify-between px-3 pt-2 pb-2">
        {items.map(({ to, label, icon: Icon }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className="group flex flex-col items-center gap-1 py-1.5 px-1 active:scale-95 transition-transform"
              >
                <span
                  className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                    active
                      ? "bg-primary text-primary-foreground w-11 h-11 -mt-5 shadow-[0_8px_20px_-6px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
                      : "w-10 h-10 text-foreground/70 group-hover:text-primary"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </span>
                <span
                  className={`text-[10px] tracking-[0.15em] uppercase transition-colors ${
                    active ? "text-primary font-medium" : "text-muted-foreground"
                  }`}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
