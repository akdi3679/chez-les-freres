"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CommanderButton from "./CommanderButton";

export default function Nav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Accueil" },
    { href: "/carte", label: "Carte" },
    { href: "/metz", label: "Metz" },
    { href: "/bouzonville", label: "Bouzonville" },
    { href: "/traiteur", label: "Traiteur" },
    { href: "/a-propos", label: "À propos" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bg/85 backdrop-blur-md border-b border-border">
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-lg flex-shrink-0">
          Chez <span className="text-primary">Les Frères</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={active ? (e) => e.preventDefault() : undefined}
                className={`relative transition-colors ${
                  active ? "text-primary font-bold" : "text-muted hover:text-cream"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-[22px] left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Fixed-width container so the animated button never shifts nav items */}
        <div className="hidden md:flex w-[250px] justify-end flex-shrink-0">
          <CommanderButton size="md" />
        </div>
        <div className="md:hidden flex-shrink-0">
          <CommanderButton size="sm" animated={false} />
        </div>
      </div>
    </header>
  );
}