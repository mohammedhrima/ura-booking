import { State } from "ura";
import { useMutation, useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentUserId } from "@/services/session.js";
import type { Booking } from "@/services/types.js";

export function useBookings() {
  const bookings = useQuery<Booking[]>("bookings", () => api.get<Booking[]>("/api/bookings"));
  const cancel = useMutation<{ ok: boolean }, { id: number; user: number }>((vars) =>
    api.post("/api/cancel", vars),
  );
  const [mine, setMine] = State(true);
  const [flash, setFlash] = State("");
  const userId = currentUserId();
  const list = (bookings.data || []).filter((row) => !mine() || row.userId === userId);

  const release = async (id: number) => {
    setFlash("");
    try {
      await cancel.mutate({ id, user: userId });
      bookings.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not release");
    }
  };

  return {
    loading: bookings.loading,
    list,
    mine: mine(),
    flash: flash(),
    userId,
    cancelling: cancel.loading,
    showMine: () => setMine(true),
    showAll: () => setMine(false),
    release,
  };
}
