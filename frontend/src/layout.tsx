import Ura, { State, getCurrentRoute, onNavigate } from "ura";
import { useQuery } from "./services/query.js";
import api from "./services/api.js";
import { active, currentUserId } from "./services/session.js";
import type { User } from "./services/types.js";

function paintChrome() {
  const top = document.querySelector(".top");
  const onScroll = () => {
    if (!top) return;
    top.classList.toggle("scrolled", window.scrollY > 18);
  };
  onScroll();

  const seen = new WeakSet<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("in");
      }
    },
    { threshold: 0.01, rootMargin: "80px 0px 80px 0px" },
  );
  const scan = () => {
    for (const node of Array.from(document.querySelectorAll("[data-reveal]"))) {
      if (seen.has(node)) continue;
      seen.add(node);
      io.observe(node);
      const box = node.getBoundingClientRect();
      if (box.bottom > 0 && box.top < window.innerHeight) node.classList.add("in");
    }
  };
  scan();

  const state = window as any;
  if (state.__casaChrome) {
    state.__casaScan = scan;
    scan();
    return;
  }
  state.__casaChrome = true;
  state.__casaScan = scan;
  window.addEventListener("scroll", onScroll, { passive: true });
  const mo = new MutationObserver(() => state.__casaScan?.());
  mo.observe(document.body, { childList: true, subtree: true });
}

function Layout(props: { children?: unknown }, children: unknown) {
  const path = getCurrentRoute();
  const users = useQuery<User[]>("users", () => api.get<User[]>("/api/users"));
  const [menu, setMenu] = State(false);
  const me = (users.data || []).find((user) => user.id === currentUserId());

  onNavigate(() => setMenu(false));

  return (
    <div className="shell">
      <exec call={() => paintChrome()} />
      <header className={`top ${menu() ? "open" : ""}`}>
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
          onclick={() => setMenu(!menu())}
        >
          <span></span>
          <span></span>
        </button>
        <nav className="nav">
          <a className={active("/") ? "on" : ""} href="/">Home</a>
          <a className={active("/venues") ? "on" : ""} href="/venues">Studios</a>
          <a className={active("/bookings") ? "on" : ""} href="/bookings">Sessions</a>
          <a className={active("/people") ? "on" : ""} href="/people">People</a>
        </nav>
        <a className="who" href="/people">
          <span className="avatar" style={{ "--hue": String(me?.hue ?? 28) }}>{me ? me.name.slice(0, 1) : "·"}</span>
          <span className="who-copy">
            <strong>{me ? me.name : "Person"}</strong>
            <small>{me ? me.role : "choose a person"}</small>
          </span>
        </a>
      </header>
      <div className="page" key={path}>{children}</div>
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
