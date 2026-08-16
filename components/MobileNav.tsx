import Link from "next/link";
import CommanderButton from "./CommanderButton";
import { UtensilsCrossed } from "lucide-react";

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-surface border-t border-border grid grid-cols-2 items-center">
      {/* Carte à gauche */}
      <Link
        href="/carte"
        className="py-4 flex flex-col items-center gap-1 text-sm text-muted hover:text-cream transition-colors"
      >
        <UtensilsCrossed size={22} />
        Carte
      </Link>

      {/* Commander à droite */}
      <div className="py-2 flex justify-center">
        <CommanderButton size="md" animated={false} />
      </div>
    </nav>
  );
}