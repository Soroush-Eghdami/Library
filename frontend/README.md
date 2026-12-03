# Book-worm frontend

The React rebuild of the Book-worm library: a dark, editorial shelf with a
Three.js hero, Tailwind styling, client-side routing, and a real Django API
behind the borrow button.

## Run it

Start the API first:

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_books
python manage.py runserver
```

Then the frontend:

```bash
cd frontend
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:3000`) and proxies `/api`
to `http://127.0.0.1:8000`, so there is no CORS setup to think about. Port 3000
is deliberate: Windows can reserve Vite's default 5173 for Hyper-V, which makes
the dev server fail with `EACCES`.

## Build it

```bash
npm run build
npm run preview
```

The production build lands in `dist/`. The included Dockerfile builds that
folder and serves it with nginx. nginx proxies `/api` and `/admin` to the
`backend` service, so the frontend and API share an origin.

## How the data flows

- `src/lib/api.js` — the only place that calls `fetch`. It attaches the auth
  token, turns DRF errors into readable messages, and exposes small functions
  such as `listBooks`, `borrowBook`, and `signIn`.
- `src/lib/normalize.js` — translates Django's snake_case payload into the
  camelCase shape the UI components already use.
- `src/hooks/useBooks.js` / `useBook.js` — fetch with a bundled local fallback,
  so the shelf still renders if the API is down.
- `src/context/AuthContext.jsx` — keeps the signed-in reader, stores the token
  in `localStorage`, and clears it when the API returns `401`.
- `src/data/books.js` — the fallback shelf and the genre artwork metadata.
- `public/covers/` — local cover images, so the shelf does not depend on a
  third-party image host.

Set `VITE_API_URL` if the API lives somewhere other than `/api`:

```bash
VITE_API_URL=https://api.example.com/api npm run build
```

## API endpoints

| Method | Path | What it does |
| --- | --- | --- |
| `GET` | `/api/books/` | List books (`?genre=`, `?search=`, `?ordering=`, `?featured=1`) |
| `GET` | `/api/books/:slug/` | One book, including the reader's loan/waitlist flags |
| `POST` | `/api/books/:slug/borrow/` | Borrow a copy (auth required) |
| `POST` | `/api/books/:slug/return/` | Return your copy (auth required) |
| `POST` | `/api/books/:slug/waitlist/` | Join the waitlist (auth required) |
| `DELETE` | `/api/books/:slug/waitlist/` | Leave the waitlist (auth required) |
| `POST` | `/api/accounts/register/` | Create a card and return a token |
| `POST` | `/api/accounts/login/` | Sign in and return a token |
| `POST` | `/api/accounts/logout/` | Delete the current token |
| `GET` | `/api/accounts/me/` | The signed-in reader |
| `GET` | `/api/accounts/borrows/` | The reader's loans (`?active=1` for current) |

Authenticated requests send `Authorization: Token <key>`.
