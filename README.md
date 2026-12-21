# SocietySync
University of Lahore campus society and event management system. Original React UI with an Express/MongoDB API.

## Run locally
Install Node.js 20+ and MongoDB Community or obtain a MongoDB Atlas connection string. From the project root run `npm run setup`. Copy `backend/.env.example` to `backend/.env`, set MONGO_URI and a random JWT_SECRET (32+ characters). Start MongoDB if local. In separate terminals run `npm run backend` and `npm run frontend`. Open http://localhost:5173. Build with `npm run build`.

Demo mode seeds original sample events and two accounts: student@uol.edu.pk and organizer@uol.edu.pk, both password123. Use a dedicated demo database: reset clears all events, tickets and memberships. Disable DEMO_MODE for non-demo use. Organizer self-signup is retained from the original; real deployment requires email verification and organizer approval. Existing browser-local accounts and records are not automatically migrated. Certificates and QR placeholders retain original demo behavior. API uses JWT bearer sessions, bcrypt passwords and MongoDB collections. Frontend token is stored in sessionStorage, not application data. For separate deployment set VITE_API_URL to the backend API URL including /api and CLIENT_ORIGIN to frontend origin.

## Verification
Backend syntax and frontend relative imports checked. Dependency installation, build, live MongoDB and browser integration require a network-enabled environment; not verified here. Multi-document operations are not transactional; production use should add transactions and concurrency tests.
