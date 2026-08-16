import Section from "@/components/Section";
import { locations, brand } from "@/data/content";
import { Phone, Bike, Store } from "lucide-react";

export const metadata = { title: "Commander — Chez Les Frères" };

export default function Commander() {
  return (
    <div className="pt-16">
      <Section kicker="Commander" title="Choisissez votre adresse">
        <div className="grid md:grid-cols-2 gap-6">
          {locations.map((l) => (
            <div key={l.slug} className="p-8 rounded-2xl bg-surface border border-line">
              <h3 className="font-extrabold text-2xl mb-6">{l.city}</h3>
              <div className="space-y-4">
                <a href={`tel:${l.phone}`} className="flex items-center gap-4 p-4 rounded-xl bg-surface2 border border-line hover:border-flame/50 transition">
                  <Phone className="text-flame" /><div><p className="font-bold text-sm">À emporter — appeler</p><p className="text-muted text-sm">{l.phoneDisplay}</p></div>
                </a>
                {l.slug === "metz" ? (
                  <a href={brand.ordering.ubereatsMetz} target="_blank" className="flex items-center gap-4 p-4 rounded-xl bg-flame text-bg">
                    <Bike /><div><p className="font-bold text-sm">Livraison Uber Eats</p><p className="text-sm opacity-90">Commander en ligne</p></div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-surface2 border border-line opacity-70">
                    <Bike className="text-gold" /><div><p className="font-bold text-sm">Livraison</p><p className="text-muted text-sm">À confirmer — appelez-nous</p></div>
                  </div>
                )}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-surface2 border border-line">
                  <Store className="text-gold" /><div><p className="font-bold text-sm">Sur place</p><p className="text-muted text-sm">{l.address}</p></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}