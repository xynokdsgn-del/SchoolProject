# Test Generator Web App

A lightweight fullstack web app that generates serious school-level tests for students in grades 5-11 using the OpenAI API.

## Step-by-Step Plan

1. Set up a minimal monorepo with separate `frontend` and `backend` apps.
2. Build the Express backend with validation, rate limiting, compression, OpenAI integration, retries, timeout handling, and Nodemailer email sending.
3. Build the React frontend with a responsive dark glass UI, accessible form controls, lazy-loaded screens, test flow, and results review.
4. Add a lightweight loading overlay with a pure-JS mini-game that runs while the test is generating.
5. Connect frontend and backend using simple fetch helpers and environment variables.
6. Document local setup and deployment for Vercel and Render or Railway.

## Project Structure

```text
frontend/
  src/
    components/
    lib/
    pages/
    App.jsx
backend/
  routes/
  controllers/
  services/
  utils/
  server.js
```

## Features

- Start screen with validation for full name, grade, question count, and topic
- `POST /generate` endpoint with OpenAI calls, timeout, retry, and JSON response validation
- One-question-at-a-time test flow with progress bar and disabled next button until an answer is selected
- Results screen with score, percentage, and mistake review
- `POST /send-email` endpoint with email validation and Nodemailer delivery
- Always-visible back-to-home button during the test and results flow
- Animated dark glassmorphism UI with lightweight moving background
- Loading spinner and mini-game during question generation
- Basic accessibility support with semantic form controls, keyboard-friendly radios, and visible focus states

## Installation

```bash
npm install
```

## Run Locally

1. Copy `.env.example` to `.env`.
2. Fill in your OpenAI and email credentials.
3. Start both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:3001`

## Build For Production

```bash
npm run build
```

To run the backend in production:

```bash
npm start
```

## Environment Variables

Example `.env`:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-5
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password_or_app_password
EMAIL_FROM=Test Generator <your_email@example.com>
FRONTEND_URL=http://localhost:5173
VITE_API_BASE_URL=http://localhost:3001
```

## Deployment

### Frontend on Vercel

1. Import the repository into Vercel.
2. Set the root directory to `frontend`.
3. Add `VITE_API_BASE_URL` with your deployed backend URL.
4. Build command: `npm run build`
5. Output directory: `dist`

### Backend on Render

1. Create a new Web Service from the repository.
2. Set the root directory to `backend`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from the `.env` example.
6. Set `FRONTEND_URL` to your Vercel frontend domain.

### Backend on Railway

1. Create a new project from the repository.
2. Set the service root to `backend`.
3. Add the environment variables from the `.env` example.
4. Set the start command to `npm start`.
5. Set `FRONTEND_URL` to your deployed frontend URL.

## Notes

- For Gmail, use an app password instead of your normal password if 2-factor authentication is enabled.
- Keep the OpenAI API key only on the backend. The frontend never uses it directly.
- The backend returns friendly messages if generation or email sending fails.
