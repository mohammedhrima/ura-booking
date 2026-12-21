import { State, getRouteParams, useNavigate } from "ura";
import { useMutation, useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentUserId } from "@/services/session.js";
import type { Room, VenueDetail } from "@/services/types.js";

export function useVenue() {
  const go = useNavigate();
  const id = getRouteParams().id || "";
  const venue = useQuery<VenueDetail>(["venue", id], () => api.get<VenueDetail>(`/api/venues/${id}`));
  const book = useMutation<{ ok: boolean }, { slot: number; user: number; note: string }>((vars) =>
    api.post("/api/book", vars),
  );
  const review = useMutation<{ ok: boolean }, { venue: number; user: number; stars: number; body: string }>((vars) =>
    api.post("/api/review", vars),
  );
  const [slotId, setSlotId] = State(0);
  const [note, setNote] = State("");
  const [flash, setFlash] = State("");
  const [ok, setOk] = State("");
  const [starsPick, setStarsPick] = State(5);
  const [body, setBody] = State("");

  const data = venue.data;
  const rooms = data?.roomList || [];
  const chosen = rooms.flatMap((room: Room) => room.slots).find((slot) => slot.id === slotId());

  const take = async (event: Event) => {
    event.preventDefault();
    setFlash("");
    setOk("");
    if (!slotId()) {
      setFlash("Choose an open hour first.");
      return;
    }
    try {
      await book.mutate({ slot: slotId(), user: currentUserId(), note: note().trim() });
      setOk("The session is held.");
      setNote("");
      setSlotId(0);
      venue.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not hold the session");
    }
  };

  const sendReview = async (event: Event) => {
    event.preventDefault();
    setFlash("");
    setOk("");
    try {
      await review.mutate({
        venue: Number(id),
        user: currentUserId(),
        stars: starsPick(),
        body: body().trim(),
      });
      setOk("Thank you. The note is on the wall.");
      setBody("");
      venue.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not leave a review");
    }
  };

  return {
    error: !!venue.error,
    data,
    rooms,
    reviews: data?.reviews || [],
    slotId: slotId(),
    note: note(),
    flash: flash(),
    ok: ok(),
    starsPick: starsPick(),
    body: body(),
    chosen,
    booking: book.loading,
    reviewing: review.loading,
    pickSlot: (id: number) => setSlotId(id),
    onNote: (event: any) => setNote(event.target.value),
    onStars: (event: any) => setStarsPick(Number(event.target.value)),
    onBody: (event: any) => setBody(event.target.value),
    take,
    sendReview,
    seeSessions: () => go("/bookings"),
  };
}
