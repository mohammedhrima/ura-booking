import { State, refresh } from "ura";
import { useQuery } from "../../services/query.js";
import api from "../../services/api.js";
import { currentUserId, setCurrentUser } from "../../services/session.js";
import type { User, Venue } from "../../services/types.js";

export const title = "People · Atelier";

function isMaker(role: string) {
	return role === "maker" || role === "host";
}

function People() {
	const users = useQuery<User[]>("users", () => api.get<User[]>("/api/users"));
	const venues = useQuery<Venue[]>("venues", () => api.get<Venue[]>("/api/venues"));
	const [picked, setPicked] = State(currentUserId());
	const [group, setGroup] = State("all");
	const list = users.data || [];
	const studios = venues.data || [];
	const me = list.find((user) => user.id === picked());
	const shown = list
		.filter((user) => {
			if (group() === "makers") return isMaker(user.role);
			if (group() === "visitors") return !isMaker(user.role);
			return true;
		})
		.slice()
		.sort((left, right) => Number(isMaker(right.role)) - Number(isMaker(left.role)));

	const become = (id: number) => {
		setCurrentUser(id);
		setPicked(id);
		refresh();
	};

	const studioOf = (city: string) => studios.find((venue) => venue.city === city)?.name;

	const noteOf = (user: User) => {
		if (isMaker(user.role)) {
			const studio = studioOf(user.city);
			return studio ? `Keeps ${studio}` : user.city;
		}
		return `${user.books} held ${user.books === 1 ? "session" : "sessions"}`;
	};

	const row = (user: User) => {
		const here = picked() === user.id;
		return (
			<button
				className={here ? "person-row on" : "person-row"}
				type="button"
				onclick={() => become(user.id)}
			>
				<span className="avatar" style={{ "--hue": String(user.hue) }}>{user.name.slice(0, 1)}</span>
				<span className="person-copy">
					<strong>{user.name}</strong>
					<small>{user.role} · {user.city}</small>
				</span>
				<span className="person-note">{noteOf(user)}</span>
				<span className="person-state">{here ? "Current" : "Switch"}</span>
			</button>
		);
	};

	return (
		<main className="wrap people-page">
			<header className="page-hero" data-reveal>
				<p className="kicker">People</p>
				<h1>Switch person.</h1>
				<p className="lead">Sessions and notes follow the person in the header.</p>
			</header>

			<ura-if cond={!!me}>
				<section className="now" data-reveal>
					<span className="avatar big" style={{ "--hue": String(me?.hue ?? 28) }}>{me ? me.name.slice(0, 1) : "·"}</span>
					<div>
						<p className="kicker">Current</p>
						<h2>{me ? me.name : "Person"}</h2>
						<p className="lead">{me ? `${me.role} · ${me.city} · ${noteOf(me)}` : ""}</p>
					</div>
				</section>
			</ura-if>

			<div className="filters" data-reveal>
				<div className="chips">
					<button type="button" className={group() === "all" ? "chip on" : "chip"} onclick={() => setGroup("all")}>Everyone</button>
					<button type="button" className={group() === "makers" ? "chip on" : "chip"} onclick={() => setGroup("makers")}>Makers</button>
					<button type="button" className={group() === "visitors" ? "chip on" : "chip"} onclick={() => setGroup("visitors")}>Visitors</button>
				</div>
			</div>

			<ura-if cond={users.loading && list.length === 0}>
				<p className="lead">Loading people…</p>
			</ura-if>

			<div className="people-list">
				<ura-loop on={shown} by="id">
					{(user: User) => row(user)}
				</ura-loop>
			</div>
		</main>
	);
}

export default People;
