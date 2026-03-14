# 0xLab — Learn. Exploit. Master.

A production-grade cybersecurity training platform where users can practice real-world web vulnerabilities in isolated Docker environments.

## 🚀 Features

- **CTF-Style Labs** — Practice SQL Injection, XSS, CSRF, File Upload, Command Injection
- **Docker Isolated Environments** — Each lab runs in its own container
- **Flag Submission System** — SHA256 hashed flags with rate limiting
- **Gamification** — Points, leaderboard, achievements, hints
- **Admin Panel** — Create, edit, delete labs and manage users
- **Authentication** — Supabase Auth with protected routes

## 🛠 Tech Stack

- **Frontend** — Next.js 15 (App Router), React, Tailwind CSS, shadcn/ui
- **Backend** — Next.js API Routes, Supabase
- **Database** — PostgreSQL (Supabase)
- **Auth** — Supabase Auth
- **Labs** — Docker, PHP, MySQL

## 📦 Installation

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Supabase account

### Setup

1. Clone the repository
```bash
git clone https://github.com/yourusername/0xlab.git
cd 0xlab
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
```bash
cp .env.example .env.local
```

Fill in your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

4. Run database migrations in Supabase SQL Editor (see `/supabase` folder)

5. Start the development server
```bash
npm run dev
```

6. Start Docker labs
```bash
cd labs/sql-injection && docker-compose up -d
cd labs/xss && docker-compose up -d
cd labs/csrf && docker-compose up -d
cd labs/file-upload && docker-compose up -d
cd labs/command-injection && docker-compose up -d
```

## 🔬 Lab Categories

| Category | Port | Difficulty |
|----------|------|------------|
| SQL Injection | 8081 | Easy |
| XSS | 8082 | Easy |
| CSRF | 8083 | Medium |
| File Upload | 8084 | Medium |
| Command Injection | 8085 | Hard |

## 🗄 Project Structure
```
0xlab/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel
│   ├── api/               # API routes
│   ├── dashboard/         # User dashboard
│   ├── labs/              # Labs pages
│   ├── leaderboard/       # Leaderboard
│   └── profile/           # User profiles
├── components/            # React components
│   └── landing/           # Landing page components
├── labs/                  # Docker vulnerability labs
│   ├── sql-injection/
│   ├── xss/
│   ├── csrf/
│   ├── file-upload/
│   └── command-injection/
├── lib/                   # Supabase clients
└── types/                 # TypeScript types
```

## 🔐 Security

- SHA256 hashed flags
- Rate limiting on flag submissions (5 attempts per minute)
- Row Level Security (RLS) on all database tables
- Protected routes via middleware
- Admin role verification

## 📝 License

MIT License — feel free to use for educational purposes.

## 👤 Author

Built with ❤️ for the security community.
