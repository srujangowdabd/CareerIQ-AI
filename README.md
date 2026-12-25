# CareerIQ AI
### AI-Powered Career Intelligence and Recommendation Platform

CareerIQ AI is a web-based career intelligence platform designed to help students understand their skills, evaluate career readiness, discover suitable career paths, explore job opportunities, and follow structured learning roadmaps.

The platform combines an interactive React frontend with a Python FastAPI backend to provide a centralized career development experience.

---

## Overview

Choosing the right career path can be challenging for students. Many students struggle to identify their strengths, understand industry skill requirements, and determine what they need to learn to become job-ready.

CareerIQ AI addresses this challenge through skill-based career analysis, assessments, job matching, and personalized learning progress tracking.

## Key Features

### 1. Overview Dashboard
- Centralized career development dashboard.
- Displays career readiness and learning progress.
- Provides quick access to platform modules.

### 2. Student Profile Management
- Maintain personal and academic information.
- Add technical skills and proficiency levels.
- Save profile information.

### 3. Skill Assessments
- Take aptitude and technical assessments.
- Calculate assessment scores automatically.
- Review results and assessment history.

### 4. Career Analysis
- Evaluate student skills and career readiness.
- Identify existing strengths and skill gaps.
- Recommend suitable career paths based on skill requirements.

### 5. Job Matching
- Explore sample job opportunities.
- Compare student skills with job requirements.
- Filter opportunities by job type and experience.
- Save interesting job listings.

### 6. Personalized Learning Roadmap
- Follow structured career learning paths.
- Track completed learning activities.
- Monitor weekly learning progress.

---

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Styling | CSS |
| Backend | Python, FastAPI |
| API Communication | REST API, JSON |
| Frontend Build Tool | Vite |
| Data Processing | NumPy, Pandas |
| Machine Learning Library | Scikit-learn |
| Version Control | Git and GitHub |

## System Architecture

```text
             STUDENT
                |
                v
       REACT FRONTEND
                |
      +---------+----------+
      |         |          |
   Profile  Assessment  Career Analysis
      |         |          |
      +---------+----------+
                |
                v
          FASTAPI BACKEND
                |
      +---------+----------+
      |         |          |
   Profile   Assessment  Learning
   API       API         Progress API
                |
                v
       JSON API RESPONSES
                |
                v
         REACT FRONTEND
```

## Project Structure

```text
CareerIQ/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── CareerAnalysis.jsx
│   │   ├── JobMatching.jsx
│   │   ├── LearningRoadmap.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
└── .gitignore
```

## Installation and Setup

### Prerequisites

Install the following:

- Python 3.10 or later
- Node.js and npm
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the repository

```bash
git clone https://github.com/srujangowdabd/CareerIQ-AI.git
cd CareerIQ-AI
```

### Step 2: Set up the backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Install dependencies:

**Windows:**
```powershell
.\venv\Scripts\python.exe -m pip install -r requirements.txt
```

Start the backend server:

```powershell
.\venv\Scripts\python.exe -m uvicorn main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

### Step 3: Set up the frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

`http://localhost:5173`

---

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | Backend health check |
| POST | `/api/profile` | Save student profile |
| GET | `/api/profile/{student_name}` | Retrieve student profile |
| POST | `/api/assessment-results/{student_name}` | Save assessment result |
| GET | `/api/assessment-results/{student_name}` | Retrieve assessment history |
| POST | `/api/learning-progress/{student_name}` | Save learning progress |
| GET | `/api/learning-progress/{student_name}` | Retrieve learning progress |
| POST | `/api/career-analysis` | Analyse skills and recommend careers |

---

## Career Analysis Methodology

The current career analysis module uses a rule-based skill matching approach.

1. Student skills and proficiency levels are collected.
2. Skill proficiency levels are converted into numerical scores.
3. Overall career readiness is calculated.
4. Strengths and improvement areas are identified.
5. Student skills are compared against predefined career requirements.
6. Career recommendations are ranked according to skill match percentage.

**Note:** The current implementation uses rule-based recommendations. A trained machine learning prediction model is not yet integrated.

## Current Implementation Notes

- Student profile and assessment information are stored in browser local storage and can also be submitted to the backend.
- Backend profile, assessment and learning progress storage currently uses in-memory Python data structures. Backend records reset when the server restarts.
- Job listings are demonstration/sample listings, not a live job-market feed.
- The project is designed as an extensible foundation for future AI-based career intelligence features.

## Future Enhancements

- Integration of a trained machine learning career prediction model.
- Database integration using MongoDB or PostgreSQL.
- Real-time job listings through external job APIs.
- AI-powered resume analysis.
- Automated skill gap analysis.
- Personalized course recommendations.
- Student authentication and secure account management.
- Persistent learning progress and assessment analytics.

## Project Goals

CareerIQ AI aims to make career planning more accessible, structured, and data-driven by helping students understand their current capabilities and plan their professional development.

## Author

**Srujan Gowda**

GitHub: https://github.com/srujangowdabd

---

*CareerIQ AI — Understand Your Skills. Discover Your Path. Build Your Future.*
