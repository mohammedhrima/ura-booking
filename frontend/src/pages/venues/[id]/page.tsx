import { State, getRouteParams, useNavigate } from "ura";
import { useMutation, useQuery } from "../../../services/query.js";
import api from "../../../services/api.js";
import { currentUserId, stars } from "../../../services/session.js";
import type { Review, Room, Slot, VenueDetail } from "../../../services/types.js";

export const title = "Studio · Atelier";

function VenuePage() {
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
	const reviews = data?.reviews || [];
	const chosen = rooms.flatMap((room) => room.slots).find((slot) => slot.id === slotId());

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

	return (
		<main className="venue-page">
			<ura-if cond={!!venue.error}>
				<section className="wrap page-hero">
					<h1>This studio is closed.</h1>
					<a className="btn" href="/venues">Back to studios</a>
				</section>
			</ura-if>
			<ura-if cond={!!data}>
				<section className="venue-hero">
					<img src={data?.image} alt={data?.name} />
					<div className="venue-hero-shade"></div>
					<div className="wrap venue-hero-copy">
						<p className="kicker">{data?.city}</p>
						<h1>{data?.name}</h1>
						<p className="lead">{data?.blurb}</p>
					</div>
				</section>
				<section className="wrap venue-body">
					<div>
						<p className="about" data-reveal>{data?.about}</p>
						<ura-if cond={!!flash()}>
							<p className="flash">{flash()}</p>
						</ura-if>
						<ura-if cond={!!ok()}>
							<p className="okflash">{ok()}</p>
						</ura-if>
						<ura-loop on={rooms} by="id">
							{(room: Room) => (
								<article className="room" data-reveal>
									<header>
										<div>
											<p className="kicker">{room.kind}</p>
											<h2>{room.name}</h2>
										</div>
										<span>{room.seats} seats</span>
									</header>
									<div className="slot-grid">
										<ura-loop on={room.slots} by="id">
											{(slot: Slot) =>
												slot.taken ? (
													<button type="button" className="slot taken" disabled>
														<strong>{slot.day}</strong>
														<span>{slot.hour}</span>
														<small>held</small>
													</button>
												) : (
													<button
														type="button"
														className={slotId() === slot.id ? "slot on" : "slot"}
														onclick={() => setSlotId(slot.id)}
													>
														<strong>{slot.day}</strong>
														<span>{slot.hour}</span>
														<small>open</small>
													</button>
												)
											}
										</ura-loop>
									</div>
								</article>
							)}
						</ura-loop>

						<section className="reviews" data-reveal>
							<p className="kicker">Reviews</p>
							<h2>Notes on the wall</h2>
							<ura-loop on={reviews} by="id">
								{(row: Review) => (
									<blockquote className="voice">
										<p className="stars">{stars(row.stars)}</p>
										<p>{row.body}</p>
										<footer>{row.user}</footer>
									</blockquote>
								)}
							</ura-loop>
							<form className="review-form" onsubmit={sendReview}>
								<label>
									Stars
									<select
										value={String(starsPick())}
										onchange={(event: any) => setStarsPick(Number(event.target.value))}
									>
										<option value="5">5</option>
										<option value="4">4</option>
										<option value="3">3</option>
										<option value="2">2</option>
										<option value="1">1</option>
									</select>
								</label>
								<textarea
									placeholder="Leave a note for the next visitor"
									value={body()}
									oninput={(event: any) => setBody(event.target.value)}
								></textarea>
								<button className="btn" type="submit" disabled={review.loading}>
									{review.loading ? "Saving" : "Leave a review"}
								</button>
							</form>
						</section>
					</div>
					<aside className="book-panel" data-reveal>
						<p className="kicker">Hold a session</p>
						<h2>{chosen ? chosen.label : "Choose a slot"}</h2>
						<p className="lead">{chosen ? `${chosen.room} · ${data?.name}` : "Open hours stay gold until you take one."}</p>
						<form onsubmit={take}>
							<textarea
								placeholder="A short note for the studio"
								value={note()}
								oninput={(event: any) => setNote(event.target.value)}
							></textarea>
							<button className="btn" type="submit" disabled={book.loading}>
								{book.loading ? "Holding" : "Hold this hour"}
							</button>
						</form>
						<button className="btn ghost" type="button" onclick={() => go("/bookings")}>See sessions</button>
					</aside>
				</section>
			</ura-if>
		</main>
	);
}

export default VenuePage;
