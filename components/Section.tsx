export default function Section({ id, kicker, title, children, className = "" }: any) {
  return (
    <section id={id} className={`py-20 px-4 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {kicker && <p className="text-flame font-bold text-sm tracking-widest uppercase mb-3">{kicker}</p>}
        {title && <h2 className="text-3xl md:text-5xl font-extrabold mb-10">{title}</h2>}
        {children}
      </div>
    </section>
  );
}