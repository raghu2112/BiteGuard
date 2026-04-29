# BiteGuard – Intelligent Food Decision System 🛡️🥗

BiteGuard is an AI-driven behavioral nutrition assistant designed to help users make better food choices in real-time. Unlike static calorie trackers, BiteGuard uses context, routine, and past behavior to nudge users toward healthier decisions.

## 🚀 Key Features
- **Contextual Recommendation Engine**: Suggests meals based on time of day, user goals (Weight Loss, Muscle Gain), and current location.
- **Behavioral Intelligence**: Detects anti-patterns like frequent late-night snacking or meal skipping and provides smart nudges.
- **Premium Dashboard**: A glassmorphic, mobile-responsive UI built with React + Tailwind CSS.
- **Cloud Run Optimized**: Containerized with a multi-stage Docker build for seamless deployment to Google Cloud.

## 🏗️ Architecture (Clean & Modular)
- **Frontend**: React 18 + TypeScript + Vite + Framer Motion.
- **Backend**: FastAPI (Python) serving both REST API and static frontend.
- **Database**: Google Cloud Firestore.
- **Auth**: Firebase Google Sign-In.
- **Deployment**: Single container on Google Cloud Run.

## ⚙️ Setup & Deployment

### Prerequisites
- Node.js 20+
- Python 3.11+
- Google Cloud Project with Cloud Run & Firestore enabled.

### Local Development
1. **Clone the repo**:
   ```bash
   git clone <repo-url>
   cd BiteGuard
   ```
2. **Backend Setup**:
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload --port 8080
   ```
3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### ☁️ Cloud Run Deployment (The Hackathon Goal)
1. **Build the container**:
   ```bash
   docker build -t gcr.io/[PROJECT_ID]/biteguard .
   ```
2. **Push to Artifact Registry**:
   ```bash
   docker push gcr.io/[PROJECT_ID]/biteguard
   ```
3. **Deploy to Cloud Run**:
   ```bash
   gcloud run deploy biteguard \
     --image gcr.io/[PROJECT_ID]/biteguard \
     --platform managed \
     --allow-unauthenticated \
     --port 8080
   ```

## 🧪 Testing
- Backend unit tests for recommendation logic:
  ```bash
  pytest backend/tests/
  ```

## 🏆 Engineering Excellence
- **Security**: JWT-based authentication using Firebase and Pydantic schema validation.
- **Efficiency**: Multi-stage Docker optimization and async FastAPI services.
- **Accessibility**: Semantic HTML and high-contrast Emerald theme.
