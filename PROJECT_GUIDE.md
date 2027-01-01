# Arogya Mitra — Complete Project Guide

This file explains the whole project in one place. Use it before a demo or viva.
It tells you what each file does, where each page gets its data, how the database
works, and where to change common things quickly.

For setup commands and test steps, see [README.md](README.md).
This guide and the README together cover all 12 blocks.

---

## 1. What Arogya Mitra is

Arogya Mitra is a voice-based health information web app for rural Karnataka.
A user can speak or type a health question in Kannada or English. The app gives
short, safe, general health information. It does not diagnose illness and does
not give medicine names or doses.

It also helps the user find nearby hospitals, keep medicine reminders, see past
questions, save health details, contact ASHA workers, read health news, and see
emergency numbers.

### Main user flow

1. User opens the welcome page (`/`) and reads about the app.
2. User creates an account (`/signup`) or logs in (`/login`).
3. User lands on the dashboard (`/dashboard`).
4. User opens the voice assistant (`/assistant`), speaks or types a question.
5. The browser sends the question to our server. The server asks Gemini.
6. The server saves the question and answer, and sends the answer back.
7. The browser shows the answer and reads it aloud.
8. The user can later open Health History (`/history`) to see old questions.

### Safety rules (built into the app)

- General information only. No diagnosis, no medicine names, no doses.
- Emergency signs: tell the user to call **112** or **108** and not wait for the AI.
- Emergency numbers are shown on the dashboard and on `/emergency`.
- The AI replies in simple English or Kannada only.
- No OTP or email is sent. Password reset needs the saved email AND mobile number.

---

## 2. How the parts connect

```
Browser (React app, port 5173)
   |
   |  fetch("/api/...")  -> Vite proxy -> http://localhost:5000
   v
Express API server (port 5000)
   |-- Prisma ORM ---> PostgreSQL database (Neon)
   |-- Gemini REST API (voice answers, health news)
   |-- OpenStreetMap (Nominatim + Overpass, free, no key)
   v
Cookie "am_token" (JWT, 7 days) keeps the user logged in
```

- The front end never talks to Gemini or the database directly.
- All keys (`GEMINI_API_KEY`, `DATABASE_URL`, `JWT_SECRET`) stay in `server/.env`.
- The login cookie is `httpOnly`, so page scripts cannot read it.
- The browser asks the server for nearby hospitals; the server asks OpenStreetMap.

---

## 3. Folder map

```
arogya-mitra/
|-- package.json                 Root scripts: dev (both), build, install:all
|-- README.md                    Setup, blocks 4-12 notes, test steps 1-17
|-- PROJECT_GUIDE.md             This file
|-- client/                      Front end (React + TypeScript + Tailwind v4 + Vite)
|   |-- index.html               Page title, fonts, favicon link
|   |-- vite.config.ts           Port 5173, proxy /api -> localhost:5000
|   |-- public/favicon.png       Browser tab icon (transparent PNG)
|   `-- src/
|       |-- main.tsx             React start point
|       |-- App.tsx              All page routes
|       |-- index.css            Theme colours, fonts, page background, robot and orb CSS
|       |-- assets/logo.png      App logo (512x512, transparent)
|       |-- assets/logo.svg      Logo source drawing
|       |-- components/          Shared UI parts (see section 7)
|       |-- context/AuthContext  Login state for the whole app
|       |-- i18n/                All text in English and Kannada (see section 8)
|       |-- lib/                 Helpers: API calls, speech, validation, formatting
|       `-- pages/               One file per page (see section 5)
`-- server/                      Back end (Node + Express 5 + TypeScript + Prisma 6)
    |-- .env                     Real values (not in zip, not in Git)
    |-- .env.example             Template with variable names
    |-- prisma/
    |   |-- schema.prisma        Database models (9 tables)
    |   |-- seed.ts              Sample ASHA workers (14 rows)
    |   `-- migrations/          SQL for the tables
    `-- src/
        |-- index.ts             Starts the HTTP server on PORT
        |-- app.ts               Middleware and all /api route mounting
        |-- config/env.ts        Reads and checks .env values
        |-- routes/              8 route files (all API endpoints)
        |-- lib/                 gemini, maps, news, jwt, prisma, rateLimit, requireAuth
        `-- validation/auth.ts   Sign-up / login / reset rules (Zod)
```

---

## 4. Run it locally (short version)

Full steps, columns and screenshots are in `README.md`. Short version:

```bash
# 1. Install everything (from the project root)
npm run install:all

# 2. Fill server/.env (copy server/.env.example)
#    DATABASE_URL, JWT_SECRET (32+ chars), GEMINI_API_KEY, CLIENT_URL

# 3. Create tables and sample ASHA workers
cd server
npx prisma generate
npx prisma migrate deploy
npm run db:seed
cd ..

# 4. Start server and client together
npm run dev
```

Open `http://localhost:5173`.

### Server `.env` values

| Name | Needed? | Default | What it does |
|---|---|---|---|
| `PORT` | No | `5000` | API server port |
| `CLIENT_URL` | No | `http://localhost:5173` | Allowed front-end address (CORS) |
| `JWT_SECRET` | Yes | none | Signs the login cookie. Must be 32+ characters |
| `DATABASE_URL` | For data | none | PostgreSQL address (Neon). App shows a clear error if missing |
| `GEMINI_API_KEY` | For AI | none | Google Gemini key. Voice answers and news need it |
| `GEMINI_MODEL` | No | `gemini-2.5-flash` | First AI model to try |
| `GEMINI_FALLBACK_MODEL` | No | empty | Backup model(s), comma-separated |
| `GEMINI_TIMEOUT_SECONDS` | No | `20` | Wait per model before trying next (5 to 120) |
| `OVERPASS_URL` | No | OSM Overpass URL | Where nearby hospital search goes |

If a value is empty or still the example text, the server still starts. The
related page shows a clear "not set up" message instead of crashing.

---

## 5. Pages (front end)

All routes are in `client/src/App.tsx`. Pages marked "Login" sit inside
`RequireAuth` and send the user to `/login` when not logged in.

