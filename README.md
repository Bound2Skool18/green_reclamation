# 🌱 Green Reclamation — AI Terraforming Assistant  
**John Deere x The Last of Us** | AI + Data Visualization + Sustainability  

---

## 🧭 Overview
Green Reclamation is a simulation and dashboard project inspired by John Deere’s sustainability vision and the post-collapse world of *The Last of Us*.  
An AI model analyzes soil, rainfall, temperature, vegetation, and water availability to recommend replanting, irrigation, and soil-recovery strategies.

---

## 🧠 Key Features
- **AI Simulation (Python + Pandas)** — Generates virtual farmland data and recovery predictions.  
- **Interactive Dashboard (React + TypeScript)** — Visualizes the AI results with color-coded tables and Recharts.  
- **Containerized Deployment (Docker Compose)** — Runs both backend and frontend in lightweight containers.  

---

## ⚙️ Tech Stack
| Layer | Tools |
|:--|:--|
| Languages | Python · TypeScript · JavaScript · YAML |
| Libraries | Pandas · NumPy · Recharts · PapaParse |
| DevOps | Docker · Docker Compose · Git · GitHub |

---

## 🧩 Architecture

```
Python AI → Generates simulation.csv → React Dashboard visualizes → Docker Compose links services
```

---

## 🚀 Setup & Run

### 1. Clone
```bash
git clone https://github.com/bjuwan/green-reclamation.git
cd green-reclamation
```

### 2. Run with Docker
```bash
docker compose up --build
```

### 3. Access
- **Backend**: Python AI simulation (creates `data/simulation.csv`)
- **Frontend**: React dashboard → http://localhost:5173

---

## 📋 Prerequisites
- Docker & Docker Compose
- Git

---

## 📁 Project Structure
```
green-reclamation/
├── main.py              # Python AI simulation
├── data/                # Generated CSV output
├── docker-compose.yml   # Container orchestration
├── frontend/            # React dashboard
└── README.md
```