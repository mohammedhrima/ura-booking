import type { User } from "@/services/types.js";
import { usePeople } from "./hooks.js";

export const title = "People · Atelier";

function People() {
	const people = usePeople();

	const row = (user: User) => {
		const here = people.picked === user.id;
		return (
			<button
				className={here ? "person-row on" : "person-row"}
				type="button"
				onclick={() => people.become(user.id)}
			>
				<span className="avatar" style={{ "--hue": String(user.hue) }}>{user.name.slice(0, 1)}</span>
				<span className="person-copy">
					<strong>{user.name}</strong>
					<small>{user.role} · {user.city}</small>
				</span>
				<span className="person-note">{people.noteOf(user)}</span>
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

			<ura-if cond={!!people.me}>
				<section className="now" data-reveal>
					<span className="avatar big" style={{ "--hue": String(people.me?.hue ?? 28) }}>{people.me ? people.me.name.slice(0, 1) : "·"}</span>
					<div>
						<p className="kicker">Current</p>
						<h2>{people.me ? people.me.name : "Person"}</h2>
						<p className="lead">{people.me ? `${people.me.role} · ${people.me.city} · ${people.noteOf(people.me)}` : ""}</p>
					</div>
				</section>
			</ura-if>

			<div className="filters" data-reveal>
				<div className="chips">
					<button type="button" className={people.group === "all" ? "chip on" : "chip"} onclick={people.showAll}>Everyone</button>
					<button type="button" className={people.group === "makers" ? "chip on" : "chip"} onclick={people.showMakers}>Makers</button>
					<button type="button" className={people.group === "visitors" ? "chip on" : "chip"} onclick={people.showVisitors}>Visitors</button>
				</div>
			</div>

			<ura-if cond={people.loading && people.list.length === 0}>
				<p className="lead">Loading people…</p>
			</ura-if>

			<div className="people-list">
				<ura-loop on={people.shown} by="id">
					{(user: User) => row(user)}
				</ura-loop>
			</div>
		</main>
	);
}

export default People;
