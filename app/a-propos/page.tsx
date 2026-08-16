import Image from "next/image";
import Section from "@/components/Section";
import { brand } from "@/data/content";

export const metadata = { title: "À propos — Chez Les Frères" };

export default function APropos() {
  return (
    <div className="pt-16">
      <Section kicker="Notre histoire" title="Deux frères, une passion">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-border">
            <Image
              src="/images/about.jpg"
              alt="L'équipe Chez Les Frères"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" />
          </div>
          <div className="space-y-5 text-muted text-lg leading-relaxed">
            {brand.story.paragraphs.map((p, i) => (
              <p key={i} className={i === brand.story.paragraphs.length - 1 ? "text-cream font-semibold" : ""}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}