const departments = [
  {
    name: "Fiction",
    desc: "Carefully chosen, never algorithmic. Every novel earned its place on the shelf.",
  },
  {
    name: "Nonfiction",
    desc: "History, science, memoir, and ideas worth sitting with for more than one evening.",
  },
  {
    name: "Poetry",
    desc: "A small but serious section. Collected works and individual volumes, face-out.",
  },
  {
    name: "Children",
    desc: "Books that last a lifetime. No licensed characters, no tie-ins.",
  },
  {
    name: "Chicago Authors",
    desc: "Local voices, local stories. The city writing about and for itself.",
  },
  {
    name: "Translated Work",
    desc: "Literature that crosses borders. A third of our fiction, by design.",
  },
  {
    name: "Rare & Used",
    desc: "First editions, out-of-print, and books that came back around.",
  },
  {
    name: "Special Orders",
    desc: "If we don't have it, we'll find it. Usually within three days.",
  },
];

export default function Departments() {
  return (
    <section id="sections" className="bg-cream-warm py-24 border-t border-ink/[0.07]">
      <div className="max-w-5xl mx-auto px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-body text-[0.58rem] tracking-[0.32em] uppercase text-burgundy mb-4">
            Sections
          </p>
          <h2
            className="font-display font-medium italic text-ink"
            style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", letterSpacing: "-0.01em" }}
          >
            What we carry.
          </h2>
        </div>

        {/* Grid — gap-px trick for hairline burgundy borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px bg-burgundy/[0.18]">
          {departments.map((dept) => (
            <div key={dept.name} className="bg-cream-warm p-7 hover:bg-cream transition-colors duration-300">
              <h3
                className="font-display font-medium italic text-ink mb-3 leading-tight"
                style={{ fontSize: "clamp(1.1rem, 2vw, 1.3rem)" }}
              >
                {dept.name}
              </h3>
              <p className="font-body text-ink/50 text-[0.8rem] leading-relaxed">
                {dept.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
