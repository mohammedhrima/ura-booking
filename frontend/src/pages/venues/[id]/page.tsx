import { stars } from "@/services/session.js";
import type { Review, Room, Slot } from "@/services/types.js";
import { useVenue } from "./hooks.js";

export const title = "Studio · Atelier";

function VenuePage() {
	const venue = useVenue();
	const data = venue.data;

	return (
		<main className="venue-page">
			<ura-if cond={venue.error}>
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
						<ura-if cond={!!venue.flash}>
							<p className="flash">{venue.flash}</p>
						</ura-if>
						<ura-if cond={!!venue.ok}>
							<p className="okflash">{venue.ok}</p>
						</ura-if>
						<ura-loop on={venue.rooms} by="id">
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
														className={venue.slotId === slot.id ? "slot on" : "slot"}
														onclick={() => venue.pickSlot(slot.id)}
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
							<ura-loop on={venue.reviews} by="id">
								{(row: Review) => (
									<blockquote className="voice">
										<p className="stars">{stars(row.stars)}</p>
										<p>{row.body}</p>
										<footer>{row.user}</footer>
									</blockquote>
								)}
							</ura-loop>
							<form className="review-form" onsubmit={venue.sendReview}>
								<label>
									Stars
									<select
										value={String(venue.starsPick)}
										onchange={venue.onStars}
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
									value={venue.body}
									oninput={venue.onBody}
								></textarea>
								<button className="btn" type="submit" disabled={venue.reviewing}>
									{venue.reviewing ? "Saving" : "Leave a review"}
								</button>
							</form>
						</section>
					</div>
					<aside className="book-panel" data-reveal>
						<p className="kicker">Hold a session</p>
						<h2>{venue.chosen ? venue.chosen.label : "Choose a slot"}</h2>
						<p className="lead">{venue.chosen ? `${venue.chosen.room} · ${data?.name}` : "Open hours stay gold until you take one."}</p>
						<form onsubmit={venue.take}>
							<textarea
								placeholder="A short note for the studio"
								value={venue.note}
								oninput={venue.onNote}
							></textarea>
							<button className="btn" type="submit" disabled={venue.booking}>
								{venue.booking ? "Holding" : "Hold this hour"}
							</button>
						</form>
						<button className="btn ghost" type="button" onclick={venue.seeSessions}>See sessions</button>
					</aside>
				</section>
			</ura-if>
		</main>
	);
}

export default VenuePage;
