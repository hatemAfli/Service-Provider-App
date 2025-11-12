🔧 Service Provider Platform
A MERN stack web app connecting customers with local service providers (AC repair, electricians, plumbers, etc.).

## Main Functionalities

- 👥 **Role-based accounts** – Customers and providers with tailored dashboards.
- 🔐 **Secure authentication** – JWT access tokens, refresh tokens (HTTP-only cookie) and protected API routes.
- 🔍 **Search & discovery** – Browse categories, filter providers by service and location.
- ⭐ **Favorites** – Customers can bookmark preferred providers for quick access.
- 📋 **Provider manager** – Providers maintain profiles, publish offered services and manage incoming requests.
- 🖼️ **Media uploads** – Images for categories and provider galleries stored on the backend.

## Tech Stack

- Frontend: React, React Router, Tailwind CSS
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Tooling: Axios, JWT, Helmet, CORS, Multer

## Prerequisites

- Node.js ≥ 18
- npm ≥ 9
- A running MongoDB instance (Atlas or local)

## Project Structure

```
service-provider-App/
├── service-provider-frontend/   # React single-page app
└── service-provider-backend/    # Express REST API
```

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/hatemAfli/service-provider-App.git
cd service-provider-App

# Backend dependencies
cd service-provider-backend
npm install

# Frontend dependencies
cd ../service-provider-frontend
npm install
```

### 2. Configure environment variables

Create `service-provider-backend/.env` with:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<db>?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-long-random-string
NODE_ENV=development
```

Optional frontend override (defaults to `http://localhost:5000/api`):

```
# service-provider-frontend/.env
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

If you add this variable, update `src/api/axiosInstance.js` to read from it.

### 3. Seed sample data (optional)

Populate categories, services and demo providers:

```bash
# Categories & services (uses ES modules)
cd service-provider-backend
node seedCategoriesAndServices.js

# Additional fake providers/users (CommonJS script)
node seed.js
```

### 4. Run the backend API

```bash
cd service-provider-backend
npm start
```

The API listens on `http://localhost:5000`.

### 5. Run the frontend

```bash
cd service-provider-frontend
npm start
```

The React app runs on `http://localhost:3000` and expects the API at port 5000.

## Key API Endpoints

- `POST /api/auth/register` – register new users or providers.
- `POST /api/auth/login` / `POST /api/auth/refresh` – token lifecycle.
- `GET /api/categories` – discover service categories and nested service types.
- `GET /api/providers` – search service providers with query filters.
- `POST /api/favorites` – manage customer favorites.
- `POST /api/services/add` – providers publish new service offerings.

## Recommended Scripts

- `npm start` (frontend/backend) – run each project in development mode.
- `npm run build` (frontend) – produce a production-ready React build.

## Additional Notes

- File uploads are saved under `service-provider-backend/src/uploads`; ensure this folder is writable in production.
- Update the CORS origin in `service-provider-backend/index.js` when deploying the frontend to a different host.
- Protect your `.env` files—do not commit them to GitHub.
- For production deployments, configure HTTPS, secure cookies and environment-specific API base URLs.
