# booking

Sample booking app: pick a slot, store it, show it in the browser.

```
  browser
     │  HTTP
     ▼
  api/routes.ura  ──▶  services/booking.ura
                           │
                           ▼
                        db/  (@/db → sqlite)
                           │
                           ▼
                        web/  HTML templates
```

## Run

```
ura install
ura app.ura
./app
```

Open `http://127.0.0.1:8080`.

## Layout

| Path | Role |
|---|---|
| `app.ura` | boot + listen |
| `api/routes.ura` | HTTP routes |
| `services/` | book / list logic |
| `db/` | schema, seed, queries |
| `web/` | HTML + fill helpers |

## Stack

- [uranest/http](https://github.com/uranest/http)
- [uranest/db](https://github.com/uranest/db)
- [uranest/sqlite](https://github.com/uranest/sqlite)
