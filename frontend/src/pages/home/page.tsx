import { useQuery } from "../../services/query.js";
import api from "../../services/api.js";
import VenueCard from "../../components/VenueCard.js";
import { stars } from "../../services/session.js";
import type { Review, Stats, Venue } from "../../services/types.js";

export const title = "Atelier · studios by the hour";

function Home() {
	const venues = useQuery<Venue[]>("venues", () => api.get<Venue[]>("/api/venues"));
	const reviews = useQuery<Review[]>("reviews", () => api.get<Review[]>("/api/reviews"));
	const stats = useQuery<Stats>("stats", () => api.get<Stats>("/api/stats"));
	const list = venues.data || [];
	const voices = reviews.data || [];
	const counts = stats.data;
	const places = [...new Set(list.map((venue) => venue.city))];
	const cities = places.length > 0 ? places : ["Lisbon", "Marseille", "Oslo", "Porto"];

	return (
		<main>
			<section className="hero">
				<div className="hero-photo">
					<img src="/assets/hero.jpg" alt="Atelier pavilion at dusk" />
				</div>
				<div className="hero-shade"></div>
				<div className="hero-copy wrap">
					<p className="kicker">A studio for making hours</p>
					<h1>Rooms that keep<br />the work for you.</h1>
					<p className="lead">Four studios, six people, and a quiet book of making hours. Choose a bench, leave a note, and arrive when the lamp is already warm.</p>
					<div className="hero-actions">
						<a className="btn" href="/venues">Browse the studios</a>
						<a className="btn ghost" href="/bookings">See held sessions</a>
					</div>
				</div>
				<div className="hero-scroll">scroll</div>
			</section>

			<section className="cities wrap">
				<p className="kicker">Studios by city</p>
				<div className="city-row">
					<ura-loop on={cities} by="">
						{(name: string) => (
							<a className="city" href={`/venues?city=${name}`}>{name}</a>
						)}
					</ura-loop>
				</div>
			</section>

			<section className="wrap stats" data-reveal>
				<article><strong>{counts ? counts.venues : "·"}</strong><span>studios</span></article>
				<article><strong>{counts ? counts.openSlots : "·"}</strong><span>open hours</span></article>
				<article><strong>{counts ? counts.users : "·"}</strong><span>people</span></article>
				<article><strong>{counts ? counts.bookings : "·"}</strong><span>held sessions</span></article>
			</section>

			<section className="wrap block">
				<div className="block-head" data-reveal>
					<p className="kicker">The studios</p>
					<h2>Four rooms of weather.</h2>
				</div>
				<div className="venue-grid">
					<ura-loop on={list} by="id">
						{(venue: Venue, index: number) => <VenueCard venue={venue} delay={index * 90} />}
					</ura-loop>
				</div>
			</section>

			<section className="wrap split" data-reveal>
				<div className="split-photo">
					<img src="/assets/still.jpg" alt="A planted studio with a woven lamp" />
				</div>
				<div>
					<p className="kicker">How a session is kept</p>
					<h2>Arrive, work, leave the room as you found the light.</h2>
					<ol className="steps">
						<li><strong>01</strong><span>Choose a studio and an open hour.</span></li>
						<li><strong>02</strong><span>Hold the session as the person in the header.</span></li>
						<li><strong>03</strong><span>Keep the note, or release the hour later.</span></li>
					</ol>
				</div>
			</section>

			<section className="wrap block">
				<div className="block-head" data-reveal>
					<p className="kicker">Voices</p>
					<h2>What the studios remembered.</h2>
				</div>
				<div className="voice-grid">
					<ura-loop on={voices} by="id">
						{(row: Review) => (
							<blockquote className="voice" data-reveal>
								<p className="stars">{stars(row.stars)}</p>
								<p>{row.body}</p>
								<footer>{row.user} · {row.venue}</footer>
							</blockquote>
						)}
					</ura-loop>
				</div>
			</section>
		</main>
	);
}

export default Home;
