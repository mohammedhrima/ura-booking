import { State, getParams, setQuery } from "ura";
import { useQuery } from "../../services/query.js";
import api from "../../services/api.js";
import VenueCard from "../../components/VenueCard.js";
import type { Venue } from "../../services/types.js";

export const title = "Studios · Atelier";
export const keepAlive = true;

function Venues() {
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

	return (
		<main className="wrap venues-page">
			<header className="page-hero" data-reveal>
				<p className="kicker">The studios</p>
				<h1>Pick a city, then a room.</h1>
				<p className="lead">Each studio keeps its own hours. Filter by weather, then step inside.</p>
			</header>
			<div className="filters" data-reveal>
				<div className="chips">
					<ura-loop on={cities} by="">
						{(name: string) => (
							<button
								type="button"
								className={city() === name ? "chip on" : "chip"}
								onclick={() => pick(name)}
							>
								{name === "all" ? "All cities" : name}
							</button>
						)}
					</ura-loop>
				</div>
				<input
					className="search"
					placeholder="Search a studio"
					value={q()}
					oninput={(event: any) => setQ(event.target.value)}
				/>
			</div>
			<ura-if cond={venues.loading && list.length === 0}>
				<p className="lead">Loading studios…</p>
			</ura-if>
			<div className="venue-grid">
				<ura-loop on={list} by="id">
					{(venue: Venue, index: number) => <VenueCard venue={venue} delay={index * 70} />}
				</ura-loop>
			</div>
			<ura-if cond={!venues.loading && list.length === 0}>
				<p className="lead">No studio matches that search.</p>
			</ura-if>
		</main>
	);
}

export default Venues;
