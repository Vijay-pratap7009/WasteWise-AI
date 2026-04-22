# SmartWaste AI

AI-powered waste reporting, live tracking, and priority management.

## Architecture

```text
smart-waste-ai/
├── frontend/          Next.js 15 App Router + Tailwind CSS v4
├── backend/           FastAPI + SQLAlchemy + SQLite/PostgreSQL
├── docker-compose.yml Local development stack
└── .env.example       Environment variable template
```

## Quick Start

### Backend

```bash
cd smart-waste-ai/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend: `http://localhost:8000`

API docs: `http://localhost:8000/docs`

### Frontend

```bash
cd smart-waste-ai/frontend
npm install
npm run dev
```

Frontend: `http://localhost:3000`

### Docker Compose

```bash
cd smart-waste-ai
docker-compose up --build
```

Docker Compose runs PostgreSQL plus dev-mode frontend and backend containers.

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login user |
| GET | `/api/auth/me` | Yes | Get current user |
| GET | `/api/reports/` | No | List reports |
| POST | `/api/reports/` | Yes | Create image report |
| GET | `/api/reports/{id}` | No | Get one report |

## Source Layout

```text
backend/app/
├── api/
│   ├── router.py
│   └── routes/
├── core/
├── db/
├── models/
├── schemas/
└── services/

frontend/src/
├── app/
├── components/
│   ├── layout/
│   └── ui/
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── home/
│   └── upload/
└── lib/
```

## Validation

```bash
cd smart-waste-ai/backend
python3 -m compileall -q app
```

```bash
cd smart-waste-ai/frontend
npm run lint
npm run build
```

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `DATABASE_URL` | `sqlite:///./smart_waste.db` | Database connection |
| `JWT_SECRET` | local development secret | JWT signing key |
| `JWT_ALGORITHM` | `HS256` | JWT algorithm |
| `JWT_EXPIRE_MINUTES` | `1440` | Token expiry in minutes |
| `UPLOAD_DIR` | `uploads` | Image upload directory |
| `CORS_ORIGINS` | `http://localhost:3000,http://localhost:8000` | Allowed CORS origins |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Browser-facing backend URL |
