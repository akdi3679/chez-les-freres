import Link from "next/link";
import { brand, locations } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-14 px-4 pb-24 md:pb-14">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <p className="font-extrabold text-lg mb-3">
              Chez <span className="text-primary">Les Frères</span>
            </p>
            <p className="text-muted text-sm">
              Tacos, kebabs & fast food halal depuis {brand.since}. Deux adresses, une même envie.
            </p>
          </div>

          {locations.map((l) => (
            <div key={l.slug}>
              <p className="font-bold mb-3">{l.city}</p>
              <p className="text-muted text-sm mb-1">{l.address}</p>
              <a href={`tel:${l.phone}`} className="text-muted text-sm hover:text-cream">{l.phoneDisplay}</a>
              <div className="mt-3 flex gap-3 text-sm">
                <Link href={`/${l.slug}`} className="text-primary">Détails</Link>
                <a href={l.maps} target="_blank" className="text-muted hover:text-cream">Itinéraire</a>
              </div>
            </div>
          ))}

          <div>
            <p className="font-bold mb-3">Liens</p>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/carte" className="hover:text-cream">Carte</Link></li>
              <li><Link href="/commander" className="hover:text-cream">Commander</Link></li>
              <li><Link href="/traiteur" className="hover:text-cream">Traiteur</Link></li>
              <li><a href={brand.social.instagram} target="_blank" className="hover:text-cream">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border text-xs text-muted">
          © {new Date().getFullYear()} Chez Les Frères · Mentions légales · Politique de confidentialité
        </div>
      </div>
    </footer>
  );
}