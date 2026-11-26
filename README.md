# AI-Powered Interactive Portfolio (Chinu AI)

Welcome to **Chinu AI** — an interactive, conversational portfolio for **Chinmay Barman**. Instead of scrolling through a traditional static resume or webpage, visitors can simply chat with an AI assistant to learn about Chinmay's background, skills, projects, education, and experience in a natural, engaging way.

---

## How It Works

When you open the app, you're greeted with a clean chat interface:
1. **Ask Anything**: Type any question about Chinmay (e.g., *"What projects has he built?"* or *"What is his tech stack?"*) and get a well-formatted response.
2. **Use Quick-Action "Instants"**: Don't know where to start? Click any of the one-click **Instants** in the sidebar — **About**, **Skills**, **Projects**, **Resume**, or **Education** — to get an instant overview.
3. **Connect & Explore**: Access Chinmay's coding profiles (GitHub, LeetCode, HackerRank, GeeksforGeeks) and social links directly from the sidebar.

---

## Key Features

- **Natural Conversation**: Powered by Groq's LLM API to answer questions about Chinmay's work and background in real time.
- **One-Click "Instants"**: Sidebar shortcuts for **About**, **Skills**, **Projects**, **Resume**, and **Education**.
- **Clean, Readable Formatting**: Responses support rich Markdown (lists, links, tables, and code blocks) for easy reading.
- **Mobile-Friendly Design**: Responsive layout with a collapsible navigation drawer, smooth auto-scrolling chat, and keyboard shortcuts (`Enter` to send, `Shift + Enter` for a new line).
- **Direct Profile Links**: Quick sidebar access to coding platforms and social profiles.

---

## Tech Stack

- **Frontend (`client/`)**: React 19, Vite 6, CSS Modules, `react-markdown`, `remark-gfm`, `rehype-raw`, `react-icons`
- **Backend (`server/`)**: Node.js, Express 5, `groq-sdk` (`openai/gpt-oss-20b`), `cors`, `dotenv`

---

## Project Structure

```text
AI_Powered_Interactive_Portfolio/
├── client/                         # React frontend application
│   ├── public/                     # Static assets (logo)
│   └── src/
│       ├── assets/images/          # Background and profile images
│       ├── components/             # UI components (chat messages, navbar, loader, markdown renderer)
│       ├── pages/                  # Main chat page
│       ├── sections/               # Header section
│       └── services/               # API service for communicating with the backend
└── server/                         # Express backend API
    ├── config/
    │   └── systemInstructions.js   # AI persona & portfolio knowledge base
    ├── controllers/
    │   └── llmHandler.js           # Groq AI response handler
    └── server.js                   # Server entry point
```

---

## Running Locally

### What You'll Need

- **Node.js** (v18 or higher)
- **npm**
- A **Groq API Key**

### 1. Clone the Repository

```bash
git clone <repository-url>
cd AI_Powered_Interactive_Portfolio
```

### 2. Set Up & Start the Backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=5000
LLM_API_KEY=your_groq_api_key_here
```

Start the backend server:

```bash
npm run dev
```

### 3. Set Up & Start the Frontend

In a new terminal window:

```bash
cd client
npm install
```

Create a `.env` file inside `client/`:

```env
VITE_API_URL=http://localhost:5000

# Optional Coding & Social Profile URLs
VITE_GITHUB_URL=https://github.com/your-username
VITE_LEETCODE_URL=https://leetcode.com/u/your-username
VITE_HACKERRANK_URL=https://www.hackerrank.com/profile/your-username
VITE_GEEKSFORGEEKS_URL=https://www.geeksforgeeks.org/user/your-username
VITE_LINKEDIN_URL=https://www.linkedin.com/in/your-username
VITE_X_URL=https://x.com/your-username
VITE_INSTAGRAM_URL=https://www.instagram.com/your-username
VITE_FACEBOOK_URL=https://www.facebook.com/your-username
```

Start the frontend app:

```bash
npm run dev
```

---

