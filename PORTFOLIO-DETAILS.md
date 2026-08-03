# Yeshua Sanchez — Portfolio & Project Details

> Reference doc for writing a CV / resume. Everything here is drawn from the
> portfolio site copy and project data. Sections marked **_[fill in]_** are
> facts I don't have (dates, metrics, user counts) — add them before using this
> for applications. Don't invent numbers; measure or estimate honestly.

---

## Profile

**Name:** Yeshua Sanchez
**Title:** Mobile & Web Developer
**Location:** Philippines (GMT+8, Asia/Manila)
**Email:** yeshuaaeons@gmail.com
**GitHub:** [@yeshsanchez](https://github.com/yeshsanchez)
**Portfolio:** _[fill in — live Vercel URL]_
**Availability:** Freelance & full-time

**One-line summary**
Mobile & web developer who likes turning cool ideas into apps people can
actually use — from offline-first mobile products to fully local, privacy-first
desktop AI tools.

**Longer summary (resume "Summary" section)**
Self-directed mobile & web developer based in the Philippines. Ships end-to-end
products solo — design, frontend, backend, and on-device/local AI. Comfortable
across React Native (Expo), React, Electron, and .NET MAUI on the client, and
Node, FastAPI, ASP.NET Core, and Supabase on the server. Strong bias toward
apps that work in the real world: offline-first sync, on-device inference, and
privacy-first local AI.

---

## Core Skills

**Focus:** Mobile · Web · Motion

**Languages**
TypeScript · JavaScript · C# · Python

**Frontend / Mobile**
React · React Native · Expo · Electron · .NET MAUI · GSAP (ScrollTrigger) · HTML/CSS

**Backend / Data**
Node.js · FastAPI · ASP.NET Core · SQLite · Supabase (Postgres)

**AI / ML**
Google Gemini API (vision / multimodal) · Local LLMs via Ollama ·
whisper.cpp (speech-to-text) · Claude Agent SDK · agentic / multi-agent workflows

**Practices**
Offline-first architecture · local-first / privacy-first design · solo
full-stack delivery · client work / requirements gathering

---

## Projects

Ordered by prominence (how highly Yeshua rates them).

### 01 · Spotter — AI Food & Calorie Tracker

- **Type:** Mobile app (iOS/Android)
- **Role:** Solo developer — design, frontend, backend, AI integration
- **Status / link:** Live — https://spotter-ph.vercel.app/
- **Timeline:** _[fill in]_

**What it is**
An AI-powered food & calorie tracker built specifically for the Philippines.
Snap a photo of a meal and the Google Gemini API estimates the macros (this step
needs a connection). Each scanned food is then saved to the user's personal
collection as a reusable item, so it can be logged again anytime — even offline
— with everything syncing to Supabase once back online.

**Tech stack**
React Native · Expo · TypeScript · Supabase · Google Gemini API

**Highlights**
- Meal-photo → macro estimation powered by the Google Gemini multimodal API
  (vision + reasoning over a single photo).
- Reusable offline food library: every AI-scanned meal is saved to the user's
  collection as a standalone item, so previously-scanned foods can be logged
  without a connection; data syncs to Supabase on reconnect.
- Localized for the Philippine market (local foods / context).

**Resume bullets (draft)**
- Built and shipped a React Native (Expo) calorie tracker that estimates macros
  from a meal photo via the Google Gemini multimodal API, saving each scanned
  food to a reusable collection that syncs to Supabase.
- Designed the food collection so AI-scanned items become standalone,
  offline-loggable entries — letting users keep tracking without signal after
  the first scan.
- _[fill in — users / downloads / accuracy metric if available]_

---

### 02 · Kaiwa (会話) — Private, Local Japanese Tutor

- **Type:** Desktop app (macOS / Windows)
- **Role:** Solo developer — design, frontend, backend, local AI pipeline
- **Status / link:** https://yeshsanchez.github.io/Kaiwa
- **Timeline:** _[fill in]_

**What it is**
会話 ("conversation") — a private Japanese conversation tutor that runs entirely
on your own machine. Speak, roleplay 36 scenarios, get live corrections, and
review vocab with spaced repetition. No account, no cloud, no subscription.

**Tech stack**
FastAPI · SQLite · Ollama (local LLM) · whisper.cpp (speech-to-text) · Local-first AI

**Highlights**
- 100% local AI pipeline: speech-to-text (whisper.cpp) → LLM tutor (Ollama) →
  response, with zero cloud dependency — full privacy, no subscription.
- 36 roleplay conversation scenarios with live grammar/usage corrections.
- Built-in spaced-repetition (SRS) vocabulary review backed by SQLite.
- Voice-driven interaction (speak, not type).

**Resume bullets (draft)**
- Built a fully offline Japanese conversation tutor that runs a local
  speech-to-text → LLM → correction pipeline (whisper.cpp + Ollama) with no
  cloud services or accounts.
- Implemented 36 guided roleplay scenarios plus SQLite-backed spaced-repetition
  vocab review.
- Designed a privacy-first product with no telemetry, accounts, or subscription.

---

### 03 · Sola — Jarvis-style Local "Second Brain"

- **Type:** Desktop app (macOS)
- **Role:** Solo developer — design, frontend, backend, agent orchestration
- **Status / link:** https://github.com/yeshsanchez/Sola
- **Timeline:** _[fill in]_

**What it is**
A Jarvis-style second brain for the Mac. Voice in, voice out, wrapped in a
living neural dashboard. It files every conversation into a markdown knowledge
base, dispatches worker agents into your repos, and briefs you each morning.

**Tech stack**
React · TypeScript · Electron · Claude Agent SDK · Node.js

**Highlights**
- Voice-in / voice-out assistant with a live "neural" dashboard UI.
- Self-organizing markdown knowledge base — every conversation is filed and
  becomes retrievable context.
- Agentic architecture: dispatches worker agents into codebases/repos to do
  real work (built on the Claude Agent SDK).
- Scheduled morning briefings summarizing state / tasks.

**Resume bullets (draft)**
- Built a voice-driven desktop assistant (Electron + React) that files
  conversations into a markdown knowledge base and dispatches Claude Agent SDK
  worker agents into local repos.
- Designed a multi-agent orchestration layer plus scheduled daily briefings.
- _[fill in — what the worker agents concretely automate for you]_

---

### 04 · Jao — Bakery Ordering App + Admin Suite

- **Type:** Mobile + Web
- **Role:** Client work — full-stack developer
- **Status / link:** https://github.com/yeshsanchez/jao
- **Client:** A real bakery _[fill in name if OK to share]_
- **Timeline:** _[fill in]_

**What it is**
An ordering app and admin suite for a real bakery. Customers browse a curated
menu, order, and leave feedback; the owner manages products, specials, and
orders from a companion dashboard.

**Tech stack**
.NET MAUI · ASP.NET Core · C# · Cloudinary

**Highlights**
- Two-sided product: customer ordering app (.NET MAUI) + owner admin dashboard.
- Full ordering flow — menu browsing, order placement, customer feedback.
- Admin CRUD for products, daily specials, and order management.
- Cloudinary for product image hosting/delivery.
- Delivered for a real paying client (requirements → build → handoff).

**Resume bullets (draft)**
- Delivered a two-sided bakery platform for a real client: a .NET MAUI customer
  ordering app plus an ASP.NET Core admin dashboard for products, specials, and orders.
- Integrated Cloudinary for product image management and built the full
  browse → order → feedback flow.
- Owned the engagement end-to-end, from requirements to handoff.

---

## Quick Reference — Projects at a Glance

| # | Project | Type | Role | Core stack |
|---|---------|------|------|-----------|
| 01 | Spotter | Mobile app | Solo dev | React Native, Expo, TypeScript, Supabase, Google Gemini API |
| 02 | Kaiwa | Desktop app | Solo dev | FastAPI, SQLite, Ollama, whisper.cpp |
| 03 | Sola | Desktop app | Solo dev | React, TypeScript, Electron, Claude Agent SDK, Node |
| 04 | Jao | Mobile + Web | Client work | .NET MAUI, ASP.NET Core, C#, Cloudinary |

---

## Themes to lean on in a CV

- **Ships solo, full-stack.** Three of four projects are solo, end-to-end.
- **Real-world constraints.** A reusable, offline-loggable food library after
  the first AI scan (Spotter), and fully local, private AI that runs with no
  cloud at all (Kaiwa, Sola).
- **AI breadth across the stack.** Cloud multimodal AI via the Gemini API
  (Spotter), local LLM + speech pipelines (Ollama + whisper.cpp, Kaiwa), and
  agentic systems (Claude Agent SDK, Sola).
- **Delivers for clients.** Jao shows requirements-to-handoff client work.
- **Breadth of platforms.** iOS/Android, macOS/Windows desktop, and web.

---

## To fill in before applying

- Employment / education history and dates
- Project timelines (start–end or "ongoing")
- Any metrics: users, downloads, performance, accuracy, client outcomes
- Whether the Jao client name can be shared
- Links you want public vs. private (some repos above may be private)
