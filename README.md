# DosePacker Smart Tray

A medication-dispensing simulation built with React, TypeScript and Express. Search OpenFDA drug labels, organize fictional patient assignments into daily pouches, check for duplicate generic names and track dispensing status.

**Educational use only.** This application does not connect to dispensing hardware, verify prescriptions or replace clinical review. Use fictional patient names only.

## Features

- Live medicine search with brand, generic name, manufacturer and label warnings.
- Morning, Afternoon and Night pouch columns.
- Patient assignments with generated batch identifiers.
- Duplicate-generic blocking for the same patient across dose slots.
- Pending and dispensed counts, patient filtering, removal and clearing dispensed pouches.
- Browser-local tray persistence with validation of stored records.
- Loading, error and empty states, request cancellation and a mobile-friendly layout.

## Tech stack

React 19 · TypeScript · Tailwind CSS 4 · Vite 7 · Node.js · Express · OpenFDA Drug Label API · localStorage

## Project structure

```text
frontend/
  src/
    components/       # Search, assignment form, tray and pouch controls
    App.tsx            # Tray state and interactions
    api.ts             # Backend requests
    tray.ts            # Duplicate checks, persistence and dispensing helpers
    constants.ts       # Dose slots, storage key and API address
    types.ts           # Medicine and tray types
backend/
  server.js            # Express endpoint and input validation
  fda.js               # OpenFDA lookup and response mapping
  .env.example         # Optional server configuration
```

## Run locally

Requirements: Node.js 22.12+ and npm. Start the backend and frontend in separate terminals.

### Backend

```bash
git clone https://github.com/umang-codess/dosepacker-smart-tray.git
cd dosepacker-smart-tray/backend
npm install
cp .env.example .env
npm run dev
```

On Windows, copy `.env.example` to `.env` using File Explorer or `Copy-Item .env.example .env` in PowerShell. The server runs at `http://localhost:5000`.

### Frontend

```bash
cd dosepacker-smart-tray/frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The frontend uses `http://localhost:5000` by default. To change it, set `VITE_API_BASE` in `frontend/.env`. The backend currently permits the local frontend origin `http://localhost:5173`; update that origin before hosting the two services elsewhere.

### Production frontend

```bash
cd frontend
npm run build
npm run preview
```

This creates `frontend/dist`. Deploy the Express backend separately and configure the frontend API address for the deployment.

## API and configuration

`GET /api/medicine?name=tylenol` returns up to four results:

```json
{
  "results": [
    {
      "id": "label-id",
      "brandName": "TYLENOL",
      "genericName": "ACETAMINOPHEN",
      "manufacturer": "Label manufacturer",
      "dosageWarning": "Label warning text"
    }
  ]
}
```

- `200` with an empty results array means no matching label was found.
- `400` means the medicine name failed validation.
- `502` means OpenFDA could not be reached or returned an upstream error.
- `PORT` defaults to `5000`.
- `OPENFDA_API_KEY` is optional. Public requests work without a key, subject to OpenFDA limits. Keep any key in `backend/.env`, never in frontend code or Git.

Only medicine search terms are sent to the backend and OpenFDA. Patient assignments remain in the current browser's localStorage and are not shared across devices.

## Limitations

Duplicate detection compares normalized generic-name strings, not drug interactions, dose equivalence or clinical suitability. Unknown generic names cannot be checked reliably. Labels may contain missing or incomplete fields; displayed warnings are label text, not prescribing advice. Browser storage can be cleared and is unsuitable for real patient records.
