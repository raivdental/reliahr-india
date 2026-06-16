const QA = [
  ["Is this a real, stable job?", "Yes. Relia is a registered company placing you in a long-term role with full HR support — not freelance or gig work."],
  ["How does pay work?", "A reliable monthly salary benchmarked to international work, paid on time, with premiums for overlap shifts."],
  ["Do I work from home?", "Yes — Relia is remote-first. You'll need a quiet space and reliable internet; we help with the rest."],
  ["What are the working hours?", "Hours overlap with North American business days. We're upfront about timing before you ever accept a role."],
  ["Do I need prior experience?", "It depends on the role. We hire across levels and train you on each client's tools and workflow."],
  ["Is there a fee to apply?", "Never. Relia never charges candidates — anyone who asks you to pay is not us."],
];

export default function Faq() {
  return (
    <section id="faq" className="faq-sec">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Questions, answered</span>
          <h2>The things you&apos;re <em>wondering.</em></h2>
        </div>
        <div className="faq">
          {QA.map(([q, a]) => (
            <div className="qa" key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