| Route | File in `client/src/pages/` | Login | What the page does |
|---|---|---|---|
| `/` | `WelcomePage.tsx` | No | Landing page: hero, robot with 6 hover feature cards, about, benefits, how it works, example questions, FAQ, privacy, footer |
| `/signup` | `SignupPage.tsx` | No | Create account. Name, email, mobile, state, district, taluk, village, PIN, optional GPS button, password with live rules |
| `/login` | `LoginPage.tsx` | No | Email + password login. Wrong details and "too many attempts" messages |
| `/forgot-password` | `ForgotPasswordPage.tsx` | No | Reset password using email + mobile saved in the account, then new password |
| `/dashboard` | `DashboardPage.tsx` | Yes | Greeting with first name and place, big voice assistant tile, 11 service tiles, 112/108 strip |
| `/assistant` | `AssistantPage.tsx` | Yes | Voice assistant: mic button, orb, chat messages, type box, read-aloud switch, new chat |
| `/hospitals` | `HospitalsPage.tsx` | Yes | Nearby hospitals/clinics: search place, GPS button, radius, filters, call, map, directions |
| `/module/mother` | `ModuleSoonPage.tsx` | Yes | Mother and Child Care info cards |
| `/module/nutrition` | `ModuleSoonPage.tsx` | Yes | Food and Nutrition info cards |
| `/module/schemes` | `ModuleSoonPage.tsx` | Yes | Government Schemes info cards |
| `/module/awareness` | `ModuleSoonPage.tsx` | Yes | Health Awareness info cards |
| `/reminders` | `RemindersPage.tsx` | Yes | Add, edit, pause, mark done and delete medicine/check-up reminders |
| `/history` | `HistoryPage.tsx` | Yes | Past assistant questions and answers. Delete one or clear all |
| `/asha` | `AshaPage.tsx` | Yes | Search ASHA workers by district/taluk, call a worker, send a help request, see own requests |
| `/profile` | `ProfilePage.tsx` | Yes | Account summary (read only) + health profile form: blood group, allergies, conditions, medicines, emergency contact |
| `/news` | `NewsPage.tsx` | Yes | Health news cards from Gemini web search, cached. Refresh button |
| `/emergency` | `EmergencyPage.tsx` | Yes | Big 112 and 108 call buttons, when to call, what to do, what not to do |
| any other path | `App.tsx` | - | Sent back to `/` |

### Page details

**WelcomePage.tsx** (`/`)
- Feature cards stay hidden until the pointer is on the robot, or the robot is
  tapped/focused. While visible, the robot highlights one card every 1.7 s
  (`CYCLE_MS`). Hovering a card highlights it.
