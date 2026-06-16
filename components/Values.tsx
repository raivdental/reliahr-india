const VALUES = [
  ["⌂", "Remote-first", "Do your best work from wherever you are. We built for it from day one."],
  ["⇧", "Growth-minded", "We promote from within and invest in the people who build with us."],
  ["⚖", "Respect, always", "You're a professional and a colleague — never just a seat to fill."],
  ["⚓", "Stability", "Real employment, real benefits, real careers — not gig-by-gig work."],
];

export default function Values() {
  return (
    <section id="life">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Life at Relia</span>
          <h2>What we stand <em>for.</em></h2>
          <p>The values that shape how we hire, how we treat each other, and how we grow.</p>
        </div>
        <div className="values">
          {VALUES.map(([ic, title, desc]) => (
            <div className="value" key={title}>
              <div className="ic">{ic}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
