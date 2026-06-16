const STEPS = [
  ["01", "Apply", "Tell us about yourself in one simple application. No fees, ever."],
  ["02", "Screening", "We assess skills, communication, and fit — and invest in getting it right."],
  ["03", "Meet your company", "Interview directly with the North American team you'd support."],
  ["04", "Onboard & train", "We train you on their tools and workflow so you start strong."],
  ["05", "Grow with us", "Ongoing HR, mentorship, and a real path forward — for the long term."],
];

export default function HowItWorks() {
  return (
    <section id="how">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">How it works</span>
          <h2>From application to a career, in <em>five steps.</em></h2>
          <p>A clear, respectful process — designed so you always know where you stand.</p>
        </div>
        <div className="steps">
          {STEPS.map(([num, title, desc]) => (
            <div className="step" key={num}>
              <div className="num">{num}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
