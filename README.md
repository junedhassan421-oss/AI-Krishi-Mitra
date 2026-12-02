# AI Krishi Mitra — Smart Crop Disease Detection & AI Farming Assistant

AI Krishi Mitra is a multilingual agricultural advisory platform designed to help farmers detect crop diseases from leaf images using a CNN model and receive grounded, accessible agricultural guidance in English and Hindi (with architecture prepared for Odia).

## Architecture Overview

- **Frontend (`frontend/`)**: React + Vite + TypeScript + Tailwind CSS + React Router + Axios + Lucide React
- **Main Backend (`backend/`)**: Java 21 + Spring Boot + Spring Security + Spring Data MongoDB + Actuator
- **AI Microservice (`ai-service/`)**: Python + FastAPI (dedicated CNN leaf image inference service)
- **Database**: MongoDB (via Docker Compose for local development)
- **Conversational AI (Upcoming Phase)**: Google Gemini API accessed strictly from Spring Boot

## Current Status: Phase 1 (Scaffolding & Initial Setup)

Phase 1 establishes:
1. Monorepo project structure (`frontend/`, `backend/`, `ai-service/`, `docs/`).
2. React + Vite + Tailwind initial landing screen.
3. Spring Boot skeleton with `GET /api/health` and `/actuator/health`.
4. Python FastAPI skeleton with `GET /health` (no fake CNN predictions).
5. Docker Compose setup for local MongoDB.

## Quick Setup

1. Copy `.env.example` to `.env` and update credentials.
2. Start MongoDB: `docker compose up -d`
3. Start Spring Boot backend (`backend/`), FastAPI service (`ai-service/`), and React frontend (`frontend/`).

See `docs/architecture-overview.md` for phase details.
