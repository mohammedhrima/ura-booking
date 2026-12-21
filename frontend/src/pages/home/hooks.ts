import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import type { Review, Stats, Venue } from "@/services/types.js";

export function useHome() {
  const venues = useQuery<Venue[]>("venues", () => api.get<Venue[]>("/api/venues"));
  const reviews = useQuery<Review[]>("reviews", () => api.get<Review[]>("/api/reviews"));
  const stats = useQuery<Stats>("stats", () => api.get<Stats>("/api/stats"));
  const list = venues.data || [];
  const places = [...new Set(list.map((venue) => venue.city))];
  return {
    list,
    voices: reviews.data || [],
    counts: stats.data,
    cities: places.length > 0 ? places : ["Lisbon", "Marseille", "Oslo", "Porto"],
  };
}
