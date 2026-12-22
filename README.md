<p align="center">
  <img src="https://raw.githubusercontent.com/uranest/core/main/assets/logo.png" width="110" alt="Ura">
</p>

<h1 align="center">Atelier</h1>

<p align="center">
  Open studios with makers, visitors, held sessions, and notes.<br>
  UraJS on the page, Ura on the server, SQLite underneath.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ura-0.0.1-2F74E8" alt="ura 0.0.1">
  <img src="https://img.shields.io/badge/frontend-UraJS-555" alt="UraJS">
  <img src="https://img.shields.io/badge/db-SQLite-555" alt="SQLite">
</p>

![Atelier home](docs/atelier.jpg)

```
  frontend/   UraJS pages, layout, images
     │  HTTP
     ▼
  backend/    settings, modules, shared
     │
     ▼
  database/   schema, seed, SQLite file
```

## Run

From this folder:

```
make test
make run
```

`make test` builds the app, then runs `ura tests`.

`make run` serves `http://127.0.0.1:8080`.

```
ura install
make frontend
make backend
./app
```

`make reset` drops `database/booking.db` so the seed can write the tables again.

## Pages

| Path | Role |
|---|---|
| `/` | home, studios, voices |
| `/venues` | city filter and search |
| `/venues/:id` | rooms, slots, sessions, notes |
| `/bookings` | held sessions, release |
| `/people` | makers and visitors, switch who you are |
| `/docs` | API routes with input and output |

## Layout

| Path | Role |
|---|---|
| `backend/app.ura` | boot + listen |
| `backend/settings/` | port and db path |
| `backend/modules/` | users, venues, rooms, slots, bookings, reviews, stats |
| `backend/shared/` | DTOs, request body, static UI |
| `database/` | per-table schema and seed, SQLite file |
| `frontend/src/` | UraJS pages, layout, images |
| `tests/` | page and API checks |
| `Makefile` | frontend, backend, run, reset |

## Tables

- `users` makers and visitors
- `venues` studios
- `rooms` belong to a studio
- `slots` belong to a room
- `bookings` join a slot and a user
- `reviews` join a studio and a user

## Stack

- [Ura](https://github.com/uranest/ura)
- [UraJS](https://github.com/uranest/ura-js)
- [uranest/http](https://github.com/uranest/http)
- [uranest/db](https://github.com/uranest/db)
- [uranest/orm](https://github.com/uranest/orm)
- [uranest/sqlite](https://github.com/uranest/sqlite)
- [uranest/json](https://github.com/uranest/json)
- [uranest/test](https://github.com/uranest/test)
- [uranest.github.io/website](https://uranest.github.io/website)
- [github.com/uranest](https://github.com/uranest)
