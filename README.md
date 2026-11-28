# Agenda

A local personal calendar.

## Run locally

Use Python 3.12 and Node.js 24. In the first terminal, from the project root:

```sh
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

In a second terminal, from the project root:

```sh
cd frontend
npm install
npm run dev
```

Open [Agenda](http://localhost:5173). The page should show “API connected.” To check
the connection directly and through Vite:

```sh
curl -fsS http://127.0.0.1:8000/api/health
curl -fsS http://localhost:5173/api/health
```

Run `npm run build` in `frontend/` to type-check and build the frontend.
