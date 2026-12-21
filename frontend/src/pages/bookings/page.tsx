import { State } from "ura";
import { useMutation, useQuery } from "../../services/query.js";
import api from "../../services/api.js";
import { currentUserId } from "../../services/session.js";
import type { Booking } from "../../services/types.js";

export const title = "Sessions · Atelier";

function Bookings() {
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

	return (
		<main className="wrap bookings-page">
			<header className="page-hero" data-reveal>
				<p className="kicker">Held sessions</p>
				<h1>The book of studios.</h1>
				<p className="lead">See every held session, or only the ones kept in your name.</p>
			</header>
			<div className="filters" data-reveal>
				<div className="chips">
					<button type="button" className={mine() ? "chip on" : "chip"} onclick={() => setMine(true)}>Mine</button>
					<button type="button" className={!mine() ? "chip on" : "chip"} onclick={() => setMine(false)}>Everyone</button>
				</div>
			</div>
			<ura-if cond={!!flash()}>
				<p className="flash">{flash()}</p>
			</ura-if>
			<ura-if cond={bookings.loading && list.length === 0}>
				<p className="lead">Loading sessions…</p>
			</ura-if>
			<ura-if cond={!bookings.loading && list.length === 0}>
				<div className="empty-card" data-reveal>
					<h2>No sessions held yet.</h2>
					<p className="lead">Choose a studio and take an open hour.</p>
					<a className="btn" href="/venues">Browse studios</a>
				</div>
			</ura-if>
			<div className="book-list">
				<ura-loop on={list} by="id">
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
								<ura-if cond={row.userId === userId}>
									<button className="btn" type="button" disabled={cancel.loading} onclick={() => release(row.id)}>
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
