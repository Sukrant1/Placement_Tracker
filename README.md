# PlaceTrack — Placement Tracker

A modern, full-stack job application tracker built with React, Node.js, Express, and MongoDB. Features a Kanban board with drag-and-drop, analytics dashboard, smart reminders, and more.

## ✨ Features

- **JWT Authentication** — Secure signup/login/logout with token-based auth
- **Kanban Board** — Drag-and-drop cards between status columns (Applied → OA → Interview → Offer → Rejected)
- **Dashboard Analytics** — Stats cards, status distribution pie chart, conversion funnel
- **Application Management** — Full CRUD with search, filters, and expandable notes
- **Smart Reminders** — Interview and deadline tracking with overdue indicators
- **Export** — Download applications as CSV or PDF
- **Responsive Design** — Works on desktop and mobile
- **Toast Notifications** — Real-time feedback for all actions

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Tailwind CSS v4 |
| Drag & Drop | @dnd-kit/core + @dnd-kit/sortable |
| Charts | Recharts |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Notifications | react-hot-toast |

## 📁 Project Structure

```
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Route handlers
│   ├── middleware/       # Auth, validation, error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── utils/           # Seed data script
│   └── server.js        # Entry point
│
├── frontend/
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── context/     # Auth context provider
│       ├── pages/       # Page-level components
│       ├── services/    # API service modules
│       ├── utils/       # Constants and helpers
│       └── App.jsx      # Root component with routing
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone and Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment Variables

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/placement-tracker
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed Sample Data (Optional)

```bash
cd backend
npm run seed
```

This creates a test user and 12 sample applications:
- **Email:** john@example.com
- **Password:** password123

### 4. Start Development Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📊 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get profile |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications` | List (with filters) |
| POST | `/api/applications` | Create |
| PUT | `/api/applications/:id` | Update |
| PATCH | `/api/applications/:id/status` | Update status |
| DELETE | `/api/applications/:id` | Delete |
| GET | `/api/applications/stats` | Analytics |
| GET | `/api/applications/export/csv` | Export CSV |

### Reminders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reminders` | List all |
| POST | `/api/reminders` | Create |
| PUT | `/api/reminders/:id` | Update |
| DELETE | `/api/reminders/:id` | Delete |
| PATCH | `/api/reminders/:id/complete` | Toggle done |

## 🚢 Deployment

### Frontend (Vercel/Netlify)
1. Set build command: `npm run build`
2. Set output directory: `dist`
3. Set env var: `VITE_API_URL=https://your-backend-url.com/api`

### Backend (Render)
1. Set build command: `npm install`
2. Set start command: `npm start`
3. Set env vars (PORT, MONGODB_URI, JWT_SECRET, FRONTEND_URL)

## 📝 License

MIT
