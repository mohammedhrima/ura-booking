import { paintChrome, useLayout } from "./hooks.js";

function Layout(props: { children?: unknown }, children: unknown) {
  const chrome = useLayout();

  return (
    <div className="shell">
      <exec call={() => paintChrome()} />
      <header className={`top ${chrome.menu ? "open" : ""}`}>
        <a className="logo" href="/">
          <span className="mark">A</span>
          <span>
            Atelier
            <small>studios by the hour</small>
          </span>
        </a>
        <button
          className="burger"
          type="button"
          aria-label="Menu"
          onclick={chrome.toggleMenu}
        >
          <span></span>
          <span></span>
        </button>
        <nav className="nav">
          <a className={chrome.homeOn ? "on" : ""} href="/">Home</a>
          <a className={chrome.venuesOn ? "on" : ""} href="/venues">Studios</a>
          <a className={chrome.bookingsOn ? "on" : ""} href="/bookings">Sessions</a>
          <a className={chrome.peopleOn ? "on" : ""} href="/people">People</a>
        </nav>
        <a className="who" href="/people">
          <span className="avatar" style={{ "--hue": String(chrome.me?.hue ?? 28) }}>{chrome.me ? chrome.me.name.slice(0, 1) : "·"}</span>
          <span className="who-copy">
            <strong>{chrome.me ? chrome.me.name : "Person"}</strong>
            <small>{chrome.me ? chrome.me.role : "choose a person"}</small>
          </span>
        </a>
      </header>
      <div className="page" key={chrome.path}>{children}</div>
      <footer className="foot">
        <div>
          <p className="logo-mini">Atelier</p>
          <p>Open studios, held sessions, and a bench that waits for you.</p>
        </div>
        <div className="foot-links">
          <a href="/venues">Browse studios</a>
          <a href="/bookings">Your sessions</a>
          <a href="/people">People</a>
        </div>
        <p className="foot-note">Ura · UraJS · SQLite</p>
      </footer>
    </div>
  );
}

export default Layout;
