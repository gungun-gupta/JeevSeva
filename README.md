# JeevSeva (formerly PetPal) 🐾

**A hyper-local, community-driven platform dedicated to rescuing, treating, and rehabilitating stray animals.**

JeevSeva is a full-stack Web Application built as a Major Project. It bridges the gap between compassionate citizens, active volunteers, and verified NGOs (like Gaushalas and animal shelters) to create a rapid-response network for animal emergencies.

## 🌟 A+ Tier Features

- **Live Emergency Network (Socket.io)**
  - Real-time event broadcasting: When a citizen reports an injured animal, nearby volunteers get instant, live toast notifications across the entire platform.
- **AI Triage Assistant**
  - Integrated smart keyword-based Chat Assistant that acts as a first responder, providing immediate first-aid instructions for bleeding, heatstroke, or poisoning before an ambulance arrives.
- **Dedicated GauSeva Module**
  - A specialized ecosystem for the protection of cows, including heavy-ambulance dispatch and finding nearby verified Gaushalas.
- **Premium User Interface**
  - Built with `framer-motion` for buttery smooth entrance animations, interactive hover-lifts, and glassmorphism styling.
  - State-of-the-art visual aesthetic matching modern "Tier 1" web standards.
- **Adoption & Directory Hubs**
  - Live filtering system for searching adoptable pets.
  - Interactive Leaflet-powered visual map directory for locating 24/7 emergency veterinary clinics and shelters.

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, Framer Motion, React Router DOM, React Hook Form, Zod.
- **Backend:** Node.js, Express.js, MongoDB + Mongoose, JSON Web Tokens (JWT), Socket.io (HTTP WebSockets).

## 🚀 How to Run Locally

### 1. Backend Server
```bash
cd backend
npm install
# Ensure you have a .env file with your PORT, MONGO_URI, and JWT_SECRET
npm run dev
```

### 2. Frontend Server
```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` and the backend on `http://localhost:5000`.