- Left cards: features 0, 2, 4. Right cards: 1, 3, 5 (`LEFT_FEATURES`, `RIGHT_FEATURES`).
- Sections in order: Header, Hero (line ~177), Robot + cards (~204), About (#about),
  Benefits (#benefits), How it works, Example questions, FAQ (#faq), Privacy (#privacy), Footer.
- If the user is already logged in, the Login button becomes "Dashboard".
- Text comes from `welcomeCopy.ts`.

**SignupPage.tsx** (`/signup`)
- Client checks in `authClient.ts`: `validateSignup`.
- GPS is optional and asked only when the button is clicked. Coordinates are
  sent as `latitude` and `longitude`.
- Password checklist is `PasswordRules.tsx` with `checkPassword` in `authClient.ts`.
- On success, `AuthContext.register` saves the user and the page goes to `/dashboard`.

**LoginPage.tsx** (`/login`)
- `validateLogin`, then `AuthContext.login`. Server errors are mapped by
  `describeAuthError` in `authClient.ts`.

**ForgotPasswordPage.tsx** (`/forgot-password`)
- Needs email + saved mobile + new password + confirm.
- There is NO OTP or email. The server checks that email and mobile belong to
  the same account (`DETAILS_MISMATCH` if not).
- After success, the old cookie is cleared and the user logs in again.

**DashboardPage.tsx** (`/dashboard`)
- Greeting: `dashboard.greeting` with `{name}`, then `dashboard.sub` and
  `{village}`, `{taluk}`, `{district}`.
- Tiles come from `MODULE_ORDER` (in `appCopy.ts`), links from `MODULE_ROUTES`,
  icons from `MODULE_ICONS`, titles and text from `appCopy.modules[id]`.
- Emergency strip uses `EMERGENCY_NUMBERS` inside this file (112 and 108).
- The emergency tile has a rose/red style; other tiles are white.

**AssistantPage.tsx** (`/assistant`)
- Main action: `sendMessage(raw)` (line ~150). It posts to `/api/assistant/chat`.
- Sends the last 6 messages as `history` so the AI keeps context.
- Voice input: `startListening` uses `createRecognition(lang)` from `lib/speech.ts`
  with `en-IN` or `kn-IN`. If Kannada listening is not supported, it tries
  English (India) once and shows a notice (`micLang`).
- Voice output: `speakAnswer` calls `speakText`. If the device has no Kannada
  voice, it shows a notice and keeps the answer on screen.
- Orb states: `idle`, `listening`, `thinking`, `speaking` (`Orb.tsx` + CSS `.orb-*`).
- Mic notices: `noVoice`, `micDenied`, `noSpeech`, `micNetwork`, `micMissing`,
  `micLang`, `micError` — text in `appCopy.assistant` / `appCopy.errors`.
- "New chat" clears the visible messages only. Old questions stay in History
  because the server saves each Q&A.
- The read-aloud switch (`voiceOn`) is on by default.

**HospitalsPage.tsx** (`/hospitals`)
- First search runs automatically from the user's sign-up place:
  `village, taluk, district, Karnataka` with radius 8 km.
- Search box, GPS button (`useMyLocation`), radius list `RADIUS_OPTIONS`
  `[5, 8, 10, 15, 20, 30]`, filters `["all","hospital","clinic","health_post","government"]`.
- Calls `/api/hospitals/nearby` with `q` OR `lat`+`lng`, plus `radius`.
- Each card shows name, type, government badge, distance, address, phone,
  opening hours if OSM has them, phone call button, OpenStreetMap link and
  directions link.
- Old replies are ignored with a request counter (`requestSeq`).

**RemindersPage.tsx** (`/reminders`)
- Loads `GET /api/reminders`.
- Form: title, type, time, repeat, note. Save uses `POST /api/reminders` or
  `PATCH /api/reminders/:id`.
- Row actions: edit, **Mark done** (`PATCH { markDone: true }`), Pause/Resume
  (`PATCH { active: false/true }`), Delete (`DELETE`, after confirm).
- A `once` reminder turns inactive after it is marked done (server does this).
- Reminders do NOT send phone push notifications. They are a list with done marks.

**HistoryPage.tsx** (`/history`)
- Loads `GET /api/history` (newest first, up to 100).
- Delete one: `DELETE /api/history/:id`. Clear all: `DELETE /api/history`
  (asks confirm first).
- Each item shows question, answer, language and time (`formatDateTime`).

**AshaPage.tsx** (`/asha`)
- Starts with the user's district and taluk; loads workers and own requests.
- Worker cards: name, role, village, taluk, district, phone (call link) and a
  "Ask for help" button.
- Send request panel: choose a worker or "general help", write reason (3–300 chars),
  then `POST /api/asha/requests`.
- Request history cards show reasons, worker, status, time.
- The worker list is sample data (`server/prisma/seed.ts`). The page has a note
  that the numbers are examples.

**ProfilePage.tsx** (`/profile`)
- `GET /api/profile` returns account user + health profile.
- Account box is read only: name, email, mobile, state, district, taluk, village, PIN.
- Form fields: blood group (select), allergies, conditions, medications,
  emergency contact name and phone. Empty text is sent as `null`.
- Save: `PUT /api/profile`. Success shows a green "saved" message.
- Phone must be 10 digits starting 6, 7, 8 or 9.

**NewsPage.tsx** (`/news`)
- Loads `GET /api/news?language=en|kn` when opened and when language changes.
- Shows cards: title, summary, source name, date, "Read more" link (opens in
  new tab), updated time, Refresh button.
- Error codes have their own text: `AI_NOT_CONFIGURED` (needs key), `AI_BUSY`,
  `AI_UNAVAILABLE`/`AI_EMPTY`, DB, session, network.

**EmergencyPage.tsx** (`/emergency`)
- Two big tap-to-call buttons: `tel:112` and `tel:108`.
- Lists: when to call, what to do, what not to do, plus a note.
- All copy is in `moduleCopy.emergency`.

**ModuleSoonPage.tsx** (`/module/:moduleId`)
- For `mother`, `nutrition`, `schemes`, `awareness`: shows info cards from
  `healthContent.ts` (title, intro, blocks with headings and points, note).
- Any unknown module id goes to `/dashboard`.
- The old "coming soon" card still exists as a fallback for other ids.

---

## 6. Login state and route protection

- `client/src/context/AuthContext.tsx` holds `user`, `loading`, `register`,
  `login`, `logout`, `forgotPassword`.
- On first load it calls `GET /api/auth/me`. If the cookie is valid, `user` is set.
- `RequireAuth.tsx` shows "loading" while checking, sends to `/login` if no user.
- Logout: `AppHeader.tsx` goes to `/` first, then calls logout, so the protected
  page does not push the browser to `/login` during the transition.

---

## 7. Shared components (`client/src/components/`)

| File | What it does |
|---|---|
| `AppHeader.tsx` | Top bar for logged-in pages: logo, Dashboard/Assistant/Hospitals links, language switch, logout. Also mobile row of links |
| `AuthLayout.tsx` | Header + card look for login/signup/forgot pages. Exports `cardClass`, `primaryButtonClass`, `sectionHeadingClass` |
| `Logo.tsx` | Shows `assets/logo.png` with `object-contain` |
| `LanguageToggle.tsx` | English / ಕನ್ನಡ switch |
| `RequireAuth.tsx` | Guards protected pages |
| `PageShell.tsx` | Shared layout for service pages (icon, tag, title, sub). Also exports style strings: `PANEL`, `INPUT`, `TEXTAREA_CLASS`, `LABEL`, `PRIMARY_BTN`, `GHOST_BTN`, `SMALL_BTN`, `ALERT`, `OK_ALERT`, `NOTE` |
| `TextField.tsx` | Label + input + error/hint text |
| `PasswordField.tsx` | Password input with eye show/hide button |
| `PasswordRules.tsx` | Live green checklist for the 5 password rules |
| `FeatureCard.tsx` | One hover feature card on the welcome page |
| `Robot.tsx` | CSS robot on the welcome page (face, antenna, arms, wave on active) |
| `Orb.tsx` | Glowing blue sphere for the assistant (`idle`/`listening`/`thinking`/`speaking`) |
| `icons.tsx` | All inline SVG icons by name (`Icon name="mic"`). Add new icons here |

---

## 8. Text and language files (`client/src/i18n/`)

All page text is here. Each file has `en` and `kn` sections with the same keys.

| File | Text for |
|---|---|
| `welcomeCopy.ts` | Brand name, welcome page (nav, hero, features, about, benefits, steps, examples, FAQ, privacy, footer) |
| `authCopy.ts` | Signup, login, forgot password, field labels, password rules, auth errors |
| `appCopy.ts` | Header nav, dashboard, all 11 module titles/text, assistant, hospitals, "coming soon" text, shared error text. Also `MODULE_ORDER` |
| `moduleCopy.ts` | Reminders, history, ASHA, profile, news, emergency pages + their error text |
| `healthContent.ts` | The 4 info pages: mother, nutrition, schemes, awareness. Also `CONTENT_MODULES` list |
| `LanguageContext.tsx` | Current language (`en` or `kn`), saved in localStorage key `arogya-mitra-language`; sets `<html lang>` |

To change any visible words: find the key with the English text, then change
both `en` and `kn` entries. Do not delete keys.

---

## 9. Styling, colours and logo

- `client/src/index.css` starts with `@theme`:
  - Font: `--font-sans: "Plus Jakarta Sans", "Noto Sans Kannada", ...`
  - Colours: `--color-night #0c1a33` (dark text), `--color-ink #5a6b82`
    (grey text), `--color-mist #eef5ff` (light blue), `--color-line #dce8f8`,
    `--color-brand #3a92f5`, `--color-brand-deep #2478e6`,
    `--color-brand-soft #cfe4ff`.
  - In Tailwind classes these become `text-night`, `text-ink`, `bg-mist`,
    `border-line`, `bg-brand`, `bg-brand-deep`, etc.
- `.page-bg` gives the soft blue gradient background used on every page.
- Robot styles: `.robot*` classes (lines ~43-463). Orb styles: `.orb*` classes
  (line ~466 onward). Both are pure CSS and need no images.
- `client/src/index.html` sets the page title, favicon, and loads the two Google
  fonts (Plus Jakarta Sans and Noto Sans Kannada).
- Logo: change `client/src/assets/logo.png` (used by `Logo.tsx`) and
  `client/public/favicon.png` (tab icon). `logo.svg` is the source drawing.
  Logo size on screen: `h-9 w-9` in `AppHeader.tsx`, `AuthLayout.tsx`,
  `WelcomePage.tsx`.
- Most layout is written directly as Tailwind classes inside each page file.
  Shared style strings are in `PageShell.tsx` and `AuthLayout.tsx`.
- No dark mode and no CSS framework files beyond Tailwind v4 (`@tailwindcss/vite`).

---

## 10. Client helpers (`client/src/lib/`)

| File | What it does |
|---|---|
| `api.ts` | `apiRequest(path, {method, body})`: sends cookie, JSON, throws `ApiError` with status, code, field, fields, message. Network fail gives code `NETWORK`. 204 returns `undefined` |
| `authClient.ts` | Front-end form rules: `normalizeMobile`, `checkPassword`, `validateSignup`, `validateLogin`, `validateForgotPassword`, `describeAuthError` |
| `speech.ts` | Speech-to-text and text-to-speech. `SPEECH_LANG` = `en-IN` / `kn-IN`. `createRecognition`, `speechInputSupport` (needs secure page + supported browser), `speakText` (rate 0.95, 60 ms delay), `stopSpeaking` |
| `format.ts` | `formatDateTime`, `formatDate`, `formatTime` in `en-IN` or `kn-IN` |
| `moduleRoutes.ts` | Dashboard tile id → page path |
| `moduleIcons.ts` | Dashboard tile id → icon name |
| `errorText.ts` | `serviceErrorText`: picks the right message for service pages |

---

## 11. Server map (`server/src/`)

- `index.ts`: reads env and starts `createApp()` on `env.PORT`.
- `app.ts`: sets up Helmet (security headers), CORS (only `CLIENT_URL`, cookies
  allowed), JSON body limit 1 MB, cookie parser, health check
  `GET /api/health` (no login), then mounts 8 routers under `/api/...`.
  Unknown path → 404 `{error:"Not found"}`. Bad JSON → 400. Other errors → 500.
- `config/env.ts`: reads `.env` with Zod. Empty text counts as "not set".
  Also accepts fallback model names `GEMINI_MODEL_FALLBACK` or `GEMINI_FALLBACK`.
- `lib/requireAuth.ts`: reads cookie `am_token`, checks JWT, puts `userId` in
  `res.locals`. Missing or bad token → 401 `{code:"NOT_LOGGED_IN"}`.
- `lib/jwt.ts`: cookie name `am_token`, login lasts 7 days, `httpOnly`,
  `sameSite: "lax"`, `secure` only in production.
- `lib/prisma.ts`: `getPrisma()` returns `null` when `DATABASE_URL` is missing or
  still the example value. Routes then return 503 `DB_NOT_CONFIGURED`.
- `lib/rateLimit.ts`: in-memory limiters. Reset when server restarts.
- `lib/gemini.ts`: Gemini calls, system prompt, model fallback (section 14).
- `lib/maps.ts`: Nominatim place search + Overpass nearby search (section 15).
- `lib/news.ts`: Gemini web search for news + response cleaning (section 16).
- `validation/auth.ts`: Zod rules for register, login and forgot password.

### Rate limits (in-memory)

| Where | Limit | Key |
|---|---|---|
| Login | 8 failures in 15 minutes | IP address |
| Forgot password | 6 failures in 15 minutes | IP address |
| Assistant chat | 25 questions in 10 minutes | User id |
| ASHA help requests | 10 requests in 1 hour | User id |

Change these numbers in the route files: `auth.ts` top, `assistant.ts` top
(`chatLimiter`), `asha.ts` top (`requestLimiter`).

---

## 12. API reference (21 endpoints)

All paths start with `/api`. "Auth" means a valid login cookie is required.
Errors always look like `{ "error": "text", "code": "CODE" }`. Validation errors
on auth forms also include `fields`.

| Method | Path | Auth | Body / Query | Success | Notes |
|---|---|---|---|---|---|
| GET | `/health` | No | - | `{status,service,time}` | Server check |
| POST | `/auth/register` | No | fullName, email, mobile, state, district, taluk, village, pincode, password, confirmPassword, latitude?, longitude? | 201 `{user}` + cookie | 409 `EMAIL_TAKEN`/`MOBILE_TAKEN` |
| POST | `/auth/login` | No | email, password | `{user}` + cookie | 401 `INVALID_CREDENTIALS`, 429 `TOO_MANY_ATTEMPTS` |
| POST | `/auth/logout` | No | - | 204, cookie cleared | |
| GET | `/auth/me` | Cookie | - | `{user}` | 401 `NOT_LOGGED_IN` |
| POST | `/auth/forgot-password` | No | email, mobile, password, confirmPassword | `{ok:true}` | 400 `DETAILS_MISMATCH`, 429 `TOO_MANY_ATTEMPTS` |
| POST | `/assistant/chat` | Yes | message, language, history? | `{answer, language, saved, createdAt}` | Saves Q&A in History |
| GET | `/hospitals/nearby` | Yes | `q`+`radius` OR `lat`+`lng`+`radius` | `{place, radiusKm, count, results}` | 30 results max |
| GET | `/reminders` | Yes | - | `{reminders}` | Active first, then by time |
| POST | `/reminders` | Yes | title, type, time, repeat, note? | 201 `{reminder}` | |
| PATCH | `/reminders/:id` | Yes | any field + `active?`, `markDone?` | `{reminder}` | `once` + done → paused |
| DELETE | `/reminders/:id` | Yes | - | `{ok:true}` | |
| GET | `/history` | Yes | - | `{items}` | Last 100, newest first |
| DELETE | `/history/:id` | Yes | - | `{ok:true}` | |
| DELETE | `/history` | Yes | - | `{deleted:n}` | Clears own history |
| GET | `/profile` | Yes | - | `{profile, user}` | `profile` can be `null` |
| PUT | `/profile` | Yes | any of 6 health fields | `{profile}` | Only sent fields change |
| GET | `/asha/workers` | Yes | `district?`, `taluk?`, `q?` | `{workers, total}` | Max 60 rows |
| GET | `/asha/requests` | Yes | - | `{requests}` | Own last 20 |
| POST | `/asha/requests` | Yes | workerId?, reason | 201 `{request}` | |
| GET | `/news` | Yes | `language=en\|kn` | `{items, cached, fetchedAt}` | Cached 6 hours |

### Router files (`server/src/routes/`)

- `auth.ts`: register, login, logout, me, forgot-password. bcrypt with 10 rounds.
  Password hash is never sent to the browser (`publicUserSelect`).
- `assistant.ts`: validates message (2–600 chars), language (`en`/`kn`), history
  (max 8 turns). Calls `askGemini`. Saves `HealthQuery` + `HealthResponse`.
  If saving fails, the answer is still returned with `saved:false`.
- `hospitals.ts`: checks coords or place name, radius clamp 1–30 km (default 8).
  In-memory cache 10 minutes per rounded place+radius.
- `reminders.ts`: options are `type`: medicine, checkup, vaccine, other;
  `repeat`: daily, weekly, monthly, once; `time` must be `HH:MM` (24-hour).
  Only the owner can change or delete a reminder.
- `history.ts`: reads and deletes only the logged-in user's own questions.
- `profile.ts`: `PUT` does upsert. Missing fields keep old values; empty strings
  become `null`. Emergency phone: 10 digits starting 6–9.
- `asha.ts`: worker search is case-insensitive `contains` on district/taluk and
  q (name, village, taluk). Request needs a reason of 3–300 chars. `total` is
  the full worker count in the table.
- `news.ts`: see section 16.

### Error codes the front end understands

| Code | HTTP | Meaning |
|---|---|---|
| `NOT_LOGGED_IN` | 401 | No valid cookie |
| `EMAIL_TAKEN`, `MOBILE_TAKEN` | 409 | Signup duplicate |
| `INVALID_CREDENTIALS` | 401 | Wrong email/password |
| `DETAILS_MISMATCH` | 400 | Reset: email and mobile do not match |
| `TOO_MANY_ATTEMPTS` | 429 | Login/reset blocked for 15 min |
| `DB_NOT_CONFIGURED` | 503 | No real `DATABASE_URL` |
| `AI_NOT_CONFIGURED` | 503 | No real Gemini key, or key/model rejected |
| `AI_BUSY` | 503 | Gemini 429/5xx or timeout |
| `AI_UNAVAILABLE` | 502 | Network or unreadable reply |
| `AI_BLOCKED` | 502 | Gemini safety block |
| `AI_EMPTY` | 502 | Gemini sent no text |
| `AI_RATE_LIMIT` | 429 | More than 25 questions in 10 min |
| `INVALID_MESSAGE` | 400 | Bad chat body |
| `LOCATION_REQUIRED` | 400 | No place and no coords |
| `PLACE_NOT_FOUND` | 404 | Nominatim found nothing |
| `MAPS_UNAVAILABLE` | 502 | OpenStreetMap failed |
| `INVALID_REMINDER`, `REMINDER_NOT_FOUND` | 400, 404 | Reminders |
| `HISTORY_NOT_FOUND` | 404 | History item missing |
| `INVALID_PROFILE` | 400 | Bad profile field (may include `field`) |
| `INVALID_REQUEST`, `WORKER_NOT_FOUND`, `ASHA_RATE_LIMIT` | 400, 404, 429 | ASHA |
| `REMINDERS_FAILED`, `HISTORY_FAILED`, `PROFILE_FAILED`, `ASHA_FAILED`, `NEWS_FAILED` | 500 | Database/other failure on that service |
| `NETWORK` | 0 | Only on the client: server not reachable |

---

## 13. Auth logic in one place

- Sign-up: server checks all fields with `server/src/validation/auth.ts`:
  - Full name: 2–80 letters and spaces (Kannada letters allowed).
  - Email: valid email, saved lowercase.
  - Mobile: 10 digits starting 6–9. `+91 98765 43210`, `91...`, `0...` are cleaned.
  - State/district/taluk/village: 2–80 letters, dots, spaces, `'` or `-`.
  - PIN: 6 digits, first digit not 0.
  - Password: 8–72 chars, one upper, one lower, one number, one special.
  - `latitude` and `longitude`: both or neither.
  - `password` must equal `confirmPassword`.
- Duplicate email or mobile → 409 with the field name. The database unique index
  is the final guard if two requests arrive together.
- Forgot password: finds account by email, checks `account.mobile === mobile`,
  then hashes and saves the new password.

---

## 14. Gemini and the AI safety rules (`server/src/lib/gemini.ts`)

- `isGeminiConfigured()`: true only when `GEMINI_API_KEY` is set and is not the
  example text (`your-...`).
- `geminiModels()`: `[GEMINI_MODEL, ...fallback list]`, duplicates removed.
- `buildSystemPrompt(language)`: the safety rules sent with every chat question.
  It says: general info only, no diagnosis, no medicine names or doses, emergency
  → call 112/108 and do not wait for AI, short spoken answer (2–5 sentences),
  reply only in Kannada script or simple English, health topics only, no private
  details, suggest doctor/nurse/ASHA when useful.
- `askGemini`: tries each model in order. Each model gets
  `GEMINI_TIMEOUT_SECONDS` seconds. First good answer wins.
  HTTP 429/5xx/timeout → `AI_BUSY`; 400/401/403/404 → `AI_NOT_CONFIGURED`;
  safety block → `AI_BLOCKED`; empty text → `AI_EMPTY`.
- Request settings: `temperature 0.4`, `maxOutputTokens 700`, and for 2.5
  models `thinkingConfig.thinkingBudget: 0` (faster voice replies).
- `gemini.ts` also exports `GeminiError` and the `ChatLanguage`/`ChatTurn` types.

**To change the AI behaviour**: edit `buildSystemPrompt` (words and rules) or the
settings inside `askModel`. You do not need to touch any page.

---

## 15. Nearby hospitals (`server/src/lib/maps.ts`)

- `geocodePlace(query)`: calls Nominatim (`nominatim.openstreetmap.org/search`)
  with `countrycodes=in`, limit 1. Long "village, taluk, district, Karnataka"
  queries are retried in shorter forms (drops middle parts, then village alone).
- `findNearbyHealthPlaces(place, radiusKm)`: Overpass query finds nodes/ways with
  `amenity` matching hospital, clinic, doctors, health_post, or `healthcare` matching
  hospital, clinic, doctor, centre, health_post inside the radius. Returns max 80 raw,
  server keeps up to 30 sorted by distance.
- `classify(tags)`: type is hospital, health_post or clinic. `government` is true
  when `operator:type=government` or the name/operator matches words like
  government, govt, primary health, PHC, CHC, UPHC, taluk/district/general
  hospital, maternity, public health (also ಸರ್ಕಾರಿ).
- `distanceKm`: haversine straight-line distance, rounded to 0.1 km.
- Duplicate names near the same point are removed. Unnamed places are skipped.
  Names with "veterinar" (animal hospitals) are skipped too.
- `directionsUrl`: OpenStreetMap directions link (car engine).
- Overpass is often busy (502/504). Order of tries in `fetchOverpass`:
  1. `OVERPASS_URL` (default overpass-api.de), 20 s timeout, two attempts 1 s apart.
  2. `https://maps.mail.ru/osm/tools/overpass/api/interpreter`, same rule.
  3. Fallback `findNearbyViaNominatim`: Nominatim box search (`bounded=1`, `viewbox`)
     for "hospital", then "clinic", then "health centre", 1.1 s apart. This is the
     same free service used for place search and is usually fast.
- Network timeouts: Nominatim 15 s per call.
- Failures (all three steps) → `MapsError` with code `MAPS_UNAVAILABLE` (route sends 502).

---

## 16. Health news (`server/src/lib/news.ts` + `routes/news.ts`)

- Gemini model is called with Google Search on: `tools: [{ google_search: {} }]`.
- `newsPrompt(language)` asks for up to 6 recent (last 30 days) health news
  items about Karnataka/India in simple English or Kannada, as a JSON array
  only: title, summary, sourceName, sourceUrl, publishedAt.
- `parseNewsItems(raw, chunks)`: removes code fences, reads the JSON array,
  checks title (4–160 chars) and summary (10–500), keeps only links starting
  `http://` or `https://` (max 600 chars), falls back to Gemini's search source
  links if needed, max 6 items. Bad dates become `null`.
- Route cache in `HealthNews` table: fresh for **6 hours** (`FRESH_MS`). Page
  opens re-use saved rows (newest 8). If Gemini is not set up and saved rows
  exist, the saved rows are shown. If Gemini fails, saved rows are shown when
  available.
- Retry cooldown: after a failed news fetch for a language, the route waits
  **10 minutes** (`RETRY_AFTER_MS`) before calling Gemini again.
- No key and no saved rows → 503 `AI_NOT_CONFIGURED`; page shows a clear note.

---

## 17. Database (PostgreSQL + Prisma)

Schema file: `server/prisma/schema.prisma`. Prisma client is generated into
`server/node_modules/@prisma/client` (`npx prisma generate`).

### Tables and relations

```
User (1) ---- (0..1) HealthProfile        cascade delete
User (1) ---- (*)    UserLocation         cascade delete   (not used by any page yet)
User (1) ---- (*)    HealthQuery (1) -- (0..1) HealthResponse   cascade delete
User (1) ---- (*)    HealthReminder       cascade delete
User (1) ---- (*)    AshaRequest          cascade delete
AshaWorker (1) -- (*) AshaRequest         worker delete -> workerId set null
HealthNews                                standalone cache
```

Prisma model names are camel case in code (`db.ashaWorker`, `db.healthReminder`).
Two tables have special SQL names: `AshaWorker` → table `"ASHAWorker"`,
`AshaRequest` → table `"ASHARequest"` (set with `@@map`).

### Models, field by field

**User** — account and login
`id` (cuid), `fullName`, `email` (unique), `mobile` (unique), `state`,
`district`, `taluk`, `village`, `pincode`, `passwordHash`, `latitude?`,
`longitude?`, `createdAt`, `updatedAt`.
Used by: signup, login, me, profile header, ASHA defaults, hospital first search.

**HealthProfile** — extra health details (one row per user)
`id`, `userId` (unique, → User), `bloodGroup?`, `allergies?`, `conditions?`,
`medications?`, `emergencyContactName?`, `emergencyContactPhone?`, `createdAt`,
`updatedAt`.
Used by: `/profile` page and `routes/profile.ts`.

**UserLocation** — saved places for nearby search
`id`, `userId` (→ User), `label`, `latitude`, `longitude`, `isPrimary`
(default false), `createdAt`. Index on `userId`.
Status: **table exists, no page or route uses it yet.** Safe to ignore or extend.

**HealthQuery** — one assistant question
`id`, `userId` (→ User), `question`, `language`, `createdAt`.
Index: `[userId, createdAt]`. Written by `routes/assistant.ts`.

**HealthResponse** — the answer for a question
`id`, `queryId` (unique, → HealthQuery), `answer`, `language`, `source`
(default `"gemini"`), `createdAt`. Written together with HealthQuery.

**HealthReminder** — medicine or check-up reminder
`id`, `userId` (→ User), `title`, `type` (default medicine), `note?`, `time`
(text `HH:MM`), `repeat` (default daily), `active` (default true),
`lastDoneAt?`, `createdAt`, `updatedAt`. Index on `userId`.
Used by `/reminders`.

**AshaWorker** — ASHA worker directory (sample data)
`id`, `name`, `phone?`, `role` (default `"ASHA"`), `village`, `taluk`,
`district`, `pincode?`, `createdAt`. Index `[district, taluk]`.
Filled by `server/prisma/seed.ts`: 14 sample rows in Mysuru, Mandya, Belagavi,
Kalaburagi, Shivamogga, Tumakuru and Dharwad (one is ANM). Phones are examples
(`9000000001` ... `9000000014`).

**AshaRequest** — user's help request
`id`, `userId` (→ User), `workerId?` (→ AshaWorker), `reason`, `status`
(default `"pending"`), `createdAt`. Index on `userId`.
Status is not changed by any page yet; it is shown as a label.

**HealthNews** — cached news items
`id`, `title`, `summary`, `sourceName?`, `sourceUrl`, `language` (default `en`),
`publishedAt?`, `createdAt`. Index `[language, createdAt]`.

### Database commands (run inside `server/`)

| Task | Command |
|---|---|
| Create/update tables in dev | `npx prisma migrate dev --name change_name` |
| Apply existing migrations | `npx prisma migrate deploy` |
| Regenerate client after schema edit | `npx prisma generate` |
| Add sample ASHA workers | `npm run db:seed` (skips if table has rows) |
| Browse and edit data | `npx prisma studio` |
| Check server types | `npm run typecheck` (in `server/`) |

Existing migrations: `20261224052321_add_user` and
`20261224060407_add_health_models`.

### Changing the database safely

1. Edit `server/prisma/schema.prisma`.
2. Run `npx prisma migrate dev --name what_changed` in `server/`.
3. Run `npx prisma generate`.
4. Update the route(s) that read/write the field, then the page that shows it.
5. For a new field on a page: update the API reply, the page type, and the form.

---

## 18. Demo cheat sheet — "If they ask to change X, edit Y"

Most demo changes are in one or two files. After an edit the page reloads by
itself (Vite). After a server edit, wait a second for `tsx watch` to restart.

| They ask to change... | Edit this |
|---|---|
| App name "Arogya Mitra" | `client/src/i18n/welcomeCopy.ts` (`brand` in `en` and `kn`), `client/index.html` (`<title>`), `README.md` |
| Logo or favicon | Replace `client/src/assets/logo.png` / `client/public/favicon.png`. Source: `client/src/assets/logo.svg` |
| Main colours (blue theme) | `client/src/index.css` `@theme` block: `--color-brand`, `--color-brand-deep`, `--color-night`, `--color-mist`, `--color-line`; background in `.page-bg` |
| Font | `client/src/index.css` `--font-sans` + Google Fonts link in `client/index.html` |
| Welcome headline or subtext | `client/src/i18n/welcomeCopy.ts` → `en.hero`, `kn.hero` |
| Welcome feature cards (title, text, icon, order) | `welcomeCopy.ts` → `features`; side split in `WelcomePage.tsx` `LEFT_FEATURES`/`RIGHT_FEATURES`; highlight speed `CYCLE_MS` |
| Welcome sections order or hiding a section | `client/src/pages/WelcomePage.tsx` (sections marked with comments, lines ~177-431) |
| Robot look, face, wave, float | `client/src/components/Robot.tsx` and `.robot*` styles in `client/src/index.css` |
| Orb look or glow speed | `.orb*` styles in `client/src/index.css` |
| Dashboard greeting, subtitle, tile titles | `client/src/i18n/appCopy.ts` → `dashboard`, `modules` |
| Dashboard tile order | `MODULE_ORDER` in `client/src/i18n/appCopy.ts` |
| Tile links | `client/src/lib/moduleRoutes.ts` |
| Tile icons | `client/src/lib/moduleIcons.ts` + `client/src/components/icons.tsx` |
| Add a new dashboard tile | 1) new id in `FeatureModuleId`/`MODULE_ORDER` in `appCopy.ts` + text in `modules` (en+kn); 2) add icon in `moduleIcons.ts`; 3) add path in `moduleRoutes.ts`; 4) create page in `client/src/pages/` and route in `App.tsx`; 5) text in `moduleCopy.ts` or `healthContent.ts` |
| Emergency numbers (112/108) | `DashboardPage.tsx` `EMERGENCY_NUMBERS`, `EmergencyPage.tsx` `NUMBERS`; AI rule 3 in `server/src/lib/gemini.ts` |
| Signup fields or rules | `client/src/pages/SignupPage.tsx`, `client/src/lib/authClient.ts`, `server/src/validation/auth.ts`, labels in `client/src/i18n/authCopy.ts` |
| Password rules | `server/src/validation/auth.ts` (`passwordField`), `client/src/lib/authClient.ts` (`checkPassword`), `authCopy.ts` (`passwordRules`) |
| Mobile / PIN format | `MOBILE_REGEX` and `PIN_REGEX` in `server/src/validation/auth.ts`; phone check in `routes/profile.ts` and `authClient.ts` |
| Forgot-password method | `server/src/routes/auth.ts` (no OTP: email + mobile match) |
| AI rules, tone, answer length | `buildSystemPrompt` in `server/src/lib/gemini.ts` |
| AI model or timeout | `server/.env`: `GEMINI_MODEL`, `GEMINI_FALLBACK_MODEL`, `GEMINI_TIMEOUT_SECONDS`; defaults in `server/src/config/env.ts` |
| Number of past turns sent to AI | `historyRef.current.slice(-6)` in `AssistantPage.tsx` (server allows max 8) |
| Voice speed or speech languages | `client/src/lib/speech.ts` (`utterance.rate`, `SPEECH_LANG`, `SYNTH_LANG`) |
| Mic button / orb behaviour | `AssistantPage.tsx`: `startListening`, `toggleMic`, `sendMessage`; `Orb.tsx` |
| Hospital radius choices / default | `HospitalsPage.tsx` `RADIUS_OPTIONS`, `useState(8)`; server clamp in `server/src/routes/hospitals.ts` |
| Hospital result limit or cache time | `server/src/lib/maps.ts` (`slice(0, 30)`) and `server/src/routes/hospitals.ts` (`CACHE_TTL_MS`) |
| "Government hospital" detection | `GOVERNMENT_PATTERN` and `classify` in `server/src/lib/maps.ts` |
| Overpass server | `OVERPASS_URL` in `server/.env`; second server list in `OVERPASS_ENDPOINTS` in `server/src/lib/maps.ts` |
| Reminder types, repeats or time rules | `server/src/routes/reminders.ts` (enums and schemas), `RemindersPage.tsx` (`TYPES`, `REPEATS`), `moduleCopy.ts` labels |
| Reminder done / pause behaviour | `PATCH` handler in `server/src/routes/reminders.ts` |
| History list size | `take: 100` in `server/src/routes/history.ts` |
| ASHA worker data | `server/prisma/seed.ts`, then `npm run db:seed` (delete old rows first if needed) |
| ASHA search logic | `GET /workers` in `server/src/routes/asha.ts` |
| ASHA request limits | `requestLimiter` in `server/src/routes/asha.ts` |
| Profile fields | `HealthProfile` in `server/prisma/schema.prisma`, `profileSchema` in `server/src/routes/profile.ts`, form in `ProfilePage.tsx` |
| Info page content (mother, nutrition, schemes, awareness) | `client/src/i18n/healthContent.ts` (`en` and `kn`) |
| News prompt, number of items, cache time | `newsPrompt` in `server/src/lib/news.ts`; `FRESH_MS` (6 h), `RETRY_AFTER_MS` (10 min), `take: 8` in `server/src/routes/news.ts` |
| Footer disclaimer or tagline | `welcomeCopy.ts` → `footer` |
| Any error message text | `client/src/i18n/authCopy.ts` (`errors`), `appCopy.ts` (`errors`, `hospitals.errors`), `moduleCopy.ts` (`common`, per-page errors) |
| Language switch behaviour | `client/src/i18n/LanguageContext.tsx` (localStorage key, `<html lang>`) |
| Ports or API proxy | `client/vite.config.ts` (5173 and proxy to 5000), `server/.env` `PORT`, `CLIENT_URL` |
| Rate limits | `server/src/routes/auth.ts` (top), `assistant.ts` (`chatLimiter`), `asha.ts` (`requestLimiter`) |
| Login length or cookie name | `server/src/lib/jwt.ts` (`TOKEN_TTL_SECONDS`, `AUTH_COOKIE`) |
| Page heading style / shared card style | `client/src/components/PageShell.tsx` (`PANEL`, `ALERT`, `NOTE`, etc.), `AuthLayout.tsx` |
| Add an icon | `client/src/components/icons.tsx`: add a name + SVG path, then use `name="..."` |

