# 📑 PDF Annotator Full-Stack Application

A full-stack MERN application that allows users to **upload PDFs, highlight text, and persist highlights** for later viewing. Each PDF and its annotations are stored with unique identifiers, tied to the authenticated user.

---

## 🚀 Features

### Frontend (React)
- User authentication (JWT: signup & login)
- Upload and view PDFs in-browser (pagination & zoom)
- Highlight text across any page
- Highlights persist and restore automatically
- Dashboard for managing uploaded PDFs

### Backend (Node.js + Express)
- Authentication APIs (login, signup, JWT validation)
- PDF upload API (local storage, UUID, MongoDB metadata)
- Highlight API (CRUD for highlights)
- PDF listing API (fetch user PDFs)

---

## 🛠 Tech Stack

- **Frontend:** React, react-pdf, pdfjs-dist, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT
- **Storage:** Local filesystem
- **Other Tools:** uuid, multer

---

## 📂 Project Structure

```
pdf-annotator/
│── backend/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│
│── frontend/
│   ├── components/
│   ├── pages/
│   ├── context/
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone git-link
cd pdf-annotator
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/pdfannotator
JWT_SECRET=your_jwt_secret
UPLOAD_DIR=uploads
```

Run the server:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file:
```env
VITE_API_BASE=http://localhost:5000/api
VITE_UPLOAD_BASE=http://localhost:5000/uploads
```

Run the React app:
```bash
npm run dev
```

---

## ✅ Success Criteria

- Users can upload, annotate, and view **only their own PDFs**
- Highlights persist and reload correctly
- PDFs stored in filesystem & linked in DB
- Works across login sessions

---

