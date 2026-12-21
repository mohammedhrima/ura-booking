import type { Venue } from "../services/types.js";

function VenueCard(props: { venue: Venue; delay?: number }) {
	const venue = props.venue;
	return (
		<a
			className={`venue-card tone-${venue.tone}`}
			href={`/venues/${venue.id}`}
			data-reveal
			style={{ "--delay": `${props.delay || 0}ms` }}
		>
			<div className="venue-photo">
				<img src={venue.image} alt={venue.name} />
				<span className="venue-city">{venue.city}</span>
			</div>
			<div className="venue-copy">
				<p className="kicker">{venue.openSlots} open hours</p>
				<h3>{venue.name}</h3>
				<p>{venue.blurb}</p>
				<span className="venue-go">Enter the studio</span>
			</div>
		</a>
	);
}

export default VenueCard;
