import { State, getCurrentRoute, onNavigate } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { active, currentUserId } from "@/services/session.js";
import type { User } from "@/services/types.js";

export function paintChrome() {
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

export function useLayout() {
  const path = getCurrentRoute();
  const users = useQuery<User[]>("users", () => api.get<User[]>("/api/users"));
  const [menu, setMenu] = State(false);
  const me = (users.data || []).find((user) => user.id === currentUserId());

  onNavigate(() => setMenu(false));

  return {
    path,
    menu: menu(),
    me,
    homeOn: active("/"),
    venuesOn: active("/venues"),
    bookingsOn: active("/bookings"),
    peopleOn: active("/people"),
    toggleMenu: () => setMenu(!menu()),
  };
}
