# CHRS Frontend

Connected React/Vite frontend for the Community Health Reporting System described in `CHRS_FRONTEND_COMPLETE.docx`.

## Run locally

```bash
cp .env.example .env
npm install
npm run dev
```

The default `.env.example` enables the built-in mock API, so the frontend works without a backend. Any phone/password signs in as a CHW. A phone number ending in `0000` signs in as an administrator.

To connect the real backend, set `VITE_USE_MOCK_API=false` and update `VITE_API_URL`.

## Available flows

- CHW registration and role-aware login
- Protected CHW and administrator routes
- Health report creation with symptoms and browser geolocation
- Locally persisted demo reports
- Administrator dashboard, report filters, and outbreak alerts
- Axios API client with bearer-token support for backend integration