### Rules to remember while editing

- Change text in **both** `en` and `kn` so the language switch never breaks.
- After a database field change, update: schema → migration → route → page type.
- After adding a new error code on the server, add the text mapping in the page.
- After editing `.env`, restart the server (Ctrl+C, then `npm run dev` again).
- Run checks: `npm --prefix server run typecheck` and
  `npm --prefix client run build`.
- Env values belong in `server/.env` only. Never put a key in a page or in chat.

---

## 19. Common problems and quick fixes

| Problem on screen | Likely cause | Fix |
|---|---|---|
| "The database is not set up yet" | `DATABASE_URL` missing/example, or server not restarted | Put real Neon URL in `server/.env`, restart server, run `npx prisma migrate deploy` |
| "The AI is not set up yet" | `GEMINI_API_KEY` missing/example | Add real key, restart server |
| "The AI is busy" | Gemini 429 / slow / down | Wait a minute; check `GEMINI_FALLBACK_MODEL`; lower timeout if needed |
| News says key needed but chat works | Old server process or key rejected for search tool | Restart server; check server log lines starting with `Gemini news model` |
| Login says "Too many attempts" | 8 failed logins in 15 min from same IP | Wait 15 min or restart server (limits are in memory) |
| Mic button does not listen | Browser has no Web Speech (Firefox often), or page is not secure | Use Chrome/Edge on `http://localhost:5173`; allow mic permission |
| No Kannada voice read-aloud | Device has no Kannada TTS voice | Answer stays on screen with a note; install a Kannada voice in OS or use English |
| "The map service is not answering right now" | All map servers busy or no internet | Click Try again; wait; or set `OVERPASS_URL` to another Overpass server. The server already tries a second Overpass server and then Nominatim before this message |
| Signup says email/mobile already exists | Unique account | Log in or reset password with saved email + mobile |
| Hospital list empty | Sparse OpenStreetMap data around the village | Increase radius; search a bigger town |
| Page shows "Cannot reach the server" | API not running on port 5000 | Start both with `npm run dev` from root; check `CLIENT_URL` matches 5173 |
| CORS error in console | `CLIENT_URL` does not match the browser address | Set `CLIENT_URL=http://localhost:5173` and restart server |

