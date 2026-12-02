# AI Krishi Mitra — Architecture & Phase Roadmap

## Service Boundaries

1. **React Frontend (`:5173`)**: Communicates exclusively with the Spring Boot backend over REST (`VITE_API_BASE_URL`).
2. **Spring Boot Main Backend (`:8080`)**: Owns authentication, MongoDB persistence, file handling, confidence gating, knowledge base enrichment, and server-side Gemini API calls.
3. **Python FastAPI AI Service (`:8000`)**: Internal vision microservice responsible solely for CNN crop leaf disease inference.
4. **MongoDB (`:27017`)**: Stores users, verified disease knowledge, detection reports, chat sessions, chat messages, crops, and community posts.

## Safety Principles

- No fake predictions or fabricated confidence scores.
- Predictions below the confidence threshold are flagged as uncertain and recommend agricultural expert verification.
- Gemini API keys remain strictly server-side inside Spring Boot.
