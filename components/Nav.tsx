"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import CommanderButton from "./CommanderButton";

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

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
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-bg/85 backdrop-blur-md border-b border-border">
        <div className="container h-16 flex items-center justify-between">
          <Link href="/" className="font-extrabold text-lg flex-shrink-0">
            Chez <span className="text-primary">Les Frères</span>
          </Link>

          {/* Liens desktop */}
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

          {/* CommanderButton visible seulement sur desktop */}
          <div className="hidden md:flex w-[250px] justify-end flex-shrink-0">
            <CommanderButton size="md" />
          </div>

          {/* Burger menu mobile */}
          <button
            className="md:hidden p-2 text-cream"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu mobile déroulant */}
        {menuOpen && (
          <div className="md:hidden bg-surface border-b border-border">
            <nav className="container py-4 flex flex-col gap-1">
              {links.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl transition-colors ${
                      active
                        ? "bg-primary/15 text-primary font-bold"
                        : "text-muted hover:text-cream hover:bg-surface-hover"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}