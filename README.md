# Privacy-Preserving News Classification System

A full-stack web application that classifies text using a startup-loaded DistilBERT model served through FastAPI and consumed by a React + Vite frontend.

## Features

- DistilBERT-based classifier loaded once at backend startup
- FastAPI `POST /predict` inference endpoint
- Input cleaning, tokenization, truncation, padding, and softmax confidence output
- React + Tailwind frontend with dark/light mode, demo examples, loader, and probability bars
- Privacy-oriented workflow: input is processed in-memory and not persisted by the API
- Mobile-friendly interface with static model information and confusion-matrix visualization

## Project Structure

```text
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── InputBox.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ResultCard.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.cjs
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/
│   ├── main.py
│   ├── model_loader.py
│   ├── requirements.txt
│   └── utils.py
└── README.md
```

## Backend Notes

- Base model: `distilbert-base-uncased`
- Classification labels: `World`, `Sports`, `Business`, `Sci/Tech`
- The backend creates a sequence classification head automatically
- On startup, the server runs a tiny in-code bootstrap fine-tuning pass so the classification head is usable without a manually saved model file
- The model is loaded once during FastAPI lifespan startup, not per request

## API

### `POST /predict`

Request body:

```json
{
  "text": "Apple announced a new chip for on-device AI inference.",
  "dataset_type": "ag_news"
}
```

Response body:

```json
{
  "label": "Sci/Tech",
  "confidence": 0.9123,
  "probabilities": [0.0121, 0.0234, 0.0522, 0.9123],
  "class_probabilities": [
    { "label": "World", "probability": 0.0121 },
    { "label": "Sports", "probability": 0.0234 },
    { "label": "Business", "probability": 0.0522 },
    { "label": "Sci/Tech", "probability": 0.9123 }
  ],
  "cleaned_text": "apple announced a new chip for on-device ai inference."
}
```

## Run Locally

### 1. Start the backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API will run at `http://127.0.0.1:8000`.

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The UI will run at `http://127.0.0.1:5173`.

### 3. Build for production

```bash
cd frontend
npm run build
```

## Deploy Publicly

### Frontend on Vercel

1. Push this repository to GitHub.
2. Import the repo into Vercel.
3. Set the Vercel project root directory to `frontend`.
4. Add an environment variable:

```text
VITE_API_BASE_URL=https://your-render-service.onrender.com
```

5. Deploy and use the generated Vercel URL as your public app link.

### Backend on Render

1. Push this repository to GitHub.
2. In Render, create a new Web Service from the repo.
3. Render can use the included [`render.yaml`](./render.yaml), or configure manually with:
   - Root directory: `backend`
   - Build command: `pip install -r requirements.txt`
   - Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Set `ALLOWED_ORIGINS` to your Vercel app URL after the frontend is created.
5. Deploy and copy the public Render URL into `VITE_API_BASE_URL` on Vercel.

### Production Notes

- The backend will try to load `distilbert-base-uncased` first.
- If model download is unavailable, it falls back to a lightweight local DistilBERT configuration so the service still starts.
- The `/health` endpoint returns both API status and the current model source.

## Implementation Details

- Text is normalized to lowercase and stripped of URL noise
- Tokenization uses `truncation=True`, `padding=True`, and `max_length=128`
- Inputs above 500 words are rejected
- Empty inputs return a `400` error
- CORS is enabled for the local Vite frontend

## Suggested Improvements

- Replace the bootstrap examples with a real AG News or IMDB subset during startup for stronger accuracy
- Add request logging controls, auth, and rate limiting for production usage
- Persist evaluation reports and visualize real confusion matrices from held-out validation data
