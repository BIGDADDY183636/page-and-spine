export default function About() {
  return (
    <section className="bg-cream py-24 border-t border-ink/[0.07]">
      <div className="max-w-5xl mx-auto px-8">
        <p className="font-body text-[0.58rem] tracking-[0.32em] uppercase text-burgundy mb-16">
          About
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20 items-start">
          {/* Left: heading */}
          <div>
            <h2
              className="font-display font-medium italic text-ink leading-snug"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.4rem)",
                letterSpacing: "-0.01em",
              }}
            >
              Why we
              <br />
              exist.
            </h2>

            {/* Small forest-green ornament — the one strategic green moment */}
            <div className="mt-8 flex items-center gap-3">
              <div className="w-10 h-px bg-forest/40" />
              <span className="text-forest/50 text-[0.5rem] select-none">◆</span>
            </div>
          </div>

          {/* Right: prose */}
          <div className="space-y-6 font-body text-[0.96rem] leading-[1.9] text-ink/65">
            <p>
              We open the door at ten. We close it at seven. In between, we
              pour the coffee at our desk and read everything we sell. Our list
              is small on purpose — we&apos;d rather have one perfect novel face-out
              than a hundred you&apos;ll forget. If a book is on our shelves, someone
              here has read it and thought you should too.
            </p>
            <p>
              We opened in 2017 in a space on Western Avenue that used to be a
              watch repair shop. The shelves are the original owner&apos;s. The
              chair in the corner is ours. The cat arrived in 2019 and has shown
              no interest in leaving. We don&apos;t have a loyalty program or a
              newsletter or a podcast. We have books and we&apos;re here most days,
              and that&apos;s the whole of it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