---

## 20. What is NOT built (say this honestly in a viva)

- No real SMS or email. Password reset checks saved email + mobile only.
- No doctor chat or appointment booking. ASHA requests are saved in the database;
  no real message is delivered to the worker.
- Reminders do not send push notifications. The user sees them on the page.
- ASHA workers, names and phone numbers are sample data from `seed.ts`.
- `UserLocation` model exists but no page uses it yet.
- Rate limits and the hospital cache live in server memory and reset on restart.
- Settings such as timezone are not handled; reminder times are plain `HH:MM`.
- Health news quality depends on Gemini web search; always shows source links.
- No dark mode, no extra languages beyond English and Kannada.
- A large amount of OpenStreetMap data may be incomplete for small villages.

---

## 21. Short demo script (2-3 minutes)

1. Open `/` — "This is Arogya Mitra. Hover the robot to see the 6 features."
   Mention: "General health information only, never a diagnosis. Emergency 112/108."
2. Switch to ಕನ್ನಡ — "Every page works in English and Kannada."
3. Sign up with a new account or log in — show the dashboard tiles.
4. Open Voice Assistant — ask "What should I do for fever?" Show answer and
   read-aloud. Ask in Kannada.
5. Open Nearby Hospitals — it uses the village from sign-up; show GPS, radius,
   call and directions.
