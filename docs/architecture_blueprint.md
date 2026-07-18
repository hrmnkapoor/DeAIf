# DeAIf — AI Based Deaf Interpretation System
## Software Design & Architecture Blueprint (v1.0)

**Scope for this phase:** Indian Sign Language (ISL) → Text & Speech, real-time, via webcam.
*(Text/Speech → ISL is planned as a later phase and is included here only at a high level so the architecture doesn't need to be redesigned later.)*

---

## 1. Project Vision

DeAIf aims to reduce the communication gap between the Deaf/Hard-of-Hearing community and hearing individuals by using AI to interpret Indian Sign Language in real time — no human interpreter required.

The long-term vision is a two-way communication bridge:
- A Deaf person signs → DeAIf converts it to text/speech for a hearing person.
- A hearing person speaks/types → DeAIf converts it to sign language (avatar/video) for a Deaf person.

This document defines the architecture for **Phase 1**: Sign → Text/Speech, built so that Phase 2 (Text/Speech → Sign) can be added without reworking the core system.

---

## 2. Objectives

1. Recognize ISL hand gestures (alphabet, numbers, and a core vocabulary of common words) from a live webcam feed.
2. Convert recognized signs into grammatically readable text.
3. Convert that text into spoken audio (Text-to-Speech).
4. Provide a clean, accessible, low-latency web interface usable by non-technical people.
5. Build the system in a modular way so new signs, languages, or features can be added without rewriting the core.
6. Keep the system portfolio/internship-ready: clean code, documentation, tests, and a deployable demo.

---

## 3. Core Features (Phase 1)

| Feature | Description |
|---|---|
| Live webcam capture | Capture video frames from the user's browser |
| Hand/pose landmark extraction | Detect hand and upper-body key points per frame |
| Sign recognition (ML model) | Classify a sequence of landmarks into a known ISL sign |
| Real-time text output | Display recognized words/letters as a running transcript |
| Text-to-Speech | Speak the recognized transcript aloud |
| Session transcript | Let the user view/download the conversation as text |
| Confidence indicator | Show how confident the model is in each prediction (important for trust/UX) |
| Basic user accounts (optional, later) | Save history, preferences |

**Deliberately excluded from Phase 1** (to keep scope realistic):
- Full continuous-sentence grammar translation (open research problem)
- Multi-person simultaneous signing
- Regional ISL dialect variation handling

---

## 4. User Roles

| Role | Description | Access |
|---|---|---|
| **Guest User** | Anyone using the demo without an account | Use core translation feature, no history saved |
| **Registered User** | Signed-up user | Saved transcript history, preferences (voice type, text size) |
| **Admin** | Project maintainer (you) | Manage vocabulary/model versions, view usage analytics, moderate feedback |

*(Keeping roles simple in Phase 1 — Guest + Admin only. Registered User can be Phase 2, once auth is needed.)*

---

## 5. Functional Requirements

**FR1.** The system shall access the user's webcam with explicit permission.
**FR2.** The system shall extract hand and body landmarks from each video frame in real time.
**FR3.** The system shall classify a sequence of landmarks into one of a known set of ISL signs.
**FR4.** The system shall display recognized signs as text within an acceptable delay (target: under 1 second).
**FR5.** The system shall convert displayed text into audible speech on demand or automatically.
**FR6.** The system shall allow the user to clear, copy, or download the session transcript.
**FR7.** The system shall show a visual confidence/accuracy indicator for each prediction.
**FR8.** The system shall gracefully handle "unknown gesture" (i.e., not force a wrong guess).
**FR9.** The admin shall be able to view which signs are most/least accurately recognized (for future retraining).

---

## 6. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Performance** | End-to-end latency (frame capture → text output) under ~1 second on a standard laptop webcam |
| **Scalability** | Backend should support multiple concurrent users without redesign (stateless API + WebSocket sessions) |
| **Reliability** | Model should indicate uncertainty rather than silently fail |
| **Usability** | Interface usable by non-technical users, including those unfamiliar with sign language |
| **Accessibility** | High-contrast UI option, large-text mode, screen-reader-friendly non-video sections |
| **Portability** | Runs in any modern browser (Chrome, Edge, Firefox); no app install required |
| **Maintainability** | Modular codebase; ML model swappable without touching frontend/backend logic |
| **Security & Privacy** | Video frames processed only for inference; not stored by default; clear privacy notice |
| **Cost-efficiency** | Should be deployable on free/low-cost tiers for demo purposes (important for a student project) |

---

## 7. Technology Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | **React** (Vite) | Fast dev experience, huge ecosystem, strong webcam/media support |
| Styling/UI | **Tailwind CSS** | Rapid, consistent, professional-looking UI without custom CSS overhead |
| Real-time comms | **WebSockets** (via FastAPI) | Needed for continuous frame-by-frame streaming; HTTP polling is too slow |
| Backend/API | **Python + FastAPI** | Python is required anyway for ML; FastAPI is fast, modern, auto-generates API docs |
| Landmark extraction | **MediaPipe Holistic/Hands** | Industry-standard, runs fast, free, extracts hand+pose keypoints without needing our own detector |
| ML Model | **PyTorch** (LSTM/Transformer-based classifier on landmark sequences) | Lightweight, trains well on smaller datasets — a good fit for limited ISL data |
| Text-to-Speech | **Web Speech API** (browser-native) for MVP; upgradeable to **Coqui TTS** or cloud TTS later | Free, zero-latency, no server cost, good enough quality for MVP |
| Database | **PostgreSQL** | Reliable, relational, free-tier friendly (e.g., via Supabase/Render) |
| Auth (Phase 2) | **JWT-based auth** via FastAPI | Standard, stateless, scalable |
| Containerization | **Docker** | Consistent environment for dev/demo/deployment |
| Deployment | **Frontend: Vercel/Netlify. Backend: Render/Railway** | Free/cheap tiers, good for student projects |
| Version control | **Git + GitHub** | Required for portfolio visibility |

---

## 8. AI Models — Pipeline Design

We do **not** feed raw video into a deep network directly (too slow, needs huge datasets). Instead we use a two-stage pipeline:

**Stage 1 — Landmark Extraction (no training needed)**
- MediaPipe Holistic extracts ~75-150 (x, y, z) keypoints per frame: both hands, shoulders, elbows, and face reference points.
- Output: a small numeric vector per frame instead of a full image.

**Stage 2 — Sign Classification (this is what we train)**
- Input: a short sequence of landmark vectors (e.g., 30 frames ≈ 1 second of signing).
- Model: an **LSTM** (or small Transformer encoder) that learns the *motion pattern* of a sign, not just a static pose — important because many ISL signs involve movement.
- Output: a probability distribution over the known vocabulary (e.g., "hello," "thank you," "A," "B," "1"...) plus a "no confident match" fallback class.

**Why this approach:**
- Works with far less training data than raw-video deep learning.
- Runs in real time on a normal laptop CPU (important since we won't have GPU servers for a student demo).
- Modular: we can expand vocabulary later by adding training samples, without redesigning the pipeline.

**Dataset:** Start with the **INCLUDE dataset** (ISL, AI4Bharat/IIIT-Bangalore) for a core vocabulary; supplement with our own recorded samples for signs not covered.

---

## 9. System Architecture (High-Level)

```
┌─────────────────────────────────────────────────────────────────┐
│                         BROWSER (Client)                        │
│  ┌───────────────┐   ┌──────────────────┐   ┌────────────────┐  │
│  │ Webcam Capture│ → │ MediaPipe (JS)   │ → │ WebSocket Client│  │
│  │  (React)      │   │ Landmark extract │   │ sends landmarks │  │
│  └───────────────┘   └──────────────────┘   └───────┬────────┘  │
│                                                       │           │
│  ┌───────────────────────────────────────────────────▼────────┐  │
│  │  Live Transcript UI  ←  Text-to-Speech (Web Speech API)     │  │
│  └──────────────────────────────────────────────────────────────┘ │
└──────────────────────────────┬─────────────────────────────────┘
                                │ WebSocket (landmark sequences)
┌──────────────────────────────▼─────────────────────────────────┐
│                          BACKEND (FastAPI)                       │
│  ┌────────────────┐   ┌───────────────────┐  ┌────────────────┐ │
│  │ WebSocket Layer│ → │ Inference Service │ → │ Response Layer │ │
│  │ (session mgmt) │   │ (loads PyTorch    │   │ (predicted     │ │
│  │                │   │  model, predicts) │   │  text + conf.) │ │
│  └────────────────┘   └───────────────────┘  └────────────────┘ │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │      REST API Layer (auth, history, admin, feedback)        │ │
│  └───────────────────────────┬──────────────────────────────────┘│
└──────────────────────────────┼──────────────────────────────────┘
                                │
                     ┌──────────▼──────────┐
                     │   PostgreSQL DB     │
                     │ (users, transcripts,│
                     │  feedback, vocab)   │
                     └─────────────────────┘
```

**Key design decision:** Landmark extraction happens **in the browser** (MediaPipe has a JS/WASM version), not on the server. This means we send small numeric arrays over the network instead of video frames — much faster, more private (raw video never leaves the user's device), and cheaper to host.

---

## 10. Folder Structure

```
deaif/
├── frontend/                      # React application
│   ├── src/
│   │   ├── components/            # Reusable UI pieces (Webcam, Transcript, ConfidenceBar...)
│   │   ├── pages/                 # Route-level pages (Home, Translate, History, About)
│   │   ├── hooks/                 # Custom hooks (useWebcam, useWebSocket, useMediaPipe)
│   │   ├── services/              # API/WebSocket client wrappers
│   │   ├── context/                # Global state (auth, settings)
│   │   ├── utils/                 # Helpers (formatting, constants)
│   │   ├── styles/                # Tailwind config, global styles
│   │   └── App.jsx
│   ├── public/
│   └── package.json
│
├── backend/                        # FastAPI application
│   ├── app/
│   │   ├── api/                    # REST route definitions
│   │   │   ├── auth.py
│   │   │   ├── transcripts.py
│   │   │   └── admin.py
│   │   ├── websocket/               # WebSocket connection + session handling
│   │   │   └── sign_stream.py
│   │   ├── ml/                     # ML inference logic (separate from web logic)
│   │   │   ├── model_loader.py
│   │   │   ├── inference.py
│   │   │   └── preprocessing.py
│   │   ├── models/                 # DB models (SQLAlchemy)
│   │   ├── schemas/                # Pydantic request/response schemas
│   │   ├── services/               # Business logic layer
│   │   ├── core/                   # Config, security, settings
│   │   └── main.py                 # App entrypoint
│   ├── tests/
│   └── requirements.txt
│
├── ml_training/                     # Separate from the running app — training pipeline
│   ├── data/                        # Raw + processed datasets (not committed to git)
│   ├── notebooks/                   # Experimentation
│   ├── scripts/
│   │   ├── extract_landmarks.py
│   │   ├── train_model.py
│   │   └── evaluate_model.py
│   └── saved_models/
│
├── docs/                            # This blueprint, API docs, diagrams
├── docker-compose.yml
├── .env.example
└── README.md
```

**Why separate `ml_training/` from `backend/`:** Training a model is a completely different workflow (experimentation, GPUs, notebooks) from running one in production (fast, stable, served via API). Mixing them makes both harder to maintain — this separation is standard industry practice.

---

## 11. Database Design

**Phase 1 tables (minimal — guest-first design):**

**`users`**
| Column | Type | Notes |
|---|---|---|
| id | UUID (PK) | |
| email | string, unique | nullable until Phase 2 auth |
| created_at | timestamp | |
| preferences | JSONB | text size, voice type, etc. |

**`transcripts`**
| Column | Type | Notes |
|---|---|---|
| id | UUID (PK) | |
| user_id | UUID (FK → users, nullable) | null for guest sessions |
| session_id | UUID | groups messages in one live session |
| content | text | full transcript text |
| created_at | timestamp | |

**`sign_predictions`** *(for model improvement tracking)*
| Column | Type | Notes |
|---|---|---|
| id | UUID (PK) | |
| session_id | UUID | |
| predicted_label | string | e.g., "hello" |
| confidence | float | |
| user_feedback | enum('correct','incorrect','unsure'), nullable | optional user correction |
| created_at | timestamp | |

**`vocabulary`** *(admin-managed list of supported signs)*
| Column | Type | Notes |
|---|---|---|
| id | UUID (PK) | |
| label | string | e.g., "thank_you" |
| category | enum('alphabet','number','word','phrase') | |
| sample_count | int | how many training samples exist |
| active | boolean | whether currently supported live |

---

## 12. API Structure

**REST Endpoints**

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check (for deployment monitoring) |
| GET | `/api/vocabulary` | List currently supported signs (shown in UI as "signs I know") |
| POST | `/api/transcripts` | Save a completed session transcript |
| GET | `/api/transcripts/{user_id}` | Fetch a user's saved transcript history |
| POST | `/api/feedback` | Submit correction feedback on a prediction |
| POST | `/api/auth/register` *(Phase 2)* | Create account |
| POST | `/api/auth/login` *(Phase 2)* | Login, issue JWT |
| GET | `/api/admin/stats` *(admin only)* | Model accuracy stats per sign |

**WebSocket Endpoint**

| Endpoint | Purpose |
|---|---|
| `/ws/sign-stream` | Client streams landmark-vector sequences; server streams back `{ predicted_text, confidence }` in real time |

**Why REST + WebSocket together (not one or the other):** WebSocket is only used for the continuous, latency-sensitive sign-stream. Everything else (saving history, fetching vocabulary, auth) is occasional and fits naturally into simple REST calls — mixing the two appropriately, rather than forcing everything through one protocol, is standard practice.

---

## 13. Frontend Pages

| Page | Purpose |
|---|---|
| **Home/Landing** | Explain what DeAIf does, call-to-action to start translating |
| **Translate (core page)** | Webcam view, live transcript panel, confidence indicator, TTS playback controls |
| **History** | List of past saved transcripts (registered users) |
| **About/How It Works** | Explains the technology in plain language — good for portfolio reviewers |
| **Admin Dashboard** *(Phase 2)* | Vocabulary management, accuracy stats, feedback review |
| **Settings** | Text size, voice choice, high-contrast mode |

---

## 14. Backend Modules

| Module | Responsibility |
|---|---|
| `api/` | Handles standard HTTP requests (CRUD, auth) |
| `websocket/` | Manages live sign-stream sessions, one connection per active user |
| `ml/` | Loads the trained model once at startup, runs inference, keeps ML logic isolated from web-framework code |
| `models/` & `schemas/` | Define database tables and request/response validation |
| `services/` | Business logic (e.g., "save transcript" logic lives here, not directly in the route handler) |
| `core/` | Configuration, environment variables, security utilities |

**Why isolate `ml/` this way:** If we later swap the model (better architecture, more vocabulary, even a different framework), only this module changes — the API and frontend don't need to know or care how predictions are made internally.

---

## 15. Development Roadmap

| Phase | Milestone | Outcome |
|---|---|---|
| **Phase 0** | Architecture & setup *(this document + repo scaffolding)* | Agreed design, empty-but-structured project |
| **Phase 1** | Data pipeline | Webcam → MediaPipe landmark extraction working, sample data collected |
| **Phase 2** | Model training | Trained classifier on ISL vocabulary (alphabet + starter word set) |
| **Phase 3** | Real-time backend integration | WebSocket streaming predictions from webcam to text, end-to-end |
| **Phase 4** | Text-to-Speech | Spoken output from recognized text |
| **Phase 5** | Frontend polish | Full UI/UX pass, accessibility features, confidence indicators |
| **Phase 6** | Transcript & history | Database-backed session saving |
| **Phase 7** | Text/Speech → ISL *(Phase 2 of the product)* | Reverse-direction translation (avatar or video playback of signs) |
| **Phase 8** | Testing & hardening | Unit/integration tests, error handling, edge cases |
| **Phase 9** | Deployment | Dockerized, deployed to free/low-cost hosting, demo-ready |
| **Phase 10** | Documentation & presentation | README, architecture diagrams, demo video — portfolio/interview ready |

---

## 16. Summary of Key Design Decisions

| Decision | Choice | Reason |
|---|---|---|
| Landmark extraction location | Browser (client-side) | Faster, more private, cheaper to run |
| ML approach | Landmarks + LSTM, not raw video CNN | Works with limited ISL data, runs on CPU |
| Real-time transport | WebSocket | Required for continuous low-latency streaming |
| Backend language | Python (FastAPI) | Shared language with ML pipeline, avoids cross-language friction |
| Scope of Phase 1 | Isolated signs, not full sentences | Realistic, achievable, still impressive for a portfolio |
| Storage of video | Not stored by default | Privacy-first, reduces cost and legal risk |

---

*Next step: review this blueprint, request any changes, and approve it — then we begin Phase 0 (repository scaffolding) with actual code.*
