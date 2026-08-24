# 📄 AI DocSummarizer

> **Turn Long Documents Into Simple Summaries.** A production-ready full-stack AI web application that extracts text from PDFs & documents, processes large volumes with token-aware Map-Reduce chunking, and delivers clean, tailored summaries using OpenAI.

---

## 🌟 Features

- 📑 **PDF & Document Parsing**: Extract readable text from multi-page PDFs and text files in milliseconds.
- 🤖 **OpenAI Powered Summaries**: Generate high-fidelity summaries preserving key data points, main arguments, and conclusions without hallucinations.
- 🎯 **Multiple Summary Lengths & Tones**:
  - **Lengths**: Short (1-2 paragraphs), Medium (balanced), Detailed (in-depth analysis).
  - **Styles**: Simple (plain English), Academic (scholarly), Professional (executive summary), Bullet Points (structured list).
- 💰 **Cost-Optimized Map-Reduce Chunking**: Intelligent text chunking with character overlap handles large documents smoothly while keeping OpenAI token usage and billing low.
- 🔒 **Zero Data Retention & Maximum Security**: Files are processed entirely in transient RAM and never written to permanent disks or databases.
- 🛡️ **Zero Frontend Key Exposure**: OpenAI API key resides **strictly** on the backend server within environment variables.
- 🎨 **Modern SaaS Interface**: Built with Tailwind CSS, custom glassmorphism, responsive mobile-friendly layouts, and instant dark/light theme switching.
- 📋 **Export & Copy**: Instant one-click copy to clipboard and downloadable `.txt` summaries.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS (with `@tailwindcss/typography`, custom dark mode tokens, and glassmorphism)
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Uploads**: Multer (In-memory buffer processing, 10MB limit)
- **PDF Extraction**: `pdf-parse`
- **AI SDK**: Official OpenAI Node.js SDK (`openai`)
- **Rate Limiting**: `express-rate-limit`
- **Security**: CORS protection, sanitized filenames, input validation

---

## 📁 Project Structure

```text
ai-doc-summarizer/
├── backend/
│   ├── controllers/
│   │   └── summarizeController.js   # Request handling & pipeline coordination
│   ├── middleware/
│   │   └── uploadMiddleware.js      # Multer memory storage & size validation
│   ├── routes/
│   │   └── summarizeRoutes.js       # Express route definitions
│   ├── services/
│   │   ├── openaiService.js         # OpenAI SDK calls & Map-Reduce logic
│   │   └── pdfService.js            # PDF text extraction, cleaning & chunking
│   ├── .env.example                 # Backend environment variable template
│   ├── .gitignore                   # Backend ignore rules
│   ├── package.json                 # Backend dependencies & scripts
│   └── server.js                    # Express app entrypoint & middleware
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilePreview.jsx      # Uploaded file details & options selector
│   │   │   ├── Footer.jsx           # Modern SaaS footer
│   │   │   ├── LoadingAnimation.jsx # Stepped 4-phase loading state
│   │   │   ├── Navbar.jsx           # Responsive header with theme toggle
│   │   │   ├── SummaryPanel.jsx     # Markdown renderer, copy & download
│   │   │   └── UploadBox.jsx        # Drag-and-drop file upload zone
│   │   ├── pages/
│   │   │   ├── About.jsx            # Product overview & architecture guide
│   │   │   └── Home.jsx             # Main interactive application page
│   │   ├── App.jsx                  # Main app component & state
│   │   ├── index.css                # Tailwind base & custom utilities
│   │   └── main.jsx                 # React root mount
│   ├── index.html                   # HTML5 template with SEO meta
│   ├── package.json                 # Frontend dependencies & scripts
│   ├── tailwind.config.js           # Tailwind theme configuration
│   ├── vite.config.js               # Vite bundler & backend dev proxy
│   └── .env.example                 # Frontend environment template
│
├── .gitignore                       # Global gitignore
└── README.md                        # Documentation
```

---

