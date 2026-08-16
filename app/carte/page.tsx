import Section from "@/components/Section";
import { menu } from "@/data/content";

export const metadata = { title: "Carte — Chez Les Frères Metz & Bouzonville" };

const categoryImages: Record<string, { img: string; emoji: string }> = {
  "Menus Tacos":     { img: "https://images.unsplash.com/photo-1624300629298-e9de39c13be5", emoji: "🌯" },
  "Tacos":           { img: "https://images.unsplash.com/photo-1613514785940-daed07799d9b", emoji: "🌮" },
  "Menus Sandwichs": { img: "https://images.unsplash.com/photo-1551782450-17144efb9c50", emoji: "🥙" },
  "Sandwichs":       { img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783", emoji: "🥖" },
  "Burgers":         { img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", emoji: "🍔" },
  "Paninis":         { img: "https://images.unsplash.com/photo-1528735602780-255256175168", emoji: "🫓" },
  "Tex-Mex":         { img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f", emoji: "🌮" },
  "Assiettes":       { img: "https://images.unsplash.com/photo-1544025162-d76694265947", emoji: "🍽️" },
  "Accompagnements": { img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877", emoji: "🍟" },
  "Boissons":        { img: "https://images.unsplash.com/photo-1544145945-f90425340c7e", emoji: "🥤" },
  "Desserts":        { img: "https://images.unsplash.com/photo-1551024506-0bccd828d307", emoji: "🍰" },
};

export default function Carte() {
  return (
    <div className="pt-16">
      <Section kicker="La carte" title="Tout ce qui fait envie">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menu.map((c, i) => {
            const visual = categoryImages[c.cat] || { img: "", emoji: "🍽️" };
            return (
              <div key={i} className="bg-surface border border-border rounded-3xl overflow-hidden hover:border-border-hover hover:bg-surface-hover transition-all duration-200 animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
                {/* Gradient image header */}
                <div
                  className="relative h-28 flex items-end p-5"
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(26,22,18,0.95), rgba(26,22,18,0.4)), url(${visual.img}?w=600&q=60&auto=format)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundColor: "var(--color-bg-elevated)",
                  }}
                >
                  <span className="text-3xl mr-3">{visual.emoji}</span>
                  <h3 className="font-bold text-lg text-gold">{c.cat}</h3>
                </div>
                {/* Items */}
                <ul className="p-6 space-y-3">
                  {c.items.map((it, j) => (
                    <li key={j} className="flex justify-between gap-4 text-sm">
                      <span className="text-cream">{it.n}</span>
                      <span className="text-gold font-bold whitespace-nowrap">{it.p ?? "—"}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="text-muted text-sm mt-8">Prix indicatifs (Uber Eats Metz). Carte complète à confirmer avec le restaurant.</p>
      </Section>
    </div>
  );
}