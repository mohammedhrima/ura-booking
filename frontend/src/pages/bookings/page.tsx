import type { Booking } from "@/services/types.js";
import { useBookings } from "./hooks.js";

export const title = "Sessions · Atelier";

function Bookings() {
	const bookings = useBookings();

	return (
		<main className="wrap bookings-page">
			<header className="page-hero" data-reveal>
				<p className="kicker">Held sessions</p>
				<h1>The book of studios.</h1>
				<p className="lead">See every held session, or only the ones kept in your name.</p>
			</header>
			<div className="filters" data-reveal>
				<div className="chips">
					<button type="button" className={bookings.mine ? "chip on" : "chip"} onclick={bookings.showMine}>Mine</button>
					<button type="button" className={!bookings.mine ? "chip on" : "chip"} onclick={bookings.showAll}>Everyone</button>
				</div>
			</div>
			<ura-if cond={!!bookings.flash}>
				<p className="flash">{bookings.flash}</p>
			</ura-if>
			<ura-if cond={bookings.loading && bookings.list.length === 0}>
				<p className="lead">Loading sessions…</p>
			</ura-if>
			<ura-if cond={!bookings.loading && bookings.list.length === 0}>
				<div className="empty-card" data-reveal>
					<h2>No sessions held yet.</h2>
					<p className="lead">Choose a studio and take an open hour.</p>
					<a className="btn" href="/venues">Browse studios</a>
				</div>
			</ura-if>
			<div className="book-list">
				<ura-loop on={bookings.list} by="id">
					{(row: Booking) => (
						<article className="book-card" data-reveal>
							<img src={row.image} alt={row.venue} />
							<div>
								<p className="kicker">{row.slot} · {row.room}</p>
								<h2>{row.venue}</h2>
								<p className="lead">{row.note || "No note left for the studio."}</p>
								<p className="who-line">{row.user}</p>
							</div>
							<div className="book-actions">
								<a className="btn ghost" href={`/venues/${row.venueId}`}>Open studio</a>
								<ura-if cond={row.userId === bookings.userId}>
									<button className="btn" type="button" disabled={bookings.cancelling} onclick={() => bookings.release(row.id)}>
										Release
									</button>
								</ura-if>
							</div>
						</article>
					)}
				</ura-loop>
			</div>
		</main>
	);
}

export default Bookings;
