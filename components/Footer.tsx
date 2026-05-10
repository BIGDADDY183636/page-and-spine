export default function Footer() {
  return (
    <footer className="bg-ink text-cream py-14 px-8 border-t border-burgundy/30">
      <div className="max-w-5xl mx-auto">
        {/* Top: ornamental rule */}
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-px bg-cream/[0.1]" />
          <span className="text-burgundy/60 text-[0.5rem] select-none">◆</span>
          <div className="flex-1 h-px bg-cream/[0.1]" />
        </div>

        {/* Three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <p
              className="font-display font-medium italic text-cream/80 mb-3 leading-none"
              style={{ fontSize: "1.4rem", letterSpacing: "0.01em" }}
            >
              Page &amp; Spine
            </p>
            <p className="font-body text-[0.78rem] text-cream/35 leading-relaxed italic">
              Carefully chosen books.
              <br />
              Western Avenue, Chicago.
            </p>
          </div>

          {/* Address + hours */}
          <div>
            <p className="font-body text-[0.56rem] tracking-[0.25em] uppercase text-cream/25 mb-4">
              Visit
            </p>
            <p className="font-body text-[0.85rem] text-cream/55 leading-relaxed">
              4724 N Western Avenue<br />
              Chicago, IL 60625
            </p>
            <p className="font-body italic text-[0.78rem] text-cream/30 mt-3 leading-relaxed">
              Tue–Sat 10–7 · Sun 11–5<br />
              Closed Monday
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="font-body text-[0.56rem] tracking-[0.25em] uppercase text-cream/25 mb-4">
              Contact
            </p>
            <a
              href="mailto:hello@pageandspine.com"
              className="font-body text-[0.85rem] text-cream/55 hover:text-burgundy-pale transition-colors duration-200"
            >
              hello@pageandspine.com
            </a>
          </div>
        </div>

        {/* Closing rule */}
        <div className="border-t border-cream/[0.06] pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body text-[0.56rem] text-cream/18 tracking-wide uppercase">
            © 2026 Page &amp; Spine, Chicago
          </p>
          {/* Colophon — the bookish touch */}
          <p className="font-body italic text-[0.62rem] text-cream/18">
            Concept build for JBAR Design Studio. Not a real business.
          </p>
        </div>
      </div>
    </footer>
  );
}
