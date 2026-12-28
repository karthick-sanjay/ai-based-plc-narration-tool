# ⚡ THOR AI — Natural Language to PLC Code Platform

> Convert plain English (or voice) into professional IEC 61131-3 PLC code instantly.

![THOR AI](https://img.shields.io/badge/THOR_AI-v1.0.0-00d4ff?style=for-the-badge&labelColor=02040a)
![IEC 61131-3](https://img.shields.io/badge/IEC_61131--3-Compliant-9b59ff?style=for-the-badge&labelColor=02040a)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&labelColor=02040a)
![Node](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&labelColor=02040a)

---

## 🚀 Features

- **5 PLC Languages**: Structured Text (ST), Ladder Logic (LD), Function Block (FBD), Instruction List (IL), Sequential Function Chart (SFC)
- **Voice Input**: Speak your automation requirements using your microphone
- **Download Code**: Export `.st`, `.il`, or `.txt` files ready for your PLC IDE
- **Conversion History**: Full search, filter, and archive of all your conversions
- **User Auth**: Secure JWT-based login with per-user data isolation
- **Space UI**: Stunning cosmic theme with animated starfield

---

## 📋 Prerequisites

Make sure these are installed before starting:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 18+ | https://nodejs.org |
| npm | 9+ | (comes with Node) |
| VS Code | Latest | https://code.visualstudio.com |

---

## ⚡ Quick Start (5 Minutes)

### Step 1 — Open in VS Code

```bash
# Open the project folder in VS Code
code thor-ai
```

Or: File → Open Folder → select the `thor-ai` folder

### Step 2 — Open the Workspace File

In VS Code: File → Open Workspace from File → select `thor-ai.code-workspace`

This gives you a 3-pane workspace view (Root / Client / Server).

### Step 3 — Install All Dependencies

Open a terminal in VS Code (`Ctrl + `` ` ```) and run:

```bash
npm run install:all
```

This installs dependencies for root, client, and server automatically.

### Step 4 — Configure Environment

Copy `server/.env.example` to `server/.env` and set a long random `JWT_SECRET`.
To enable AI-powered code generation and voice transcription, add your Groq API key:

Without a Groq API key, code generation uses built-in example templates. Voice transcription requires the key.
Get an API key at: https://console.groq.com/keys

### Step 5 — Start the Application

```bash
npm run dev
```

This starts both servers simultaneously:
- **React Frontend**: http://localhost:3000
- **Node Backend**: http://localhost:5000

Open http://localhost:3000 in your browser. 🎉

---

## 🗂️ Project Structure

```
thor-ai/
├── package.json              ← Root scripts (run from here)
├── thor-ai.code-workspace    ← VS Code workspace config
│
├── client/                   ← React Frontend
│   ├── public/index.html
│   ├── package.json
│   └── src/
│       ├── index.js          ← Entry point
│       ├── App.js            ← Router + Auth
│       ├── index.css         ← Global space theme
│       ├── context/
│       │   └── AuthContext.js
│       ├── components/
│       │   └── Navbar.js
│       └── pages/
│           ├── LandingPage.js
│           ├── AuthPage.js
│           ├── DashboardPage.js
│           ├── ConvertPage.js   ← Core feature
│           ├── HistoryPage.js
│           └── ProfilePage.js
│
└── server/                   ← Node.js Backend
    ├── index.js              ← Express server
    ├── .env                  ← Config (add API key here)
    ├── package.json
    ├── middleware/
    │   └── auth.js           ← JWT verification
    ├── models/
    │   └── store.js          ← In-memory data store
    └── routes/
        ├── auth.js           ← /api/auth/login, /register
        ├── convert.js        ← /api/convert (main AI endpoint)
        ├── history.js        ← /api/history
        └── user.js           ← /api/user/me
```

---

## 🖥️ Available Scripts

Run all commands from the **root** `thor-ai/` directory:

| Command | Description |
|---------|-------------|
| `npm run install:all` | Install all dependencies (run first!) |
| `npm run dev` | Start both frontend + backend (development) |
| `npm run server` | Start only the backend |
| `npm run client` | Start only the frontend |
| `npm run build` | Build React app for production |

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| POST | `/api/convert` | Convert NL → PLC code |
| GET | `/api/history` | Get user's conversion history |
| DELETE | `/api/history/:id` | Delete a history entry |
| GET | `/api/user/me` | Get user profile |
| PUT | `/api/user/me` | Update user profile |
| GET | `/api/health` | Server health check |

---

## 🔧 Supported PLC Languages (IEC 61131-3)

| Code | Language | File Extension |
|------|----------|---------------|
| ST | Structured Text | `.st` |
| LD | Ladder Diagram + IL | `.txt` |
| FBD | Function Block Diagram | `.st` |
| IL | Instruction List | `.il` |
| SFC | Sequential Function Chart | `.txt` |

---

## 🗄️ Production Database (Optional Upgrade)

By default, THOR AI uses in-memory storage (data resets on server restart).

To add persistent storage, replace `server/models/store.js` with MongoDB:

```bash
cd server && npm install mongoose
```

Then update `store.js` to use Mongoose models. The route files need no changes.

---

## Production Deployment (Vercel)

The React app and Express API deploy together to Vercel. The API runs as on-demand serverless functions, so your computer does not need to stay on. User accounts and conversion history are stored in Upstash Redis and persist across function cold starts.

1. Push the project to GitHub. `.env` files are ignored; never commit API keys, JWT secrets, or Redis credentials.
2. Create a Redis database in Upstash and copy its REST URL and REST token.
3. Import the GitHub repository into Vercel. Keep the project root at the repository root; `vercel.json` configures the build and routing.
4. In Vercel project settings, add `NODE_ENV=production`, `JWT_SECRET`, `GROQ_API_KEY`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` for Production and Preview. Generate a unique long random `JWT_SECRET` and use the same value across deployments.
5. Deploy. Vercel provides a public HTTPS URL for the app and API.

The server intentionally refuses to start in production without both Upstash variables. Local development uses the in-memory store; local user/history data is not persistent across server restarts.

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---------|-----|
| `npm run install:all` fails | Run `npm install` separately in `/`, `/client`, `/server` |
| Port 3000 in use | Kill with `npx kill-port 3000` |
| Port 5000 in use | Kill with `npx kill-port 5000` |
| Blank page on startup | Wait 30s for React to compile, then refresh |
| CORS error | Ensure server is running on port 5000 |
| AI generates template code | Add `ANTHROPIC_API_KEY` to `server/.env` |

---

## 📄 License

MIT License — THOR AI © 2025

---

*Built with ⚡ by THOR AI — Where automation speaks your language.*
