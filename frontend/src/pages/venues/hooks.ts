import { State, getParams, setQuery } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import type { Venue } from "@/services/types.js";

export function useVenues() {
  const venues = useQuery<Venue[]>("venues", () => api.get<Venue[]>("/api/venues"));
  const start = getParams().city || "all";
  const [city, setCity] = State(start);
  const [q, setQ] = State("");
  const list = (venues.data || []).filter((venue) => {
    const cityOk = city() === "all" || venue.city === city();
    const text = `${venue.name} ${venue.city} ${venue.blurb}`.toLowerCase();
    return cityOk && text.includes(q().trim().toLowerCase());
  });
  const cities = ["all", ...new Set((venues.data || []).map((venue) => venue.city))];

  const pick = (next: string) => {
    setCity(next);
    setQuery("city", next === "all" ? null : next);
  };

  return {
    loading: venues.loading,
    list,
    cities,
    city: city(),
    q: q(),
    pick,
    onSearch: (event: any) => setQ(event.target.value),
  };
}
