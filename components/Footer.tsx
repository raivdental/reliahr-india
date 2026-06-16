export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <div className="logo on-dark">
            <img src="/relia-foot.png" alt="relia" style={{ height: 28, width: "auto", display: "block" }} />
          </div>
          <small style={{ display: "block", marginTop: 10 }}>Reliable HR Solutions · Careers in India</small>
        </div>
        <div className="foot-cols">
          <div className="foot-col">
            <h4>Careers</h4>
            <a href="/#why">Why Relia</a>
            <a href="/#roles">Open roles</a>
            <a href="/#how">How it works</a>
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <a href="/#life">Life at Relia</a>
            <a href="/#faq">FAQ</a>
            <a href="https://reliahr.com">For employers ↗</a>
          </div>
          <div className="foot-col">
            <h4>Get started</h4>
            <a href="/apply">Apply now</a>
            <a href="/apply">Contact us</a>
          </div>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 34 }}><small>© 2026 Relia. All rights reserved. · Relia never charges candidates a fee.</small></div>
    </footer>
  );
}
