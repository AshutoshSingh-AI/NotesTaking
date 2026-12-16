# My Notes – Notes Taking Application

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) Notes Taking Web Application with JWT user authentication, per-user private notes, and a modern glassmorphism UI.

## Project Structure

```text
my-notes-mern/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection setup
│   ├── controllers/
│   │   ├── authController.js   # Register, login, and current user handlers
│   │   └── noteController.js   # Per-user CRUD handlers for notes
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT Bearer authentication middleware
│   ├── models/
│   │   ├── Note.js             # Note Mongoose schema & model
│   │   └── User.js             # User Mongoose schema & model
│   ├── routes/
│   │   ├── authRoutes.js       # Express auth routes
│   │   └── noteRoutes.js       # Protected Express note routes
│   ├── .env                    # Environment variables (local)
│   ├── .env.example            # Example environment variables
│   ├── package.json
│   └── server.js               # Express app entry point
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── apiClient.js    # Axios instance with JWT interceptor
    │   │   ├── authApi.js      # Auth API calls
    │   │   └── notesApi.js     # Notes API calls
    │   ├── components/
    │   │   ├── AuthPage.jsx    # Glassmorphism Sign In / Create Account page
    │   │   ├── NoteCard.jsx    # Note card with color accent, Edit & Delete
    │   │   ├── NoteForm.jsx    # Add/Edit note modal form
    │   │   └── SearchBar.jsx   # Search notes by title
    │   ├── App.jsx             # Auth state, dashboard & notes management
    │   ├── index.css           # Glassmorphism & indigo-gradient styling
    │   └── main.jsx            # React entry point
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Setup & Running Locally

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

Configure `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/my_notes_db
JWT_SECRET=your_super_secret_jwt_key_here
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

### Auth
| Method | Endpoint             | Description                |
| ------ | -------------------- | -------------------------- |
| POST   | `/api/auth/register` | Register a new user        |
| POST   | `/api/auth/login`    | Login and get JWT token    |
| GET    | `/api/auth/me`       | Get logged-in user profile |

### Notes (Protected — requires `Authorization: Bearer <token>`)
| Method | Endpoint         | Description                    |
| ------ | ---------------- | ------------------------------ |
| GET    | `/api/notes`     | Fetch logged-in user's notes   |
| POST   | `/api/notes`     | Create a new note              |
| PUT    | `/api/notes/:id` | Update a note owned by user    |
| DELETE | `/api/notes/:id` | Delete a note owned by user    |
