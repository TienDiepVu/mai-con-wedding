# Copilot Instructions

## Project overview

This is a single-page Vietnamese wedding invitation built with React 19, Vite 6, TypeScript, Tailwind CSS 4, Framer Motion, Supabase JS, and `canvas-confetti`. The app is assembled in `src/App.tsx`; `src/main.tsx` only mounts it in React StrictMode and loads `src/index.css`.

The repository has three main data paths:

- `src/config/weddingConfig.ts` is the central typed content source for couple details, dates, events, gallery, bank accounts, wish suggestions, and seed wishes.
- `src/services/weddingStorage.ts` chooses among Supabase, Google Sheets, and browser `localStorage` storage for RSVPs and guest wishes.
- `src/components/` contains the invitation sections and modal/control components. Reusable heading and decorative components live under `src/components/common/`.

The storage provider is selected at runtime from `import.meta.env` in the following order: configured Supabase, configured Sheets, provider inferred from available credentials, or `local`. With no `.env`, RSVP/wish submissions use `localStorage`.

## Commands

```powershell
npm install
npm run dev
npm run build
npm run preview
```

- Development server: `npm run dev` (Vite default: `http://localhost:5173`)
- Production verification: `npm run build` (runs `tsc -b` and Vite build)
- Preview a built app: `npm run preview`

There is currently no test runner, lint script, or test suite in `package.json`. Do not invent a single-test command; use `npm run build` as the available repository-level verification.

## Configuration and storage

- Copy `.env.example` to `.env` for external storage. Never commit `.env`.
- Supabase setup is described in `README.md`; apply `supabase/schema.sql` in the Supabase SQL editor. The public schema allows guest inserts and public wish reads, and the app uses the Supabase anon key only.
- Google Sheets setup uses `scripts/google-apps-script.gs`. It expects sheets named `RSVPs` and `Wishes`.
- The Vite environment variables are `VITE_STORAGE_PROVIDER`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_GOOGLE_SCRIPT_URL`.
- A local MP3 can be placed in `public/`; `weddingConfig.musicUrl` should use a public-root path such as `/music.mp3`. The app falls back to the generated Web Audio music box when no usable file is configured or playback fails.

## Key conventions

- Keep wedding content and data shape centralized: update `src/config/weddingConfig.ts` and `src/types/wedding.ts` together.
- The guest name is prefilled from `?guest=` in `App.tsx`; preserve URL-name handling in both RSVP and guestbook flows.
- Theme selection is `weddingConfig.theme`. Valid theme names are declared in `ThemeName`, and `themePresets.ts` supplies matching confetti colors. CSS theme variables in `src/index.css` must be updated when adding or changing a theme. Components should consume Tailwind semantic classes such as `primary-*`, `surface-*`, `accent-*`, and `ink-*`, not fixed palette values.
- Keep RSVPs and wishes provider-independent: UI components call `submitRsvp`, `submitWish`, and `fetchWishes` from `src/services/weddingStorage.ts`, which owns provider mapping and fallback behavior.
- RSVP event IDs must correspond to entries in `weddingConfig.events`; wish and RSVP records use their shared TypeScript types in `src/types/wedding.ts`.
- The UI copy is Vietnamese. Preserve existing Vietnamese labels and user-facing tone unless a change explicitly calls for another language.
- This project uses strict TypeScript settings and has no TypeScript emit; `npm run build` catches both strict type errors and unused locals/parameters.
