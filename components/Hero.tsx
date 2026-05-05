export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-cream text-center px-8">
      <div className="max-w-2xl w-full mx-auto py-28">
        {/* Ornamental rule — opening */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="w-14 h-px bg-burgundy/30" />
          <span className="text-burgundy/60 text-[0.55rem] select-none">◆</span>
          <div className="w-14 h-px bg-burgundy/30" />
        </div>

        {/* Wordmark — the title page moment */}
        <h1
          className="font-display font-medium italic text-ink leading-[0.95] mb-8"
          style={{
            fontSize: "clamp(3.2rem, 8.5vw, 8rem)",
            letterSpacing: "-0.015em",
          }}
        >
          Page &amp; Spine
        </h1>

        {/* Subtitle in small caps */}
        <p className="font-body text-[0.58rem] tracking-[0.38em] uppercase text-burgundy mb-10">
          An Independent Bookstore&ensp;·&ensp;Chicago, Since 2017
        </p>

        {/* Thin rule */}
        <div className="w-16 h-px bg-ink/12 mx-auto mb-10" />

        {/* Description */}
        <p className="font-body italic text-ink/60 text-[0.98rem] leading-[1.85] max-w-xs mx-auto mb-12">
          Carefully chosen books on Western Avenue. We open the door at ten
          and close it at seven. Everything on the shelves has been read by
          someone here.
        </p>

        {/* CTA */}
        <a
          href="#sections"
          className="font-display italic text-burgundy text-[1rem] hover:text-burgundy-dark transition-colors duration-200"
        >
          browse the shelves&nbsp;→
        </a>

        {/* Closing ornament */}
        <div className="flex items-center justify-center gap-4 mt-16">
          <div className="w-8 h-px bg-ink/[0.12]" />
          <span className="text-ink/15 text-[0.45rem] select-none">◆</span>
          <div className="w-8 h-px bg-ink/[0.12]" />
        </div>
      </div>
    </section>
  );
}
