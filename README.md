# 📚 CUJ PYQ Portal

A student project prototype built to digitize and organize previous year question papers for university students.

The portal gives students one place to browse past papers by branch, semester and subject instead of searching group chats or asking seniors.

[Live portal](https://project-wx9j1.vercel.app/) · [Big Data Analytics paper](https://project-wx9j1.vercel.app/viewer/6a359bc5da16c0367fe24021)

Open the Big Data paper, select **Extracted Questions**, and search for `recommending items to users with similar tastes`. The first result is the collaborative filtering question. Browsing and AI search do not require an account.

---

## 🌟 Features

*   **Unified Academic Catalog**: Seamlessly browse by Department, Degree Branch, Semester, and Subject.
*   **Dual-Pane Reader**: View the original PDF alongside extracted text for side-by-side studying.
*   **AI Question Search**: MiniLM and Transformers.js run in the browser and rank existing questions from the open paper by meaning. No chatbot, generated answers, or cross-paper search. The first search downloads model files.
*   **Text Extraction**: The backend uses pdf-parse for digital PDFs, with a Ghostscript and Tesseract.js fallback for scans.
*   **Role-Based Access Control**: Strict JWT-based authentication ensuring only verified administrators can upload and modify materials.
*   **Granular Filters**: Instantly sort and search extracted questions by Exam Year, Question Type, and Marks.
*   **Robust Worker Architecture**: CPU-intensive OCR tasks are offloaded to Node.js background workers to maintain a highly responsive API.

---

## 💻 Tech Stack

*   **Frontend**: React, Vite, TailwindCSS, React Router, Context API
*   **Backend**: Node.js, Express.js
*   **Database**: MongoDB (Mongoose)
*   **File Storage**: Cloudinary
*   **OCR Engine**: `pdf-parse` (digital text) + `pdf2pic` / `tesseract.js` (scanned image fallback)
*   **Authentication**: JWT bearer token for API requests

---

## ⚠️ Known Limitations

*   **Live OCR status**: Automatic OCR for the current Big Data paper is still pending. Its AI search uses six real questions transcribed from the May 2025 scan. The PDF is the complete paper.
*   **OCR Accuracy Dependency**: Text extraction relies on Tesseract.js. The accuracy of the parsed text heavily depends on the scan quality, contrast, and handwriting legibility of the uploaded document. Heavily distorted or extremely low-resolution scans may result in partial text extraction.
*   **Sample Dataset**: This deployment serves as a functional proof-of-concept. The current database is seeded with a curated subset of departments, subjects, and semesters to demonstrate the system's capabilities, rather than an exhaustive catalog of all university courses.

---

## 🛠️ Local Development

### 1. Configure Environment Variables
For a local setup, copy `frontend/.env.example` to `frontend/.env`. Use an isolated development database and storage account. Create `backend/.env` with the following placeholders filled in; do not commit credentials:
```ini
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_custom_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 2. Install Dependencies & Seed Database
```bash
# Install all workspace dependencies
npm run install:all

# Navigate to backend and seed the initial academic catalog
cd backend
npm run seed
```

### 3. Run Servers
```bash
# Run from the repository root in separate terminals.
# Run backend (Port 5000)
npm run dev:backend

# Run frontend (Port 5173)
npm run dev:frontend
```

## Viva and deployment checks

- Preview the student journey through the departments, semester, subject, PDF and semantic question search. Meaning-based search uses the paper’s parsed questions when available, or selected transcriptions for the current Big Data scan. It does not generate answers.
- Run ranking tests with `node --test frontend/test/*.test.mjs` and build with `npm run build:frontend`.
- The Windows offline kit uses a **synthetic practice paper and a read-only fixture**, not Render, MongoDB or Cloudinary. Logins, uploads, OCR jobs and database writes are not part of this mode.
- Confirm that the Render service is running, and that its `/health` and `/api/v1/academic/departments` respond. If not, inspect Render logs and its MongoDB connection before changing Vercel.
- On Vercel, use `frontend` as root and set `VITE_API_URL` to the Render HTTPS origin plus `/api/v1`. On Render set `FRONTEND_URL` to the public Vercel origin with no trailing slash. Both HTTP success and browser requests across these origins must be verified. Update and redeploy the frontend after changing its build-time variable.
- In an isolated staging environment, smoke-test account roles, digital/scanned OCR and uploads with owner-approved samples; never run the clean or seed script against production as part of a recovery.
