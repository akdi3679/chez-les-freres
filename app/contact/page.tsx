// contact
import Section from "@/components/Section";
import { locations, brand } from "@/data/content";
export const metadata = { title: "Contact — Chez Les Frères" };
export default function Contact() {
  return (
    <div className="pt-16">
      <Section kicker="Contact" title="On vous répond vite">
        <div className="grid md:grid-cols-2 gap-6">
          {locations.map((l) => (
            <div key={l.slug} className="p-8 rounded-2xl bg-surface border border-line">
              <p className="font-extrabold text-xl mb-3">{l.city}</p>
              <p className="text-muted text-sm mb-1">{l.address}</p>
              <a href={`tel:${l.phone}`} className="text-flame font-bold">{l.phoneDisplay}</a>
            </div>
          ))}
        </div>
        <a href={brand.social.instagram} target="_blank" className="inline-block mt-8 text-flame font-bold">Instagram →</a>
      </Section>
    </div>
  );
}