const hours = [
  { day: "Tuesday – Saturday", time: "10:00 am – 7:00 pm" },
  { day: "Sunday", time: "11:00 am – 5:00 pm" },
  { day: "Monday", time: "Closed" },
];

function CreamMap() {
  return (
    <div className="w-full h-full min-h-[280px] rounded-sm overflow-hidden border border-ink/[0.09]">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        aria-label="Page and Spine at 4724 N Western Ave, Chicago"
      >
        {/* Cream road base */}
        <rect width="400" height="300" fill="#f3ede0" />

        {/* City blocks — slightly deeper cream */}
        {/* Left of Western Ave */}
        <rect x="0"   y="0"   width="85"  height="70" fill="#e8e2d4" />
        <rect x="0"   y="80"  width="85"  height="65" fill="#e8e2d4" />
        <rect x="0"   y="155" width="85"  height="65" fill="#e8e2d4" />
        <rect x="0"   y="230" width="85"  height="70" fill="#e8e2d4" />
        <rect x="95"  y="0"   width="85"  height="70" fill="#e8e2d4" />
        <rect x="95"  y="80"  width="85"  height="65" fill="#e8e2d4" />
        <rect x="95"  y="155" width="85"  height="65" fill="#e8e2d4" />
        <rect x="95"  y="230" width="85"  height="70" fill="#e8e2d4" />

        {/* Western Ave — vertical, very slightly lighter to indicate a road */}
        <rect x="185" y="0" width="14" height="300" fill="#f0e9dc" />

        {/* Right of Western Ave */}
        <rect x="206" y="0"   width="85"  height="70" fill="#e8e2d4" />
        <rect x="206" y="80"  width="85"  height="65" fill="#e8e2d4" />
        <rect x="206" y="155" width="85"  height="65" fill="#e8e2d4" />
        <rect x="206" y="230" width="85"  height="70" fill="#e8e2d4" />
        <rect x="300" y="0"   width="100" height="70" fill="#e8e2d4" />
        <rect x="300" y="80"  width="100" height="65" fill="#e8e2d4" />
        <rect x="300" y="155" width="100" height="65" fill="#e8e2d4" />
        <rect x="300" y="230" width="100" height="70" fill="#e8e2d4" />

        {/* Street labels */}
        <text x="4" y="77"  fontSize="5" fill="#9a8a72" fontFamily="system-ui" letterSpacing="0.06em">LAWRENCE AVE</text>
        <text x="4" y="153" fontSize="5" fill="#9a8a72" fontFamily="system-ui" letterSpacing="0.06em">LELAND AVE</text>
        <text x="4" y="228" fontSize="5" fill="#9a8a72" fontFamily="system-ui" letterSpacing="0.06em">GUNNISON ST</text>
        <text x="92"  y="295" fontSize="5" fill="#9a8a72" fontFamily="system-ui" letterSpacing="0.06em" textAnchor="middle">DAMEN AVE</text>
        <text x="188" y="12"  fontSize="5" fill="#9a8a72" fontFamily="system-ui" letterSpacing="0.06em" transform="rotate(-90, 188, 12)">WESTERN AVE</text>

        {/* Burgundy pin — at Western / ~4724 N (near Leland) */}
        <circle cx="192" cy="150" r="6" fill="#6b1f1f" opacity="0.25" className="pulse-ring" />
        <circle cx="192" cy="150" r="4" fill="#6b1f1f" />

        {/* Address callout */}
        <rect x="202" y="139" width="95" height="17" rx="2.5" fill="#f3ede0" opacity="0.95" />
        <text
          x="249" y="150.5"
          fontSize="5.8" fill="#1a1410"
          fontFamily="system-ui" textAnchor="middle" letterSpacing="0.03em"
        >
          4724 N Western Ave
        </text>
      </svg>
    </div>
  );
}

export default function Visit() {
  return (
    <section id="visit" className="bg-cream-warm py-24 border-t border-ink/[0.07]">
      <div className="max-w-5xl mx-auto px-8">
        <p className="font-body text-[0.58rem] tracking-[0.32em] uppercase text-burgundy mb-16">
          Visit
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          {/* Left: info */}
          <div>
            <h2
              className="font-display font-medium italic text-ink leading-tight mb-12"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.01em" }}
            >
              Come in.
            </h2>

            {/* Hours */}
            <div className="mb-10">
              <p className="font-body text-[0.58rem] tracking-[0.26em] uppercase text-burgundy mb-4">
                Hours
              </p>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between items-baseline border-b border-ink/[0.07] pb-3"
                  >
                    <span className="font-body text-ink/75 text-[0.9rem]">{h.day}</span>
                    <span className="font-body text-ink/45 text-[0.85rem]">{h.time}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-body italic text-ink/30 text-[0.75rem]">
                Hours subject to change when the cat naps in the doorway. This is not a joke.
              </p>
            </div>

            {/* Address */}
            <div>
              <p className="font-body text-[0.58rem] tracking-[0.26em] uppercase text-burgundy mb-3">
                Address
              </p>
              <p className="font-body text-ink/75 text-[0.95rem] leading-relaxed">
                4724 N Western Avenue<br />
                Chicago, IL 60625
              </p>
              <p className="font-body text-ink/30 text-[0.72rem] mt-1 italic">
                Lincoln Square · Near the Western Brown Line stop
              </p>
            </div>
          </div>

          {/* Right: cream map */}
          <div className="h-80 md:h-auto md:min-h-[320px]">
            <CreamMap />
          </div>
        </div>
      </div>
    </section>
  );
}