## 🔑 Getting an OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/signup) and create an account.
2. Navigate to the [API Keys Dashboard](https://platform.openai.com/api-keys).
3. Click **"Create new secret key"**, name it (e.g. `doc-summarizer`), and copy the key immediately.
4. Add credits to your OpenAI account under [Billing Settings](https://platform.openai.com/account/billing).
5. Paste this key into `backend/.env` under `OPENAI_API_KEY`.

> [!CAUTION]
> **CRITICAL SECURITY RULE:** Never paste your OpenAI API key into frontend code, browser bundles, HTML, or public repositories. It must ONLY exist in the backend `.env` file on your secure server.

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)
```ini
# Port for the Express server
PORT=5000

# Your private OpenAI API key
OPENAI_API_KEY=sk-proj-...

# OpenAI model to use (default: gpt-4o-mini for cost efficiency)
OPENAI_MODEL=gpt-4o-mini

# Allowed origin for CORS
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)
```ini
# In local development, leave this empty to use Vite's built-in proxy.
# In production, set this to your deployed backend URL:
VITE_API_BASE_URL=
```

---

## 🚀 Running Locally

### Prerequisites
- Node.js 18.0.0 or higher
- npm 9.0.0 or higher

### 1. Install & Start Backend
```bash
cd backend
npm install

# Copy environment example and configure your OpenAI key
cp .env.example .env

# Start in development mode (with hot reloading)
npm run dev
```
Backend will start on `http://localhost:5000`. You can verify it via `http://localhost:5000/api/health`.

### 2. Install & Start Frontend
In a new terminal window:
```bash
cd frontend
npm install

# Start Vite development server
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 📡 API Documentation

### `GET /api/health`
Checks server status and whether an OpenAI API key is detected.

**Response:**
```json
{
  "status": "online",
  "service": "AI DocSummarizer Backend API",
  "model": "gpt-4o-mini",
  "hasApiKey": true,
  "timestamp": "2026-08-23T16:22:00.000Z"
}
```

---

### `POST /api/summarize`
Uploads a document and generates an AI summary.

- **Content-Type**: `multipart/form-data`
- **Fields**:
  - `file` (File, required): PDF or TXT file (max 10 MB).
  - `summaryLength` (string, optional): `"short"` | `"medium"` | `"detailed"` (default: `"medium"`).
  - `summaryStyle` (string, optional): `"simple"` | `"academic"` | `"professional"` | `"bullet points"` (default: `"simple"`).

**Success Response (200 OK):**
```json
{
  "success": true,
  "summary": "### Executive Overview\n\nThis document outlines...",
  "fileName": "quarterly-report.pdf",
  "pageCount": 12,
  "wordCount": 3840,
  "characterCount": 24300,
  "summaryLength": "medium",
  "summaryStyle": "simple"
}
```

**Error Response (400 / 500):**
```json
{
  "success": false,
  "error": "File size exceeds the 10 MB limit. Please upload a smaller document."
}
```

---

## 💰 Cost Optimization & Token Budgeting

To ensure you don't exhaust OpenAI credits:
1. **Model Selection**: Defaults to `gpt-4o-mini`, providing exceptional summarization quality at ~1/10th the cost of older flagship models.
2. **Single-Pass Threshold**: Documents under ~4,500 characters (~1,000 tokens) are processed in a **single API call**.
3. **Map-Reduce Architecture**: Long documents are segmented into ~4,000 character windows with small overlaps. Chunks are summarized concisely before being synthesized in one final pass.
4. **Strict Max Tokens**: Output token caps prevent runaway generation costs.
5. **Rate Limiting**: Integrated `express-rate-limit` prevents spam and unauthorized consumption.

---

## 🌐 Production Deployment Guide

### Deploy Backend on [Render](https://render.com)
1. Push your repository to GitHub.
2. In Render Dashboard, click **New +** -> **Web Service**.
3. Connect your repository.
4. Configure settings:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Under **Environment Variables**, add:
   - `OPENAI_API_KEY` = your actual secret key
   - `OPENAI_MODEL` = `gpt-4o-mini`
   - `PORT` = `10000`
   - `FRONTEND_URL` = your Vercel frontend URL (e.g. `https://ai-docsummarizer.vercel.app`)
6. Click **Deploy Web Service**. Note the assigned service URL (e.g. `https://ai-docsummarizer-api.onrender.com`).

---

### Deploy Frontend on [Vercel](https://vercel.com)
1. In Vercel Dashboard, click **Add New...** -> **Project**.
2. Import your GitHub repository.
3. In Project Settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. In **Environment Variables**, add:
   - `VITE_API_BASE_URL` = `https://ai-docsummarizer-api.onrender.com` (your deployed Render URL)
5. Click **Deploy**.

---

## 🔒 Security Best Practices Implemented

- Memory-only file buffer processing (`multer.memoryStorage()`) ensures documents never touch persistent disks.
- Filenames and extensions are sanitized.
- Server-side CORS whitelist prevents cross-site unauthorized requests.
- Strict payload size limits (10 MB).
- Descriptive JSON errors without exposing node stack traces or internal secrets.

---

## 📝 License
MIT License. Free for commercial and non-commercial use.
