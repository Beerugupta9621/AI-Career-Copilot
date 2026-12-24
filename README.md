# AI Career Copilot 🚀

An AI-powered career assistance platform designed to help job seekers improve their resumes, match job descriptions, and prepare for technical interviews.

## ✨ Features

### 1. AI Resume Analyzer
- Upload your resume in PDF format.
- Analyze resume content using AI.
- Get feedback and suggestions to improve your resume.

### 2. AI Job Matcher
- Enter a job description.
- Compare your resume against the job requirements.
- Identify matching skills and missing skills.
- Get AI-powered recommendations to improve your job fit.

### 3. AI Interview Preparation
- Generate interview questions based on your target job role.
- Choose difficulty levels: Beginner, Intermediate, and Advanced.
- Get sample answers to practice for interviews.

### 4. User Authentication
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Protected API routes.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- PDF Parse

**AI Integration**
- Groq API
- LLM: `openai/gpt-oss-120b`

## 📁 Project Structure

```text
AI-Career-Copilot/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/Beerugupta9621/AI-Career-Copilot.git
cd AI-Career-Copilot
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
JWT_SECRET=your_secure_random_secret
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| POST | `/api/resume` | Upload resume |
| POST | `/api/resume/analyze` | Analyze resume |
| POST | `/api/resume/match` | Match resume with job description |
| POST | `/api/interview/generate` | Generate interview questions |

Protected endpoints require a valid JWT token.

## 🔐 Environment Variables

Never commit your `.env` file or expose API keys, database credentials, or JWT secrets publicly.

## 🚀 Future Improvements

- AI-powered career roadmap generation.
- Job recommendations based on resume skills.
- Interview performance evaluation.
- Resume improvement suggestions.
- Deployment for public access.

## 👨‍💻 Author

**Beeru Gupta**

GitHub: [@Beerugupta9621](https://github.com/Beerugupta9621)

---

⭐ If you find this project useful, consider giving it a star!