# Offline demo

Try-Rex runs from a laptop with no internet for everything a guest can do. Use it
when the venue Wi-Fi is missing or unreliable. The parts that need an account are
shown from a screen recording made beforehand.

There is also a **fully offline version with an account** (below): a copy of the
database runs on the laptop, so the dashboard and Akun Demo work too.

## Fully offline with an account

A local Supabase runs in OrbStack (Docker) with the same schema and migrations, and
the app in this folder is built against it. The demo link signs in as "Demo" with
sample progress and every lock open, and rebuilds the account each time it is opened.
Nothing touches the real project or try-rex.com.

**On the day:** in Terminal, from this folder,

```bash
sh offline/start.sh
```

It starts OrbStack, the local database and the app, then opens the Demo account in
the browser. Turn Wi-Fi off whenever you like. To reset between judges, press
"Mulai ulang demo" in the banner, or run the script's link again. Ctrl+C stops the app
and the local database.

Everything listens on 127.0.0.1 only, so nobody on the venue Wi-Fi can reach the app
or the database (the local stack uses Supabase's public development keys). The script
checks this and refuses to start the app otherwise.

Works offline: everything, including the dashboard, Akun Demo (all nine pairs, every
timeframe, orders and drawings), Jurnal, Kalkulator, all Belajar levels and exams,
Asesmen and Settings. Not offline: Tanya Rex and AI Evaluation (the model runs on
Groq), and Google/GitHub sign-in. Show those from the recording.

Only one browser at a time: opening the demo link rebuilds the account, which signs
out any other browser using it.

**Setting it up again** (online, once; already done on this Mac):

1. `brew install supabase/tap/supabase`, open OrbStack.
2. `offline/supabase/migrations` is `docs/schema.sql` plus every file in
   `supabase/migrations`. If a migration is added, copy it in and run
   `supabase db reset --workdir offline`.
3. `sh offline/start.sh` once (first run downloads about 2 to 3 GB). Always start the
   database through the script: it creates the 127.0.0.1-only Docker network.
4. `.env.local` here points at `http://127.0.0.1:54321` with the keys from
   `supabase status --workdir offline -o env`, plus `DEMO_LINK=<token>:demo@try-rex.com`
   and `LIVE_DATA_DIR=<this folder>/offline/live-data`.
5. The market data: run `scripts/download-live-data.mjs` with the real project's URL
   and service-role key typed at a hidden prompt (never pasted on a command line).
6. `npm run build`.

## What works offline (guest mode)

| Works with no internet | Needs internet (show the recording) |
|---|---|
| Landing page with the 3D Rex (window at least 1280 px wide) | Sign-in, Google and GitHub login |
| Onboarding quiz (`/start`) | Dashboard, Kemampuan meters |
| Trading Game, guided tours, explanations | Akun Demo, the trading screen, the measure tool |
| Belajar 101 Level 1 lessons, the Level 1 exam, Asesmen | Tanya Rex (the AI runs on Groq) |
| Language switch (ID / EN), light and dark theme | AI Evaluation |

A guest's progress lives in the browser, so nothing is lost without a server.
Level 2 and later stay locked until the Level 1 exam is passed in that window.

## The night before (online)

1. Get the code and install: `git switch main && git pull && npm install`
2. Build: `npm run build`. The build downloads the fonts, so it needs internet.
   Run it again only if the code changes.
3. Turn Wi-Fi off and do the dry run below once.
4. Record the signed-in parts (shot list below) on try-rex.com. Save the file to the
   laptop so it plays without internet.

## On the day

1. `npm start`, then open **http://localhost:3000** in a new **incognito** window.
   Incognito starts as a fresh guest, so the onboarding quiz and Rex's tours appear.
2. Between judges: close the incognito window and open a new one to reset.
3. Don't sign in on the laptop. A signed-in session tries to reach the database and
   will stall without internet.

If port 3000 is taken: `npm start -- -p 3001` and open http://localhost:3001.

## Demo script (about 5 minutes)

1. **Landing** (30 s). Rex in 3D: drag him round, he turns back to face you.
   Read the headline. Click "Mulai latihan gratis".
2. **Onboarding** (45 s). Five questions set the first path and difficulty.
   There are no wrong answers.
3. **Trading Game** (2 min). Let Rex's tour run once. Read the chart, pick BUY, SELL
   or WAIT, then show the explanation. The score is about the process; what price did
   next is shown afterwards as one sample.
4. **Belajar 101** (1 min). Open a Level 1 lesson, then the Level 1 exam. Questions
   come from a bank, so every attempt gets a different paper.
5. **Recording** (1 to 2 min). Play the video for Akun Demo, the measure tool,
   Tanya Rex and AI Evaluation.
6. Switch to EN and to the light theme to show both are complete.

If asked: the Trading Game still grades in the browser today. Moving it to the
server is the next ticket, as already done for Akun Demo and the exam.

## Recording shot list (signed in on try-rex.com)

Record with QuickTime (Cmd+Shift+5), each shot 20 to 40 seconds.

1. Sign in, the dashboard and the Kemampuan meters.
2. Akun Demo: open the trading screen and place a trade with SL and TP.
3. Press M and drag from entry to the SL to show the distance in pips.
4. Close the trade: the Disiplin score and Rex's reaction.
5. Tanya Rex: ask one question about the closed trade.
6. The AI Evaluation page.

Tanya Rex allows 30 AI calls per player per day, so record in one go.
