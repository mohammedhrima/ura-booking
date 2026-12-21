import VenueCard from "@/components/VenueCard.js";
import type { Venue } from "@/services/types.js";
import { useVenues } from "./hooks.js";

export const title = "Studios · Atelier";
export const keepAlive = true;

function Venues() {
	const venues = useVenues();

	return (
		<main className="wrap venues-page">
			<header className="page-hero" data-reveal>
				<p className="kicker">The studios</p>
				<h1>Pick a city, then a room.</h1>
				<p className="lead">Each studio keeps its own hours. Filter by weather, then step inside.</p>
			</header>
			<div className="filters" data-reveal>
				<div className="chips">
					<ura-loop on={venues.cities} by="">
						{(name: string) => (
							<button
								type="button"
								className={venues.city === name ? "chip on" : "chip"}
								onclick={() => venues.pick(name)}
							>
								{name === "all" ? "All cities" : name}
							</button>
						)}
					</ura-loop>
				</div>
				<input
					className="search"
					placeholder="Search a studio"
					value={venues.q}
					oninput={venues.onSearch}
				/>
			</div>
			<ura-if cond={venues.loading && venues.list.length === 0}>
				<p className="lead">Loading studios…</p>
			</ura-if>
			<div className="venue-grid">
				<ura-loop on={venues.list} by="id">
					{(venue: Venue, index: number) => <VenueCard venue={venue} delay={index * 70} />}
				</ura-loop>
			</div>
			<ura-if cond={!venues.loading && venues.list.length === 0}>
				<p className="lead">No studio matches that search.</p>
			</ura-if>
		</main>
	);
}

export default Venues;
