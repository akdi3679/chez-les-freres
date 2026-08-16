import Section from "@/components/Section";
import { locations } from "@/data/content";

export const metadata = { title: "Traiteur & Groupes — Chez Les Frères" };

export default function Traiteur() {
  return (
    <div className="pt-16">
      <Section kicker="Traiteur" title="Vos événements, nos plateaux">
        <p className="text-muted max-w-2xl text-lg mb-10">Mariages, anniversaires, entreprises, associations : plateaux tacos, kebabs, burgers et accompagnements pour vos groupes. Devis gratuit.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {locations.map((l) => (
            <a key={l.slug} href={`tel:${l.phone}`} className="p-8 rounded-2xl bg-surface border border-line hover:border-flame/50 transition">
              <p className="font-extrabold text-xl mb-2">{l.city}</p>
              <p className="text-muted text-sm">Appelez pour un devis traiteur : {l.phoneDisplay}</p>
            </a>
          ))}
        </div>
      </Section>
    </div>
  );
}