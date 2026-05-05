const events = [
  {
    date: "Thursday, May 14",
    dateShort: "May 14",
    name: "Author Reading: Marcus Webb",
    desc: "Marcus Webb reads from his debut novel, The Meridian Line — a story about a cartographer in post-war Vienna who discovers a border that shouldn't exist. Books available for signing. Free, no reservation needed.",
  },
  {
    date: "Tuesday, May 20",
    dateShort: "May 20",
    name: "Book Club: Trust — Hernan Diaz",
    desc: "Monthly discussion of the Pulitzer Prize-winning novel. All welcome, no preparation required. We provide the coffee; you provide the opinions. 7pm, in the back room.",
  },
  {
    date: "Saturday, May 24",
    dateShort: "May 24",
    name: "Saturday Story Hour",
    desc: "Picture books, poems, and crafts for children ages 3–8. Facilitated by our children's section buyer, Rosario. Free. Starts at 10:30am, runs about an hour. The cat usually shows up.",
  },
];

export default function Events() {
  return (
    <section id="events" className="bg-cream-warm py-24 border-t border-ink/[0.07]">
      <div className="max-w-4xl mx-auto px-8">
        {/* Header */}
        <div className="mb-16">
          <p className="font-body text-[0.58rem] tracking-[0.32em] uppercase text-burgundy mb-4">
            Events
          </p>
          <h2
            className="font-display font-medium italic text-ink"
            style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", letterSpacing: "-0.01em" }}
          >
            Upcoming.
          </h2>
        </div>

        {/* Event list */}
        <div className="space-y-0 divide-y divide-ink/[0.07]">
          {events.map((ev) => (
            <div key={ev.name} className="py-10 grid grid-cols-1 md:grid-cols-[9rem_1fr] gap-4 md:gap-10">
              {/* Date */}
              <div className="pt-1">
                <p className="font-body text-[0.58rem] tracking-[0.28em] uppercase text-burgundy">
                  {ev.date}
                </p>
              </div>

              {/* Event detail */}
              <div>
                <h3
                  className="font-display font-medium italic text-ink leading-snug mb-3"
                  style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)" }}
                >
                  {ev.name}
                </h3>
                <p className="font-body text-ink/55 text-[0.88rem] leading-[1.8]">
                  {ev.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 font-body italic text-ink/30 text-[0.78rem]">
          Events are free unless noted. We ask only that you arrive on time and turn off your phone.
        </p>
      </div>
    </section>
  );
}
