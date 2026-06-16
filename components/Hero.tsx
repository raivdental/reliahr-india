export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div>
          <span className="eyebrow on-navy">Careers at Relia · Work from India</span>
          <h1>Build a global career, <em>reliably.</em></h1>
          <p className="lead">Work directly with leading North American companies — from the comfort of home. World-class work, international pay, and a team that treats you like the professional you are.</p>
          <div className="hero-cta">
            <a className="btn btn-gold" href="#roles">View open roles →</a>
            <a className="btn btn-ghost on-navy" href="#how">How it works</a>
          </div>
          <div className="hero-pills">
            <span className="pill"><span className="dot"></span>USD-grade pay</span>
            <span className="pill"><span className="dot"></span>Work from home</span>
            <span className="pill"><span className="dot"></span>Real career growth</span>
            <span className="pill"><span className="dot"></span>Always-on HR support</span>
          </div>
        </div>
        <div className="hero-card">
          <div className="k">Why people choose Relia</div>
          <div className="big">Not a BPO.</div>
          <div className="sub">A long-term career with a company that invests in you.</div>
          <hr />
          <div className="mini-row"><span>Pay benchmarked to</span><b>international work</b></div>
          <div className="mini-row"><span>Work model</span><b>Remote-first</b></div>
          <div className="mini-row"><span>You&apos;ll support</span><b>US &amp; Canada teams</b></div>
          <div className="mini-row"><span>Backed by</span><b>Full HR team</b></div>
        </div>
      </div>
    </section>
  );
}
