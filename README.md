<div align="center">
  <img src="docs/banner.svg" alt="Book-worm — a small, carefully chosen library for curious minds" width="100%" />
</div>

<div align="center">

**A small, carefully chosen library for curious minds.**
Eight books. Three genres. A shelf that never closes.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=0b0b0f)](https://react.dev) [![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white&labelColor=0b0b0f)](https://vite.dev) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=0b0b0f)](https://tailwindcss.com) [![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&logo=three.js&logoColor=white&labelColor=0b0b0f)](https://threejs.org) [![Django](https://img.shields.io/badge/Django-6.1-092E20?style=flat-square&logo=django&logoColor=white&labelColor=0b0b0f)](https://www.djangoproject.com) [![Django REST Framework](https://img.shields.io/badge/DRF-3.18-A30000?style=flat-square&logo=django&logoColor=white&labelColor=0b0b0f)](https://www.django-rest-framework.org) [![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white&labelColor=0b0b0f)](https://docs.docker.com/compose/) [![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=flat-square&logo=sqlite&logoColor=white&labelColor=0b0b0f)](https://www.sqlite.org)

<p>
  <a href="#the-idea">The idea</a> ·
  <a href="#a-look-inside">Screenshots</a> ·
  <a href="#features">Features</a> ·
  <a href="#stack">Stack</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#api">API</a> ·
  <a href="#project-layout">Layout</a>
</p>

</div>

---

## The idea

Most library apps look like spreadsheets with a search bar. **Book-worm** is an attempt to make one feel like a place: dark, quiet, a little cinematic, with eight books chosen one at a time.

The frontend is a React single-page app with a Three.js book field, editorial typography, and a shelf that stays readable at 390px. The backend is a Django REST API that handles the unglamorous parts — accounts, copies, 14-day loans, returns, and waitlists — so the borrow button actually means something.

It is also a complete example of wiring a real client to a real API: token auth, optimistic-feeling interactions, graceful fallbacks when the server is down, and a single fetch layer instead of scattered `fetch` calls.

---

## A look inside

<p align="center">
  <img src="docs/screenshots/home.jpg" alt="Book-worm home page with a Three.js book field" width="100%" />
</p>

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/books.jpg" alt="Book catalogue with search, genre filters, and sorting" />
    </td>
    <td width="50%">
      <img src="docs/screenshots/book-detail.jpg" alt="Book detail page for Dune with loan status" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/my-shelf.jpg" alt="My shelf showing an active loan" />
    </td>
    <td width="50%">
      <img src="docs/screenshots/login.jpg" alt="Sign in page" />
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" alt="Book-worm on a 390px mobile viewport" width="280" />
  <br />
  <sub>Built mobile-first, then given room to breathe on desktop.</sub>
</p>

---

## Features

| | Feature | What it does |
|:--:|---|---|
| 🎬 | **Cinematic home** | A Three.js field of floating books, serif display type, and scroll reveals. The 3D scene is lazy-loaded, so it never blocks the first paint. |
| 🔎 | **A real catalogue** | Search by title or author, filter by genre, sort by newest/oldest/title, or let “Surprise me” shuffle the shelf. |
| 📖 | **Book detail** | Cover, description, publication data, live copy availability, and the reader's own loan state. |
| 🔐 | **Accounts** | Register, sign in, sign out, and stay signed in with a DRF token. “Remember me” chooses `localStorage` or `sessionStorage`. |
| 📚 | **Borrow & return** | A 14-day loan with a due date, a borrow limit, and copy-count checks enforced on the server. |
| ⏳ | **Waitlists** | When every copy is out, join the line. The waitlist count is visible and you can leave at any time. |
| 🗂️ | **My shelf** | Every active loan in one place, with due dates and a one-click return. |
| 🛟 | **Graceful fallback** | The bundled shelf still renders if the API is offline, so the page never flashes empty. |
| 📱 | **Responsive by default** | Desktop, tablet, and a 390px phone layout with a proper mobile menu. |
| 🐳 | **One-command deploy** | Docker Compose builds both services; nginx serves the SPA and proxies `/api` to Django. |

---

## Stack

| Layer | Choice | Why |
|---|---|---|
| **UI** | React 19 + React Router 7 | Component model, client-side routes, and a clean split between pages and hooks. |
| **Build** | Vite 8 | Fast dev server, `/api` proxying, and a small production bundle. |
| **Styling** | Tailwind CSS 4 | Utility styling with a custom ink/brass palette and editorial type. |
| **Motion** | Three.js | The floating book field on the home page, loaded on demand. |
| **API** | Django 6.1 + DRF 3.18 | Models that enforce the lending rules, plus a browsable REST API. |
| **Auth** | DRF Token Authentication | Stateless requests with `Authorization: Token <key>`; no cookie/CORS dance. |
| **Data** | SQLite | Zero setup locally, and a sensible default for a project this size. |
| **Deploy** | Docker Compose + nginx | One origin for the SPA and the API, with SPA fallback and long-lived asset caching. |

### Design notes

- **Palette** — ink `#07080d`, brass `#d9b168`, bone `#f6f0e4`, deep teal `#1b5c58`.
- **Type** — Instrument Serif for display, Inter for everything else.
- **Motion** — one hero moment, restrained reveals elsewhere. The catalogue stays fast.
- **Covers** — stored locally in `frontend/public/covers/`, so the shelf never depends on a third-party image host.

---

## Architecture

```mermaid
flowchart LR
    subgraph Browser
        UI["React SPA<br/>Vite + Tailwind + Three.js"]
        API["src/lib/api.js<br/>single fetch layer"]
        UI --> API
    end

    subgraph Proxy["Same origin"]
        V["Vite dev / nginx<br/>/api → backend:8000"]
    end

    subgraph Server
        DRF["Django REST Framework"]
        AUTH["Token auth"]
        RULES["Books · Borrows · Waitlists"]
        DB[("SQLite")]
        DRF --> AUTH
        DRF --> RULES
        RULES --> DB
    end

    API -->|"Authorization: Token ..."| V
    V --> DRF
```

The frontend never talks to Django directly. In development Vite proxies `/api` to `127.0.0.1:8000`; in production nginx does the same thing to the `backend` container. One origin means no CORS configuration and no environment-specific API URLs in the client.

---

## Quick start

### Option 1 — Docker

```bash
docker compose up --build
```

| Service | URL |
|---|---|
| Frontend | http://localhost:8080 |
| API | http://localhost:8000/api/books/ |
| Django admin | http://localhost:8000/admin/ |

The backend container runs migrations and `seed_books` on startup, so the shelf is populated on the first boot. Create an admin account with:

```bash
docker compose exec backend python manage.py createsuperuser
```

### Option 2 — Run it locally

**Prerequisites:** Python 3.12+ and Node 22+.

Start the API:

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env          # then edit SECRET_KEY
python manage.py migrate
python manage.py seed_books
python manage.py runserver
```

Then the frontend, in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000**.

> **Why port 3000?** Vite's default `5173` can fall inside a Windows Hyper-V reserved port range and fail with `EACCES`. Port 3000 is outside that range. Vite proxies `/api` to `http://127.0.0.1:8000`, so there is still nothing to configure for CORS.

To build the production bundle:

```bash
cd frontend
npm run build
npm run preview
```

---

## API

All authenticated requests send `Authorization: Token <key>`.

| Method | Endpoint | What it does |
|---|---|---|
| `GET` | `/api/books/` | List books. Supports `?genre=`, `?search=`, `?ordering=`, `?featured=1` |
| `GET` | `/api/books/:slug/` | One book, including the reader's loan and waitlist flags |
| `POST` | `/api/books/:slug/borrow/` | Borrow a copy · auth |
| `POST` | `/api/books/:slug/return/` | Return your copy · auth |
| `POST` | `/api/books/:slug/waitlist/` | Join the waitlist · auth |
| `DELETE` | `/api/books/:slug/waitlist/` | Leave the waitlist · auth |
| `POST` | `/api/accounts/register/` | Create an account and return a token |
| `POST` | `/api/accounts/login/` | Sign in and return a token |
| `POST` | `/api/accounts/logout/` | Delete the current token · auth |
| `GET` | `/api/accounts/me/` | The signed-in reader · auth |
| `GET` | `/api/accounts/borrows/` | The reader's loans. Add `?active=1` for current ones · auth |

<details>
<summary><strong>Example: borrow a book</strong></summary>

```bash
# 1. Sign in and keep the token
curl -s http://127.0.0.1:8000/api/accounts/login/ \
  -H "Content-Type: application/json" \
  -d '{"email":"reader@example.com","password":"ShelfDemo!42"}'

# 2. Borrow Dune
curl -s -X POST http://127.0.0.1:8000/api/books/dune/borrow/ \
  -H "Authorization: Token <your-token>"
```

</details>

### Environment variables

| Variable | Service | Default | Purpose |
|---|---|---|---|
| `SECRET_KEY` | backend | insecure dev key | Django signing key. Set a real one outside development. |
| `DEBUG` | backend | `False` | Enables Django's debug mode. |
| `ALLOWED_HOSTS` | backend | `localhost,127.0.0.1` | Comma-separated hostnames Django will serve. |
| `VITE_API_URL` | frontend build | `/api` | Point the client at a different API origin. |

---

## Project layout

```text
Library/
├── backend/
│   ├── accounts/                 # custom email user, token auth, /me, /borrows
│   ├── books/                    # books, loans, waitlists, DRF views and serializers
│   │   └── management/commands/  # seed_books
│   ├── core/                     # settings and root URL config
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── public/
│   │   ├── covers/               # local cover art
│   │   └── library.ico
│   ├── src/
│   │   ├── components/           # nav, cards, 3D scene, layout
│   │   ├── context/              # AuthContext
│   │   ├── data/                 # fallback shelf
│   │   ├── hooks/                # useBooks, useBook
│   │   ├── lib/                  # api client + normalizers
│   │   └── pages/                # home, catalogue, detail, shelf, auth
│   ├── nginx.conf
│   ├── vite.config.js
│   └── Dockerfile
├── docs/
│   ├── banner.svg
│   └── screenshots/
├── docker-compose.yml
└── README.md
```

---

## How the data flows

1. **`src/lib/api.js`** is the only file that calls `fetch`. It attaches the token, turns DRF errors into readable messages, and exposes small functions such as `listBooks`, `borrowBook`, and `signIn`.
2. **`src/lib/normalize.js`** translates Django's `snake_case` payload into the `camelCase` shape the UI already uses. The backend can change without rewriting every component.
3. **`src/hooks/useBooks.js` / `useBook.js`** fetch with a bundled fallback, so the shelf still renders if the API is down. A `status` flag tells the detail page when it is showing the offline copy.
4. **`src/context/AuthContext.jsx`** keeps the signed-in reader, persists the token, and clears the session when the API returns `401`.
5. **`src/pages/BookDetail.jsx`** performs the borrow, return, and waitlist actions, then replaces the book payload with the server's response — so availability and waitlist counts stay honest without a full reload.

### Lending rules live on the server

The UI can disable a button, but the model is the source of truth:

- a book cannot be borrowed if every copy is out;
- a reader cannot hold two active loans of the same book;
- a reader has a configurable borrow limit (default `5`);
- loans last **14 days** and track `borrowed_at`, `due_at`, and `returned_at`;
- overdue status is derived, not stored.

That is deliberate: client-side checks are a courtesy, server-side checks are the rule.

---

## Roadmap

- [x] Cinematic React frontend with a Three.js hero
- [x] Django REST API with token auth
- [x] Borrow, return, and waitlist flows
- [x] My Shelf and responsive navigation
- [x] Docker Compose + nginx deployment
- [ ] Email the next reader when a waitlisted copy returns
- [ ] Loan renewal and a small reading-history view
- [ ] API test suite for auth, borrowing, and waitlists
- [ ] PostgreSQL and object storage for production
- [ ] Cover uploads from the Django admin

---

## Notes

- Book covers are used for demonstration only and belong to their respective publishers.
- The seeded shelf is eight classics and modern favourites; replace it with your own catalogue from the admin.
- The project is built for learning and portfolio use. If you reuse it, a link back is appreciated.

<div align="center">
  <sub>Built by <a href="https://github.com/Soroush-Eghdami">Soroush Eghdami</a> · every book is a door.</sub>
</div>
