export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <div className="logo">
          <img src="/relia-nav.png" alt="relia" style={{ height: 30, width: "auto", display: "block" }} />
        </div>
        <nav className="nav-links">
          <a href="/#why">Why Relia</a>
          <a href="/#roles">Roles</a>
          <a href="/#how">How it works</a>
          <a href="/#life">Life at Relia</a>
          <a href="/#faq">FAQ</a>
        </nav>
        <div className="nav-cta">
          <span className="nav-tag">Careers · India</span>
          <a className="btn btn-gold" href="/apply">Apply now</a>
        </div>
      </div>
    </header>
  );
}
