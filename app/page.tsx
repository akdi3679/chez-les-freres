import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import CommanderButton from "@/components/CommanderButton";
import CountUp from "@/components/CountUp";
import { brand, locations, signature } from "@/data/content";
import { MapPin, Phone, Star, ArrowRight, Clock, Flame, Zap, Instagram } from "lucide-react";
import FireCanvas from "@/components/FireCanvas";
const HERO_IMAGE = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1800&q=75&auto=format";

export default function Home() {
  const marqueeItems = [
    "Portions généreuses", "Viande de qualité", "Frites croustillantes",
    "Service rapide", "Équipe sympa", "Prix raisonnables", "100% Halal",
  ];
  const HERO_IMAGE = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1800&q=75&auto=format";
  const years = new Date().getFullYear() - brand.since;
  return (
    <>
      {/* ══════════════ HERO — more top/bottom padding + reliable image ══════════════ */}
{/* ══════════════ HERO ══════════════ */}
<section className="relative h-screen flex items-center overflow-hidden">
  {/* Image en background CSS inline avec gradients */}
  <div
    className="absolute inset-0 z-0 animate-slow-zoom"
    style={{
      backgroundImage: `
        linear-gradient(to top, rgba(10,8,6,0.95), rgba(10,8,6,0.6) 50%, rgba(10,8,6,0.2)),
        linear-gradient(to right, rgba(10,8,6,0.8), transparent 60%),
        url(${HERO_IMAGE})
      `,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundColor: "var(--color-bg-elevated)",
    }}
  />

  {/* Contenu */}
  <div className="container relative z-10 pt-32 pb-24">
    <div className="max-w-3xl animate-slide-up">
      <h1 className="text-5xl md:text-7xl font-extrabold leading-[0.98] mb-6">
        Les tacos qui donnent<br />
        envie de{" "}
        <span className="bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
          revenir.
        </span>
      </h1>

      <p className="text-lg md:text-xl text-muted mb-9 max-w-xl">
        Tacos, kebabs, burgers &amp; fast food halal. Généreux, rapide, comme à la maison.
      </p>

      {/* Boutons */}
      <div className="flex flex-wrap items-center gap-4 mb-10">
        <CommanderButton size="lg" animated={false} />
        <Button href="/carte" variant="secondary" size="lg" icon={<ArrowRight size={18} />}>
          Voir la carte
        </Button>
      </div>

      {/* Cards location — une seule ligne même sur mobile */}
      <div className="grid grid-cols-2 gap-3">
        {locations.map((loc) => (
          <Link
            key={loc.slug}
            href={`/${loc.slug}`}
            className="group flex items-center gap-2 px-3 py-3 rounded-2xl bg-surface/70 backdrop-blur-md border border-border hover:border-primary/60 transition-all duration-300"
          >
            <MapPin size={16} className="text-primary flex-shrink-0" />
            <div className="min-w-0">
              <p className="font-bold text-sm leading-tight truncate">{loc.city}</p>
              <p className="text-xs text-muted truncate">{loc.rating} · {loc.reviews}</p>
            </div>
            <ArrowRight
              size={14}
              className="text-muted group-hover:text-primary group-hover:translate-x-1 transition-all ml-auto flex-shrink-0"
            />
          </Link>
        ))}
      </div>

      {/* Badge HALAL — dans le flux normal, visible partout */}
      <div className="mt-8 flex justify-start md:justify-end">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold/15 backdrop-blur-md border border-gold/40">
          <Flame size={16} className="text-gold" />
          <span className="text-gold text-sm font-bold tracking-widest uppercase">
            100% Halal · Depuis {brand.since}
          </span>
        </div>
      </div>
    </div>
  </div>
</section>
      {/* ══════════════ INFINITE MARQUEE ══════════════ */}
    <div className="border-y border-border bg-primary py-4 overflow-hidden">
  <div className="flex whitespace-nowrap marquee-track">
    {[0, 1, 2, 3].map((half) => (
      <div key={half} className="flex items-center gap-10 pr-10 flex-shrink-0">
        {marqueeItems.map((item, i) => (
          <span key={i} className="flex items-center gap-3 text-bg font-bold text-lg uppercase tracking-wide">
            {item}
            <Flame size={18} className="text-bg/60" />
          </span>
        ))}
      </div>
    ))}
  </div>
</div>

      {/* ══════════════ COUNT-UP NUMBERS ══════════════ */}
      <section className="py-20 md:py-28 bg-bg-elevated">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 text-center">
            {[
              { value: years, suffix: "+", decimals: 0, label: "Années d'expérience" },
              { value: 2, suffix: "", decimals: 0, label: "Adresses en Moselle" },
              { value: 4.9, suffix: "/5", decimals: 1, label: "Note Bouzonville" },
              { value: 600, suffix: "+", decimals: 0, label: "Avis clients cumulés" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-5xl md:text-6xl font-extrabold bg-gradient-to-b from-cream to-cream/50 bg-clip-text text-transparent mb-3">
                  <CountUp target={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                </p>
                <p className="text-muted text-sm uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ SIGNATURE ══════════════ */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Les incontournables</p>
              <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Ce qu'il faut<br />absolument goûter.
              </h2>
            </div>
            <Button href="/carte" variant="secondary" size="lg" icon={<ArrowRight size={20} />}>
              Toute la carte
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {signature.map((item, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden bg-surface border border-border hover:border-primary/50 transition-all duration-300 animate-fade-in" style={{ animationDelay: `${i * 120}ms` }}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                  {item.tag && (
                    <span className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-gold text-bg text-sm font-bold shadow-glow">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-7">
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <h3 className="text-2xl font-bold">{item.name}</h3>
                    {item.price && (
                      <span className="text-gold font-extrabold text-xl whitespace-nowrap">{item.price}</span>
                    )}
                  </div>
                  <p className="text-muted leading-relaxed mb-5">{item.description}</p>
                  <div className="flex items-center justify-between">
                    {item.rating ? (
                      <div className="flex items-center gap-2 text-sm">
                        <Star size={16} className="text-gold" fill="currentColor" />
                        <span className="font-bold">{item.rating}</span>
                        <span className="text-subtle">({item.ratingCount})</span>
                      </div>
                    ) : <span />}
                    <Link href="/commander" className="flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                      Commander <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ HOW IT WORKS ══════════════ */}
      <section className="py-20 md:py-32 bg-bg-elevated">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Comment ça marche</p>
            <h2 className="text-4xl md:text-6xl font-extrabold">De votre envie à votre assiette.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Phone, num: "01", title: "Vous commandez", desc: "Sur place, par téléphone ou en livraison. Votre commande est prise en quelques secondes.", highlighted: false },
              { icon: Flame, num: "02", title: "On prépare généreusement", desc: "Viande de qualité, sauces maison, frites croustillantes. Chaque tacos est monté à la minute.", highlighted: true },
              { icon: Zap, num: "03", title: "Vous vous régalez", desc: "À emporter, sur place ou livré sur Metz. Chaud, copieux, sans attente inutile.", highlighted: false },
            ].map((step, i) => (
              <div
                key={i}
                className={`relative p-9 rounded-3xl transition-all duration-300 ${
                  step.highlighted
                    ? "bg-primary text-bg shadow-glow scale-[1.02] border border-primary"
                    : "bg-surface border border-border hover:border-primary/50"
                }`}
              >
                <span className={`absolute top-6 right-8 text-6xl font-extrabold ${step.highlighted ? "text-bg/15" : "text-cream/5"}`}>
                  {step.num}
                </span>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${step.highlighted ? "bg-bg/15" : "bg-primary/15"}`}>
                  <step.icon size={26} className={step.highlighted ? "text-bg" : "text-primary"} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className={`leading-relaxed ${step.highlighted ? "text-bg/85" : "text-muted"}`}>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <CommanderButton size="xl" />
          </div>
        </div>
      </section>

      {/* ══════════════ LOCATIONS ══════════════ */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Nos adresses</p>
            <h2 className="text-4xl md:text-6xl font-extrabold">Deux adresses, une même envie.</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
  {locations.map((loc) => (
    <div key={loc.slug} className="relative p-10 rounded-3xl bg-surface border border-border hover:border-primary/50 transition-all duration-300 overflow-hidden">
      {/* Badge highlight dans le flux normal, pas absolute */}
      {loc.highlight && (
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/15 border border-gold/30 mb-6">
          <span className="text-gold text-sm font-bold">{loc.highlight}</span>
        </div>
      )}

      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center">
          <MapPin size={26} className="text-primary" />
        </div>
        <div>
          <h3 className="text-3xl font-extrabold">{loc.city}</h3>
          <p className="text-muted text-sm">Depuis {loc.since}</p>
        </div>
      </div>

      {/* reste inchangé */}
      <div className="space-y-4 mb-9">
        <div className="flex items-start gap-3">
          <Clock size={18} className="text-primary flex-shrink-0 mt-1" />
          <div>
            {loc.hours.map((h, i) => (
              <p key={i} className="text-muted text-sm">{h.days} · {h.time}</p>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Phone size={18} className="text-primary flex-shrink-0" />
          <a href={`tel:${loc.phone}`} className="text-cream font-bold hover:text-primary transition-colors">
            {loc.phoneDisplay}
          </a>
        </div>
        <div className="flex items-center gap-3">
          <MapPin size={18} className="text-primary flex-shrink-0" />
          <p className="text-muted text-sm">{loc.address}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button href={loc.maps} variant="primary" size="md" icon={<MapPin size={18} />}>Itinéraire</Button>
        <Button href={`tel:${loc.phone}`} variant="secondary" size="md" icon={<Phone size={18} />}>Appeler</Button>
        <Link href={`/${loc.slug}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-cream font-semibold hover:text-primary transition-colors">
          Détails <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>

      {/* ══════════════ BIG CTA ══════════════ */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-gold/10" />
        <div className="container relative text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Une envie ?<br />On s'occupe du reste.
          </h2>
          <p className="text-xl text-muted mb-10 max-w-lg mx-auto">
            Tacos, kebab, burger — appelez, on prépare, vous vous régalez.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <CommanderButton size="xl" />
            <Button href="/carte" variant="secondary" size="xl">Voir la carte</Button>
          </div>
        </div>
      </section>

    {/* ══════════════ INSTAGRAM — feu en background ══════════════ */}
{/* ══════════════ INSTAGRAM ══════════════ */}
{/* ══════════════ INSTAGRAM ══════════════ */}
<section className="relative py-20 md:py-24 border-t border-border overflow-hidden">
  {/* Feu en arrière-plan */}
  <div className="absolute inset-0 z-0">
    <FireCanvas />
  </div>
  
  {/* Voile pour lisibilité du texte en haut */}
  <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-transparent to-transparent z-[1]" />

  <div className="container relative z-10 text-center pb-8">
    <h2 className="text-4xl md:text-5xl font-extrabold mb-5 text-cream drop-shadow-lg">
      Suivez la famille
    </h2>
    <p className="text-xl text-cream/85 mb-10 max-w-md mx-auto drop-shadow-md">
      Nos nouveautés, nos plats, nos coulisses — tout se passe sur Instagram.
    </p>

    {/* Bouton argenté avec icône Instagram colorée */}
    <a
  href={brand.social.instagram}
  target="_blank"
  rel="noopener noreferrer"
  className="group inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg text-bg shadow-2xl border border-cream/30 transition-all hover:scale-105 hover:shadow-glow hover:border-cream/60"
  style={{
    background: "linear-gradient(135deg, #FAF3E7 0%, #E8DCC8 40%, #C8B89A 100%)",
  }}
>
  {/* Icône Instagram en OUTLINE avec gradient sur les lignes */}
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <linearGradient id="ig-gradient-outline" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FCAF45" />
        <stop offset="25%" stopColor="#F77737" />
        <stop offset="50%" stopColor="#F56040" />
        <stop offset="75%" stopColor="#C13584" />
        <stop offset="100%" stopColor="#833AB4" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="url(#ig-gradient-outline)" />
    <circle cx="12" cy="12" r="4" stroke="url(#ig-gradient-outline)" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="url(#ig-gradient-outline)" />
  </svg>
  <span>@chez_les_freres</span>
</a>
  </div>
</section>
    </>
  );
}