6. Open Reminders — add one, mark it done. Open History — show the saved answer.
7. Open ASHA — search and send a sample help request. Open Profile — save blood
   group. Open News — show cached news cards. Open Emergency — show 112/108.
8. Talk about safety: system prompt rules, no diagnosis or dose, no keys in the
   browser, password hashed with bcrypt, login cookie is httpOnly.

### Likely viva questions

- **Does it give medicine names?** No. The system prompt forbids diagnosis,
  medicine names and doses.
- **Where is the data stored?** Neon PostgreSQL through Prisma. Tables listed in
  section 17.
- **How is the user kept logged in?** A signed JWT in an httpOnly cookie
  `am_token`, valid 7 days.
- **What if Gemini is down?** The server tries the fallback model. If all fail,
  the user gets a clear "AI is busy" message and the rest of the app still works.
- **How do you know the hospital is a government hospital?** It checks the
  OpenStreetMap name/operator tags against government keywords (section 15).
- **Is the voice data stored?** No audio is stored. Only the typed/spoken
  question text and the AI answer are saved in `HealthQuery`/`HealthResponse`.
- **Can one user see another user's data?** No. Every query filters by the
  logged-in `userId` from the cookie.
- **What is the role of Node and React here?** React draws the pages in the
  browser. Node/Express is our API; it keeps keys secret and talks to Gemini,
  OpenStreetMap and the database.

---

*Tip: keep this file and `README.md` open during the demo. Every change you are
likely to be asked for is in section 18.*
