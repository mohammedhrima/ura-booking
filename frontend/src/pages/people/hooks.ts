import { State, refresh } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentUserId, setCurrentUser } from "@/services/session.js";
import type { User, Venue } from "@/services/types.js";

function isMaker(role: string) {
  return role === "maker" || role === "host";
}

export function usePeople() {
  const users = useQuery<User[]>("users", () => api.get<User[]>("/api/users"));
  const venues = useQuery<Venue[]>("venues", () => api.get<Venue[]>("/api/venues"));
  const [picked, setPicked] = State(currentUserId());
  const [group, setGroup] = State("all");
  const list = users.data || [];
  const studios = venues.data || [];
  const me = list.find((user) => user.id === picked());
  const shown = list
    .filter((user) => {
      if (group() === "makers") return isMaker(user.role);
      if (group() === "visitors") return !isMaker(user.role);
      return true;
    })
    .slice()
    .sort((left, right) => Number(isMaker(right.role)) - Number(isMaker(left.role)));

  const become = (id: number) => {
    setCurrentUser(id);
    setPicked(id);
    refresh();
  };

  const studioOf = (city: string) => studios.find((venue) => venue.city === city)?.name;

  const noteOf = (user: User) => {
    if (isMaker(user.role)) {
      const studio = studioOf(user.city);
      return studio ? `Keeps ${studio}` : user.city;
    }
    return `${user.books} held ${user.books === 1 ? "session" : "sessions"}`;
  };

  return {
    loading: users.loading,
    list,
    shown,
    me,
    picked: picked(),
    group: group(),
    become,
    noteOf,
    showAll: () => setGroup("all"),
    showMakers: () => setGroup("makers"),
    showVisitors: () => setGroup("visitors"),
  };
}
