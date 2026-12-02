# Golden Spoon

The public site, admin studio, and API server live in separate folders:

- `client/` — public Vite + React website
- `admin/` — Vite + React content admin
- `server/` — Express API, MongoDB content store, admin authentication, and ImageKit upload authorization

## Local setup

Use Node.js 22 or newer and have MongoDB running locally, or replace the sample MongoDB URI with your own.

1. In `server/`, install dependencies with `npm install`. Update `server/.env` with the MongoDB, admin login, session secret, and ImageKit values you want to use. `server/.env.example` lists every setting.
2. Start the API with `npm run dev` from `server/`.
3. Start the public site with `npm run dev` from `client/`.
4. Start the admin with `npm run dev` from `admin/`. Open the Vite address shown in the terminal, normally `http://localhost:5174`.

Both Vite apps proxy `/api` requests to the Express server on port 4000. The sample `server/.env` has a dummy local admin login (`admin` / `change-me-before-use`) and placeholder ImageKit keys; replace these before deployment. Image uploads require real ImageKit credentials.

The admin edits Story copy and photos, Menu copy/gallery/categories/dishes, and the Recipes gallery. Use **Publish changes** to write the content to MongoDB. The public site receives published updates immediately, including in already-open tabs.

## Production

Build the `client/` and `admin/` apps with `npm run build` in each folder, then start the server with `npm start` from `server/`. Express serves the public website at `/` and the admin at `/admin`.
