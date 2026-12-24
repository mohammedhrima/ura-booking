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

![Atelier home page](assets/home.jpg)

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
ura install
make test
make run
```

`ura install` gets the packages in `ura.lock`.

`make test` builds the app, compiles `tests/` with `ura tests`, then runs `./check`.

`make run` serves `http://127.0.0.1:8080`.

Or step by step:

```
ura install
make frontend
make backend
./app
```

`make reset` drops `database/booking.db`, then runs `make run`, so the seed writes the tables again.

## Pages

| Path | Role |
|---|---|
| `/` | home, studios, voices |
| `/venues` | city filter and search |
| `/venues/:id` | rooms, slots, sessions, notes |
| `/bookings` | held sessions, release |
| `/people` | makers and visitors, switch who you are |
| `/docs` | API routes with input and output |

![A studio page with rooms, open slots and the booking form](assets/studio.jpg)

## Layout

| Path | Role |
|---|---|
| `backend/app.ura` | boot + listen |
| `backend/settings/` | port and db path |
| `backend/modules/` | users, venues, rooms, slots, bookings, reviews, stats |
| `backend/shared/` | text check for notes and reviews |
| `database/` | per-table schema and seed, SQLite file |
| `frontend/src/` | UraJS pages, layout, images |
| `tests/` | page and API checks |
| `Makefile` | frontend, backend, run, test, reset |

## Tables

- `users` makers and visitors
- `venues` studios
- `rooms` belong to a studio
- `slots` belong to a room
- `bookings` join a slot and a user
- `reviews` join a studio and a user

## Built with

| Tool | Used for |
|---|---|
| [Ura](https://github.com/uranest/ura) | the compiler |
| [cstd](https://github.com/uranest/cstd) | C standard library bindings |
| [core](https://github.com/uranest/core) | Ura standard library: Array, String, io, Map, Set, Pool |
| [http](https://github.com/uranest/http) | HTTP/1.1 server with Express-style routing |
| [sqlite](https://github.com/uranest/sqlite) | SQLite bindings |
| [db](https://github.com/uranest/db) | database facade over SQLite |
| [json](https://github.com/uranest/json) | JSON parse, build and encode |
| [orm](https://github.com/uranest/orm) | table models: schema, migrations and rows |
| [test](https://github.com/uranest/test) | checks for the test suite |
| [UraJS](https://github.com/uranest/ura-js) | the frontend framework, written in TypeScript |
| [SQLite](https://github.com/sqlite/sqlite) | the database file |
| [Node.js](https://github.com/nodejs/node) | builds the frontend (`npm run build`) |

More about Ura: [uranest.github.io/website](https://uranest.github.io/website)
