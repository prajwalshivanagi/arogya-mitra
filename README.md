# Arogya Mitra

> For a complete map of every file, page, API and database table, read [PROJECT_GUIDE.md](PROJECT_GUIDE.md).

AI-powered voice-based health information and wellness assistant for rural communities.
Supports Kannada (`kn-IN`) and English (`en-IN`).

This project is built block by block. **Blocks 1–8 are done: setup, welcome page, accounts,
dashboard (block 4), voice assistant page (block 5), Gemini backend (block 6), database models
(block 7) and nearby hospitals (block 8).**

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React + TypeScript + Tailwind CSS (Vite) |
| Backend | Node.js + Express + TypeScript |
| Database | Neon PostgreSQL + Prisma |
| AI | Google Gemini API |
| Voice | Web Speech API + SpeechSynthesis API |
| Nearby hospitals | OpenStreetMap (Overpass API + Nominatim) |

## Folder structure

```
arogya-mitra/
├─ client/                 # React frontend (port 5173)
│  ├─ src/
│  │  ├─ pages/
│  │  │  ├─ WelcomePage.tsx        # main page (hero, robot, about, benefits, FAQ, privacy)
│  │  │  ├─ SignupPage.tsx         # registration form + optional GPS
│  │  │  ├─ LoginPage.tsx          # login form
│  │  │  ├─ ForgotPasswordPage.tsx # reset password (email + mobile check, no OTP)
│  │  │  ├─ DashboardPage.tsx      # dashboard: voice tile + 11 health tiles + emergency strip
│  │  │  ├─ AssistantPage.tsx      # voice assistant: glowing orb, mic, chat, read aloud
│  │  │  ├─ HospitalsPage.tsx      # nearby hospitals and clinics
│  │  │  ├─ RemindersPage.tsx      # block 9: health reminders (add, edit, pause, done, delete)
│  │  │  ├─ HistoryPage.tsx        # block 9: health history (list, delete one, clear all)
│  │  │  ├─ AshaPage.tsx           # block 10: find ASHA workers, send a help request
│  │  │  ├─ ProfilePage.tsx        # block 10: my health profile
│  │  │  ├─ EmergencyPage.tsx      # block 10: emergency help (112, 108)
│  │  │  ├─ NewsPage.tsx           # block 11: health news
│  │  │  └─ ModuleSoonPage.tsx     # block 10: content pages (mother, nutrition, schemes, awareness)
│  │  ├─ i18n/
│  │  │  ├─ moduleCopy.ts          # English + Kannada text for the block 9-11 pages
│  │  │  └─ healthContent.ts       # health information for the block 10 content pages
│  │  ├─ components/
│  │  │  ├─ AppHeader.tsx          # top bar for logged-in pages (nav, language, logout)
│  │  │  ├─ Orb.tsx                # glowing voice orb (pure CSS, no images)
│  │  │  ├─ Robot.tsx              # 3D CSS robot on the welcome page
│  │  │  ├─ FeatureCard.tsx        # feature cards around the robot
│  │  │  ├─ AuthLayout.tsx         # header + card layout for auth pages
│  │  │  ├─ TextField.tsx / PasswordField.tsx / PasswordRules.tsx
│  │  │  ├─ RequireAuth.tsx        # sends guests to /login
│  │  │  ├─ LanguageToggle.tsx     # English / ಕನ್ನಡ switch
│  │  │  ├─ Logo.tsx
│  │  │  ├─ icons.tsx              # small inline SVG icons
│  │  │  └─ ...
│  │  ├─ context/AuthContext.tsx   # logged-in user, register, login, logout
│  │  ├─ lib/api.ts                # fetch helper (sends the login cookie)
│  │  ├─ lib/authClient.ts         # form validation + error messages
│  │  ├─ lib/speech.ts             # Web Speech API + text-to-speech helpers
│  │  ├─ lib/moduleIcons.ts        # icon for each dashboard tile
│  │  ├─ i18n/
│  │  │  ├─ LanguageContext.tsx    # language state, saved in localStorage
│  │  │  ├─ welcomeCopy.ts         # welcome page text (English + Kannada)
│  │  │  ├─ authCopy.ts            # signup, login, forgot password text
│  │  │  └─ appCopy.ts             # dashboard, assistant, hospitals, module text
│  │  ├─ App.tsx                   # routes: /, /signup, /login, /forgot-password, /dashboard,
│  │  │                            # /assistant, /hospitals, /module/:moduleId
│  │  ├─ main.tsx
│  │  └─ index.css                 # theme colours, page background, robot + orb styles
│  ├─ index.html
│  └─ vite.config.ts       # /api proxy to the backend
├─ server/                 # Express backend (port 5000)
│  ├─ prisma/
│  │  ├─ schema.prisma     # 9 models: User, HealthProfile, UserLocation, HealthQuery,
│  │  │                    # HealthResponse, HealthReminder, AshaWorker, AshaRequest, HealthNews
│  │  └─ migrations/       # SQL migration files for the database
│  ├─ src/
│  │  ├─ app.ts            # express app, middleware, routes
│  │  ├─ index.ts          # server start
│  │  ├─ config/env.ts     # env validation (Zod)
│  │  ├─ routes/auth.ts    # /api/auth/* endpoints
│  │  ├─ routes/assistant.ts # /api/assistant/chat (Gemini)
│  │  ├─ routes/hospitals.ts # /api/hospitals/nearby (OpenStreetMap)
│  │  ├─ lib/prisma.ts     # database client
│  │  ├─ lib/jwt.ts        # login token in an HttpOnly cookie
│  │  ├─ lib/requireAuth.ts # checks the cookie on protected routes
│  │  ├─ lib/rateLimit.ts  # block repeated failed logins and limit AI calls
│  │  ├─ lib/gemini.ts     # Gemini REST call + health-safety system prompt
│  │  ├─ lib/maps.ts       # Nominatim place search + Overpass hospital search
│  │  └─ validation/auth.ts # Zod rules for the auth forms
│  ├─ .env.example
│  └─ tsconfig.json
├─ package.json            # root scripts (run both apps)
└─ README.md
```

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- A Neon PostgreSQL database
- A Google Gemini API key (from https://aistudio.google.com/apikey)
- Internet (for Gemini and OpenStreetMap)

## 1. Install

From the project root:

```bash
npm run install:all
```

This installs the root tools, the server and the client.

## 2. Set the backend `.env`

Open `server/.env` and replace the placeholders:

```
PORT=5000
CLIENT_URL=http://localhost:5173
JWT_SECRET=<long random text, at least 32 characters>
DATABASE_URL=<your Neon PostgreSQL connection string>
GEMINI_API_KEY=<your Gemini API key>
```

Optional lines (defaults are fine):

```
GEMINI_MODEL=gemini-2.5-flash
GEMINI_FALLBACK_MODEL=gemini-2.5-flash-lite
GEMINI_TIMEOUT_SECONDS=20
OVERPASS_URL=https://overpass-api.de/api/interpreter
```

- `GEMINI_FALLBACK_MODEL`: the server uses this model when the main model is busy, slow or
  fails. You can also give a comma-separated list, for example
  `gemini-2.5-flash-lite,gemini-2.0-flash`. The names `GEMINI_MODEL_FALLBACK` and
  `GEMINI_FALLBACK` also work.
- `GEMINI_TIMEOUT_SECONDS`: how long the server waits for one model (5 to 120, default 20).
  After that time it tries the next model.

Notes:

- In Neon, use the **direct** connection string (not pooled) for Prisma migrations.
- Keep the `?sslmode=require` part in the URL.
- Never commit `.env`. It is in `.gitignore`.

## 3. Create the database tables

Blocks 3 and 7 add the tables. Run this once now, and again after any schema change:

```bash
npm --prefix server run prisma:deploy
npm --prefix server run prisma:generate
```

`prisma:deploy` applies the SQL files in `server/prisma/migrations/` to your Neon database.
It creates two migrations: `add_user` and `add_health_models`. No prompts and no data loss.
If you already ran `prisma:deploy` in block 3, run it again to add the new tables.

Blocks 9–11 use the same tables (no new migration). Block 10 needs sample ASHA workers.
Add them once with:

```bash
npm --prefix server run db:seed
```

The seed adds 14 sample ASHA workers and skips itself when the table already has rows.

If the server shows `DB_NOT_CONFIGURED`, the `DATABASE_URL` in `server/.env` is still a
placeholder or missing.

## 4. Run

From the project root:

```bash
npm run dev
```

This starts both apps:

| App | URL |
| --- | --- |
| Client | http://localhost:5173 |
| API health check | http://localhost:5000/api/health |

Or start them separately:

```bash
npm run dev:server
npm run dev:client
```

## What you should see (blocks 4–11)

Log in first. Every page below needs a login and works in English and Kannada.

### Welcome page (`/`)

- The robot shows a friendly face (brows, eyes, cheeks, smile). No icons or symbols are shown on
  its screen.
- The six feature cards are hidden at first. Hover the pointer on the robot (or tap / focus it)
  to show them. They hide again when the pointer leaves the robot and card area.
- **Ask by voice** opens the voice assistant page.

### Block 4: Dashboard (`/dashboard`)

- Greeting with your first name and your village, taluk and district.
- A big **Talk to Arogya Mitra** tile with the glowing orb and a **Start talking** button.
- **11 health tiles** with large icons and short text: Nearby Hospitals, Mother and Child Care,
  ASHA Karyakarte, Food and Nutrition, Government Schemes, Health Awareness, Health Reminders,
  Health News, Emergency Help, My Health Profile, Health History.
- **Nearby Hospitals** opens its real page. The other 9 modules open a small "coming soon" page
  until their block is built (block 9 for reminders and history, block 10 for the information
  pages, block 11 for health news).
- The red **Emergency Help** tile also opens a page with **Call 112** and **Call 108** buttons.
- The blue emergency strip at the bottom has working **112** and **108** call links.
- Top bar on all logged-in pages: Dashboard, Voice assistant, Nearby hospitals, language switch
  and **Log out**.

### Block 5: Voice assistant page (`/assistant`)

- Light blue panel with a glowing blue orb (pure CSS, no image files). The orb changes with the
  state: idle, listening (pulses), thinking (rings spin faster), speaking (pulses fast).
- **Speak with Arogya Mitra** button, or the orb itself: starts the microphone (Web Speech API).
  The browser asks for microphone permission the first time. Tap again to stop.
- The voice input language follows the page language: English → `en-IN`, Kannada → `kn-IN`.
  Switch the language at the top right to speak in the other language. If the browser cannot
  listen in Kannada on that device, the page retries once in English (India) and shows a note.
- Voice input needs Google Chrome or Microsoft Edge, a secure page (`http://localhost:5173` or
  https), microphone permission and the internet. If a problem stops the microphone, a short
  message appears under the voice button (permission blocked, no microphone, no internet,
  nothing heard). Typing always works.
- While listening, the spoken words appear under the button.
- The question is sent to the server when you stop speaking. You can also type in the box and
  press **Send**, or tap one of the example questions.
- The answer appears in the chat. **Read answers aloud** (tick box) reads it with the browser
  voice (SpeechSynthesis). Each answer has a small speaker button to read it again, and
  **Stop voice** stops the reading. **New chat** clears the conversation.
- If the browser has no voice input (for example Firefox), the page says so and you can still
  type. If the device has no Kannada voice, the page says the answer is shown on screen.
- The safety note is always shown: general information only, no diagnosis, no medicine doses,
  call 112 or 108 in an emergency.

### Block 6: Gemini backend (`POST /api/assistant/chat`)

- The browser never sees the Gemini key. The server calls Gemini with the key from `server/.env`.
- The server adds a **health-safety system prompt** to every call:
  - general health information only, no diagnosis;
  - no medicine names and no doses;
  - for emergency signs, tell the person to call 112 or 108 at once and not wait for the AI;
  - short answers (2–5 sentences or 4 bullets) that are easy to speak aloud;
  - reply only in the selected language (English or Kannada);
  - for non-health questions, say politely that it only helps with health and care.
- Each question and answer is saved to `HealthQuery` and `HealthResponse` for the Health History
  page (block 9). If saving fails, the answer still comes back.
- One user can send 25 questions in 10 minutes.
- **Model fallback:** the server asks `GEMINI_MODEL` first. If that model is busy (429 or 5xx),
  takes longer than `GEMINI_TIMEOUT_SECONDS`, or returns an error, the server tries
  `GEMINI_FALLBACK_MODEL` (or each model in the comma-separated list) and uses the first
  answer it gets. The server log shows which model failed and which fallback it tried. The
  reply shows only the final answer; the key and model names never go to the browser.
- If `GEMINI_API_KEY` is missing or still a placeholder, the page shows:
  "The AI is not set up yet. Add GEMINI_API_KEY in server/.env and restart the server."

### Block 7: Database models

`server/prisma/schema.prisma` now has 9 models. Blocks 9–11 will use the rest.

| Model (table) | What it stores |
| --- | --- |
| `User` | Account details from sign-up (block 3) |
| `HealthProfile` | Blood group, allergies, conditions, medicines, emergency contact |
| `UserLocation` | Saved places for nearby searches (GPS point + label) |
| `HealthQuery` | One question asked to the assistant (user, text, language, time) |
| `HealthResponse` | The answer for a question (text, language, source) |
| `HealthReminder` | Medicine or check-up reminder (title, type, time, repeat, active) |
| `AshaWorker` (table `ASHAWorker`) | ASHA worker directory: name, phone, role, village, taluk, district, PIN |
| `AshaRequest` (table `ASHARequest`) | A user's request to contact an ASHA worker (reason, status) |
| `HealthNews` | Health news items (title, summary, source name, link, language, date) |

### Block 8: Nearby hospitals (`/hospitals`)

- When the page opens, it searches around **your village** from your account (village, taluk,
  district). Change the text to any village, town or PIN code and press **Search**.
- **Use my location** asks the browser for GPS and searches around that point.
- **Distance** list: 5, 8, 10, 15, 20 or 30 km. Changing it searches again.
- Filter buttons: All, Hospitals, Clinics, Health centres, Government.
- Each card shows: name, type, Government or Private, distance in km, address, phone (if known),
  opening hours (if known), and buttons for **Directions** (OpenStreetMap), **Map** and **Call**
  (`tel:` link, only when a phone number is known).
- Results come from OpenStreetMap (Nominatim for the place, Overpass for the health centres).
  No map API key is needed.
- The free Overpass servers are busy sometimes. If the main server is busy or slow, the
  server tries it twice, then a second public Overpass server, then Nominatim map search in
  the same area. Only if all three fail, the page shows "The map service is not answering
  right now. Please try again in a minute."
- OpenStreetMap is not complete. Some clinics have no phone number or timings, and some places
  are missing. The page tells the user to call before going.
- "Government" is a best guess from the name and operator (for example PHC, CHC, Government
  Hospital, Taluk Hospital). Check before you go.

### Block 9: Health Reminders (`/reminders`)

- Add a reminder: title, type (medicine, check-up, vaccine, other), time, repeat (every day,
  every week, every month, only once) and an optional note.
- Each reminder has buttons: **Mark as done**, **Pause/On**, **Edit** and **Delete**.
- A one-time reminder stops (pauses) after it is marked as done.
- The page keeps your list in the database. It does not send phone notifications or alarm
  sounds. The page says this in a note.

### Block 9: Health History (`/history`)

- Lists every question you asked the voice assistant, newest first, with its answer and time.
- **Delete** removes one item. **Clear all history** asks first, then removes all items.
- A question that was asked while the AI was down has no answer; the page says so.
- The assistant saves the question and answer in `HealthQuery` and `HealthResponse` (block 6).

### Block 10: Content pages (`/module/mother`, `/module/nutrition`, `/module/schemes`, `/module/awareness`)

- Four health information pages with short points in English and Kannada:
  Mother and Child Care, Food and Nutrition, Government Schemes, Health Awareness.
- General information only. Each page ends with a note to ask a doctor, nurse or ASHA worker.
- Text is in `client/src/i18n/healthContent.ts`.

### Block 10: ASHA Karyakarte (`/asha`)

- The page opens with your district and taluk from your account and searches the worker list.
- Change the district or taluk and press **Search**.
- Each worker card shows name, role, village, taluk, district and **Call** (`tel:` link).
- **Ask for help** opens a small form. The request is saved in `AshaRequest` with status
  `pending`. A user can send up to 10 requests in an hour.
- **My requests** lists your own requests below the worker list.
- The worker list is sample data from `npm run db:seed` (names, phone numbers and 14 workers
  across Mysuru, Mandya, Belagavi, Kalaburagi, Shivamogga, Tumakuru and Dharwad). Replace it
  with real data from your block or PHC before a real demo.

### Block 10: My Health Profile (`/profile`)

- Shows your account details (name, email, mobile, place) and a form for blood group, allergies,
  long-term conditions, current medicines and an emergency contact.
- **Save profile** stores it in `HealthProfile` (one row per user). Empty fields are saved as
  blank. The emergency mobile number must be 10 digits and start with 6, 7, 8 or 9.
- The profile is not sent to Gemini and is not shared with anyone.

### Block 10: Emergency Help (`/emergency`)

- Big **Call 112** and **Call 108** buttons (`tel:` links).
- Lists when to call at once, what to do while you wait, and what not to do.
- This page has no AI call. It works even when Gemini is down.

### Block 11: Health News (`/news`)

- The server asks Gemini (with Google Search on) for up to 6 recent health news items for
  Karnataka and India, in English or Kannada.
- Items are saved in the `HealthNews` table and reused for 6 hours, so the page does not call
  Gemini on every open. **Refresh** asks again after a 10 minute wait.
- Each card shows the headline, a short summary, the source name, the date and a
  **Read full story** link. Only `http` and `https` links are kept.
- If Gemini fails, the last saved items are shown. If there are none and the key is missing, the
  page shows a clear note that health news needs `GEMINI_API_KEY`. The fallback model and
  `GEMINI_TIMEOUT_SECONDS` work for news too.
- News comes from the web. The page says to check the source. It is not medical advice.

## API summary

### Auth (block 3)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create account, set login cookie |
| POST | `/api/auth/login` | Log in with email + password |
| POST | `/api/auth/logout` | Clear the login cookie |
| GET | `/api/auth/me` | Get the logged-in user |
| POST | `/api/auth/forgot-password` | Set a new password after email + mobile check |

### Voice assistant (block 6)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/assistant/chat` | Ask Gemini a health question and save it |

Request body: `{ "message": "What should I do for fever?", "language": "en", "history": [...] }`
(`language` is `en` or `kn`; `history` is optional, up to 8 earlier turns).
Reply: `{ "answer": "...", "language": "en", "saved": true, "createdAt": "..." }`.

### Nearby hospitals (block 8)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/hospitals/nearby?q=Kalale&radius=8` | Search around a place name or PIN |
| GET | `/api/hospitals/nearby?lat=12.07&lng=76.66&radius=8` | Search around GPS coordinates |

`radius` is in km (1–30, default 8). Reply: `{ place, radiusKm, count, results: [...] }`.

### Reminders (block 9)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/reminders` | List your reminders (active first, then by time) |
| POST | `/api/reminders` | Add a reminder `{ title, type, time, repeat, note? }` |
| PATCH | `/api/reminders/:id` | Edit fields, `{ active }` to pause/on, `{ markDone: true }` |
| DELETE | `/api/reminders/:id` | Delete one reminder |

`time` is `HH:MM` (24 hour). `type`: `medicine`, `checkup`, `vaccine`, `other`. `repeat`: `daily`,
`weekly`, `monthly`, `once`. Codes: `INVALID_REMINDER`, `REMINDER_NOT_FOUND`, `REMINDERS_FAILED`.

### Health history (block 9)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/history` | List your questions with answers (up to 100, newest first) |
| DELETE | `/api/history/:id` | Delete one question and its answer |
| DELETE | `/api/history` | Clear all your history |

Codes: `HISTORY_NOT_FOUND`, `HISTORY_FAILED`. Every route only touches rows of the logged-in user.

### Health profile (block 10)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/profile` | Your profile and account details |
| PUT | `/api/profile` | Save profile fields (only the fields you send are changed) |

Codes: `INVALID_PROFILE` (with `field: "emergencyContactPhone"` for a bad number), `PROFILE_FAILED`.

### ASHA workers (block 10)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/asha/workers?district=Mysuru&taluk=Nanjangud` | Search ASHA workers (also `q` for name or village) |
| POST | `/api/asha/requests` | Send a help request `{ workerId?, reason }` |
| GET | `/api/asha/requests` | Your own requests (newest first, up to 20) |

Codes: `INVALID_REQUEST`, `WORKER_NOT_FOUND`, `ASHA_RATE_LIMIT`, `ASHA_FAILED`.

### Health news (block 11)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/news?language=en` | Health news from Gemini web search (cached 6 hours) |

Reply: `{ items: [{ id, title, summary, sourceName, sourceUrl, publishedAt, fetchedAt }], cached, fetchedAt }`.
`language` is `en` or `kn`. Codes: `AI_NOT_CONFIGURED`, `AI_BUSY`, `AI_UNAVAILABLE`, `AI_EMPTY`,
`NEWS_FAILED`.

### Error codes the pages understand

`NOT_LOGGED_IN`, `DB_NOT_CONFIGURED`, `AI_NOT_CONFIGURED`, `AI_BUSY`, `AI_UNAVAILABLE`,
`AI_BLOCKED`, `AI_EMPTY`, `AI_RATE_LIMIT`, `INVALID_MESSAGE`, `LOCATION_REQUIRED`,
`PLACE_NOT_FOUND`, `MAPS_UNAVAILABLE`, `NETWORK`, `INVALID_REMINDER`, `REMINDER_NOT_FOUND`,
`REMINDERS_FAILED`, `HISTORY_NOT_FOUND`, `HISTORY_FAILED`, `INVALID_PROFILE`, `PROFILE_FAILED`,
`INVALID_REQUEST`, `WORKER_NOT_FOUND`, `ASHA_RATE_LIMIT`, `ASHA_FAILED`, `NEWS_FAILED`.

Security notes:

- Passwords are hashed with bcrypt. The hash never goes to the browser.
- Login uses a signed token in an HttpOnly cookie (7 days). The cookie is `Secure` when
  `NODE_ENV=production`.
- After 8 wrong logins from the same address, login is blocked for 15 minutes. The counter is in
  memory, so a server restart clears it.
- `/api/assistant/chat` and `/api/hospitals/nearby` need the login cookie.
- The Gemini key and the database URL stay on the server. They are never sent to the browser.
- User text sent to Gemini is the question only (plus up to 6 earlier chat turns for context).
  Do not type personal details. The system prompt tells the AI not to ask for them.

## Quick test steps for your laptop

1. Add your real `DATABASE_URL` and `GEMINI_API_KEY` to `server/.env`. Add
   `GEMINI_FALLBACK_MODEL` and `GEMINI_TIMEOUT_SECONDS` if you want a backup model.
2. Run `npm --prefix server run prisma:deploy`, then `npm --prefix server run prisma:generate`.
3. Run `npm run dev` and open http://localhost:5173.
4. Log in and check the dashboard: 12 service tiles (voice tile + 11), emergency strip with
   112 and 108.
5. Open **Voice assistant** in Chrome or Edge at http://localhost:5173. Click the orb or the
   blue button and allow the microphone. Say "What should I do for fever?" in English, then
   switch to ಕನ್ನಡ and ask "ಜ್ವರಕ್ಕೆ ಏನು ಮಾಡಬೇಕು?". Check that the answer is spoken. If the
   microphone does not start, read the note under the button and check the browser site
   settings for the microphone.
6. Ask an emergency question (for example "I have chest pain"). The answer must tell you to call
   112 or 108 and not wait for the AI.
7. Ask about a medicine dose. The answer must not give a dose; it should send you to a doctor.
8. Open **Nearby hospitals**. It should show places near your village. Try a PIN code, a nearby
   town, **Use my location**, a filter, **Directions** and **Call**.
9. Switch to ಕನ್ನಡ on each page and check the text.
10. Log out from the top bar. All service pages should send you back to `/login` when you are
    logged out.
11. Open **Health Reminders**. Add "BP tablet" at 08:00. Check pause/on, mark as done, edit and
    delete.
12. Ask two questions in the voice assistant, then open **Health History**. Both should be
    there with the answers. Delete one, then use **Clear all history**.
13. Run `npm --prefix server run db:seed`, then open **ASHA Karyakarte**. Your district and
    taluk should show workers. Press **Ask for help**, send a request, and check **My requests**.
14. Open **My Health Profile**, save a blood group and an emergency contact, reload the page and
    check that the values stay. Try a 5-digit contact number: it must be rejected.
15. Open **Emergency Help** and check the 112 and 108 buttons on a phone. They must open the
    phone dialler. Also open the four content pages from the dashboard.
16. Open **Health News**. With a valid `GEMINI_API_KEY` it shows real news links; without a key
    it shows the clear "needs the AI" note. Check that the link opens the news site.
17. Run the block 9–11 API smoke test (optional, needs a test database): register a user,
    then use these routes with the login cookie. Expected codes are in the API summary above.

## Notes and limits

- **No OTP** (as in the synopsis): forgot password checks email + mobile number, then sets the
  new password.
- **Two languages only**: Kannada and English. The welcome page says "Two languages" (the design
  image showed Hindi too).
- **ASHA directory** is sample data from `npm run db:seed`. Phone numbers are fake. Do not use
  them for a real emergency.
- **Reminders** are a list in the database. They do not ring or send phone notifications in this
  project.
- **Health news** needs a real Gemini key and the internet. It is cached for 6 hours.
- **Health profile** is not sent to Gemini and is not shown to any other user.
- **Forgot password page** and the auth pages still work the same as block 3.

## Block 12: Testing guide

All 12 blocks are now in the project. Use the list above (quick test steps 1–17) as your test
checklist for the demo. Things a reviewer may ask:

| Area | What to show |
| --- | --- |
| Sign up and log in | Details saved, wrong password blocked after 8 tries |
| Voice assistant | Voice or typed question in Kannada and English, spoken answer |
| Safety | Emergency question gives 112/108 and "do not wait"; no medicine dose |
| Nearby hospitals | Search by your village, by PIN code, and by GPS |
| Reminders | Add, edit, pause, mark done, delete |
| History | List with answers, delete one, clear all |
| ASHA workers | Search by district and taluk, call link, help request |
| Health profile | Save and reload; bad mobile number rejected |
| Content pages | Mother and child care, nutrition, schemes, awareness in both languages |
| Health news | Real news links from Gemini web search, or the clear note without a key |
| Emergency page | 112 and 108 tap-to-call, no AI needed |
| Language | Everything switches between English and ಕನ್ನಡ |

What was not checked in the cloud build:

- Real Gemini answers and real news results (no live API key in the build workspace).
- A real microphone and spoken answers in Chrome or Edge.
- The look of the pages on a real screen (no browser was available in the build workspace).
  Check every page on your laptop before the demo.
- The Neon database itself. The API smoke test for blocks 9–11 ran fully (37 checks: reminders,
  history, profile, ASHA and the news parser) on a local test database and passed.
#   a r o g y a - m i t r a  
 