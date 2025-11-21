# SmartDental Admin Appointment Management

Full-stack admin module for managing appointments, services, dentists, and patients.

## Folder Structure
```
SmartDental-admin/
├── backend/                # Node.js + Express API
│   ├── .env.example        # Sample environment variables
│   ├── package.json
│   ├── supabase-schema.sql # SQL to provision Supabase tables
│   └── src/
│       ├── app.js          # Express app setup
│       ├── server.js       # Entry point
│       ├── config/
│       │   └── supabaseClient.js
│       ├── controllers/    # CRUD logic per resource
│       └── routes/         # Express routers
└── mobile/                 # Expo React Native admin app
    ├── App.js
    ├── package.json
    └── src/
        ├── api/            # Fetch helpers hitting backend API
        ├── components/
        ├── navigation/
        └── screens/
```

## Supabase Setup & Connection
1. **Create project:** In Supabase, create a project and note the `Project URL` and `Service Role Key`.
2. **Run schema:** Execute `backend/supabase-schema.sql` in the SQL editor (remember to enable the `uuid-ossp` extension if not already enabled).
3. **Configure backend env:** Copy `backend/.env.example` to `.env` and fill in:
   ```env
   SUPABASE_URL=https://<project-ref>.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
   PORT=4000
   ```
   The backend client (`src/config/supabaseClient.js`) uses the service-role key with `autoRefreshToken` and `persistSession` disabled because it runs server-side only.

## Backend (Node.js + Express)
### Install & Run
```bash
cd backend
npm install
npm run dev    # nodemon, or npm start for production
```
The API exposes:
- `GET /health`
- `/api/appointments` (list/create/update/cancel/delete)
- `/api/services` (list/create/update/toggle)
- `/api/dentists` (list/create/update/delete)
- `/api/patients` (list/create/update/delete)
Each controller uses a shared `handleSupabase` helper for consistent error handling and returns expanded relations where appropriate.

## Mobile Admin App (Expo React Native)
### Install & Run
```bash
cd mobile
npm install
npx expo start
```
Set `EXPO_PUBLIC_API_URL` to point to your backend (e.g., `https://your-api.com/api` or LAN IP) via Expo app config or `.env`. The app provides:
- **Appointments tab:** list with filters, detail view supporting edits, cancellations, and navigation to patient/dentist profiles.
- **Services tab:** manage services with add/edit/toggle flows.
- **Profiles:** read-only patient/dentist screens pulled via REST endpoints.

## Development Tips
- When running both projects locally, ensure the backend is accessible from the device (use Expo dev server tunnel or LAN IP).
- Secure the backend by introducing auth middleware (e.g., Supabase JWT) before production.
- Consider enabling RLS policies in Supabase if you later expose the database directly to clients.
