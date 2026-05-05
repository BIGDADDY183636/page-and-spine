const books = [
  {
    title: "Stoner",
    author: "John Williams",
    note: "A quiet masterpiece on an ordinary life. No one comes out unchanged.",
  },
  {
    title: "Pachinko",
    author: "Min Jin Lee",
    note: "Four generations, two countries, one family. She writes like she loves every character.",
  },
  {
    title: "The Overstory",
    author: "Richard Powers",
    note: "Nine intertwined stories about trees and the humans who finally pay attention. Long, necessary.",
  },
  {
    title: "The Friend",
    author: "Sigrid Nunez",
    note: "A grief novel that refuses sentimentality. The dog is real but that's not what it's about.",
  },
  {
    title: "Gilead",
    author: "Marilynne Robinson",
    note: "Letters from a dying father to a young son. Among the most beautiful sentences in American fiction.",
  },
  {
    title: "Trust",
    author: "Hernan Diaz",
    note: "Four versions of the same story. What you believe by the end depends on what you brought in.",
  },
  {
    title: "Crossroads",
    author: "Jonathan Franzen",
    note: "Franzen at his most generous. A family in winter, 1971, trying to be good.",
  },
  {
    title: "A Little Life",
    author: "Hanya Yanagihara",
    note: "Devastating and humane in equal measure. Not for every reader — unforgettable for the right one.",
  },
];

export default function OnOurTables() {
  return (
    <section className="bg-cream py-24 border-t border-ink/[0.07]">
      <div className="max-w-3xl mx-auto px-8">
        {/* Section header */}
        <div className="mb-16">
          <p className="font-body text-[0.58rem] tracking-[0.32em] uppercase text-burgundy mb-4">
            Staff Picks
          </p>
          <h2
            className="font-display font-medium italic text-ink"
            style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", letterSpacing: "-0.01em" }}
          >
            Currently on our tables.
          </h2>
        </div>

        {/* Book list */}
        <ol className="space-y-0">
          {books.map((book, i) => (
            <li
              key={book.title}
              className="py-6 border-b border-ink/[0.07] flex gap-7 items-start"
            >
              {/* Burgundy number */}
              <span
                className="font-display italic text-burgundy/70 flex-shrink-0 leading-tight"
                style={{ fontSize: "clamp(1rem, 1.8vw, 1.2rem)", minWidth: "2rem" }}
              >
                {String(i + 1).padStart(2, "0")}.
              </span>

              <div>
                {/* Title + author */}
                <p
                  className="font-display text-ink leading-snug"
                  style={{ fontSize: "clamp(1rem, 1.8vw, 1.15rem)" }}
                >
                  <span className="italic">{book.title}</span>
                  <span className="text-ink/40 mx-2">—</span>
                  <span className="font-normal">{book.author}</span>
                </p>
                {/* Curator's note */}
                <p className="font-body italic text-ink/45 text-[0.82rem] leading-relaxed mt-1">
                  {book.note}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Footer note */}
        <p className="mt-10 font-body italic text-ink/30 text-[0.78rem]">
          Our list changes when we read something we can&apos;t keep to ourselves.
        </p>
      </div>
    </section>
  );
}
