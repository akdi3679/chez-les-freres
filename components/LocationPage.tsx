import Section from "@/components/Section";
import { locations, signature, brand } from "@/data/content";
import { MapPin, Phone, Star, Clock } from "lucide-react";
import Link from "next/link";

export default function LocationPage({ slug }: { slug: "metz" | "bouzonville" }) {
  const l = locations.find((x) => x.slug === slug)!;
  return (
    <div className="pt-16">
      <Section kicker={l.city} title={`Chez Les Frères ${l.city}`}>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold font-bold text-sm mb-6">
              <Star size={14} fill="currentColor" />{l.rating} · {l.reviews}
            </span>
            <div className="space-y-4 text-muted">
              <p className="flex items-center gap-3"><MapPin className="text-primary flex-shrink-0" />{l.address}</p>

              {/* ✅ FIXED: map the hours array instead of rendering the object */}
              <div className="flex items-start gap-3">
                <Clock className="text-primary flex-shrink-0 mt-1" />
                <div>
                  {l.hours.map((h, i) => (
                    <p key={i}>{h.days} · {h.time}</p>
                  ))}
                  {l.hoursNote && <p className="text-gold text-sm">· {l.hoursNote}</p>}
                </div>
              </div>

              <p className="flex items-center gap-3">
                <Phone className="text-primary flex-shrink-0" />
                <a href={`tel:${l.phone}`} className="text-cream font-bold hover:text-primary transition-colors">{l.phoneDisplay}</a>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href={l.maps} target="_blank" className="px-6 py-3 rounded-xl bg-surface border border-border font-semibold hover:border-primary/50 transition-colors">Itinéraire</a>
              <a href={`tel:${l.phone}`} className="px-6 py-3 rounded-xl bg-primary text-bg font-bold hover:bg-primary-hover transition-colors">Appeler</a>
              {slug === "metz" && (
                <a href={brand.ordering.ubereatsMetz} target="_blank" className="px-6 py-3 rounded-xl bg-gold text-bg font-bold hover:opacity-90 transition-opacity">Uber Eats</a>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {signature.slice(0, 4).map((s, i) => (
              <img key={i} src={s.image} alt={s.name} loading="lazy" className="rounded-2xl aspect-square object-cover border border-border" />
            ))}
          </div>
        </div>
        <div className="mt-12">
          <Link href="/carte" className="text-primary font-bold hover:underline">Voir la carte complète →</Link>
        </div>
      </Section>
    </div>
  );
}