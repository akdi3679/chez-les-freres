import Link from "next/link";
import CommanderButton from "./CommanderButton";
import { Home, UtensilsCrossed, MapPin } from "lucide-react";

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-surface border-t border-border grid grid-cols-4 items-center">
      <Link href="/" className="py-3 flex flex-col items-center gap-1 text-xs text-muted">
        <Home size={20} />
        Accueil
      </Link>
      <Link href="/carte" className="py-3 flex flex-col items-center gap-1 text-xs text-muted">
        <UtensilsCrossed size={20} />
        Carte
      </Link>
      <CommanderButton size="sm" />
      <Link href="/metz" className="py-3 flex flex-col items-center gap-1 text-xs text-muted">
        <MapPin size={20} />
        Adresse
      </Link>
    </nav>
  );
}