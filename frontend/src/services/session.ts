import { getCookie, setCookie, getCurrentRoute } from "ura";

const KEY = "casaUser";

export function currentUserId(): number {
  if (typeof document === "undefined" || typeof document.cookie !== "string") return 2;
  const raw = getCookie(KEY);
  const id = Number(raw || "2");
  return Number.isFinite(id) && id > 0 ? id : 2;
}

export function setCurrentUser(id: number) {
  if (typeof document === "undefined" || typeof document.cookie !== "string") return;
  setCookie(KEY, String(id));
}

export function active(path: string) {
  const here = getCurrentRoute();
  if (path === "/" || path === "/home") return here === "/" || here === "/home";
  return here === path || here.startsWith(path + "/");
}

export function stars(count: number) {
  return "★★★★★".slice(0, count) + "☆☆☆☆☆".slice(0, 5 - count);
}
