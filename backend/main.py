
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="CareerIQ AI API",
    description="Career intelligence and recommendation backend",
    version="1.0.0"
)

# Allow communication with React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Skill level scores
LEVEL_SCORES = {
    "beginner": 35,
    "intermediate": 60,
    "advanced": 82,
    "expert": 95
}

# Career requirements
CAREER_ROLES = {
    "Machine Learning Engineer": [
        "python", "machine learning", "statistics",
        "data structures", "deep learning"
    ],
    "Data Scientist": [
        "python", "statistics", "sql",
        "machine learning", "data visualization"
    ],
    "AI Engineer": [
        "python", "machine learning",
        "deep learning", "apis", "sql"
    ],
    "Data Analyst": [
        "sql", "python", "excel",
        "data visualization", "statistics"
    ],
    "Python Developer": [
        "python", "sql", "apis",
        "data structures", "git"
    ]
}


class StudentProfile(BaseModel):
    name: str = "Student"
    skills: dict[str, str] = Field(default_factory=dict)

class AssessmentResult(BaseModel):
    id: int
    title: str
    score: int
    correct: int
    total: int
    date: str


# Temporary backend storage for the demo
student_profiles = {}
assessment_results = {}


@app.post("/api/profile")
def save_profile(profile: dict):
    student_name = profile.get("name", "Student")
    student_profiles[student_name] = profile

    return {
        "message": "Profile saved successfully",
        "profile": profile
    }


@app.get("/api/profile/{student_name}")
def get_profile(student_name: str):
    return student_profiles.get(
        student_name,
        {"message": "Profile not found"}
    )


@app.post("/api/assessment-results/{student_name}")
def save_assessment(
    student_name: str,
    result: AssessmentResult
):
    if student_name not in assessment_results:
        assessment_results[student_name] = []

    assessment_results[student_name].insert(0, result.model_dump())
    assessment_results[student_name] = assessment_results[student_name][:10]

    return {
        "message": "Assessment result saved successfully",
        "result": result
    }


@app.get("/api/assessment-results/{student_name}")
def get_assessments(student_name: str):
    return assessment_results.get(student_name, [])



@app.get("/")
def home():
    return {
        "message": "Welcome to CareerIQ AI Backend!",
        "status": "Running successfully"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "application": "CareerIQ AI"
    }

# Learning roadmap progress storage
learning_progress = {}


@app.post("/api/learning-progress/{student_name}")
def save_learning_progress(student_name: str, data: dict):
    learning_progress[student_name] = data

    return {
        "message": "Learning progress saved successfully",
        "progress": data
    }


@app.get("/api/learning-progress/{student_name}")
def get_learning_progress(student_name: str):
    return learning_progress.get(
        student_name,
        {
            "career": "Machine Learning Engineer",
            "completed": {}
        }
    )



@app.post("/api/career-analysis")
def career_analysis(student: StudentProfile):

    # Convert submitted skills into a consistent format
    student_skills = {
        skill.strip().lower(): level.strip().lower()
        for skill, level in student.skills.items()
    }

    # Calculate skill scores
    skill_scores = {
        skill: LEVEL_SCORES.get(level, 35)
        for skill, level in student_skills.items()
    }

    # Calculate overall readiness
    readiness = (
        round(sum(skill_scores.values()) / len(skill_scores))
        if skill_scores else 0
    )

    # Identify strengths and skills to improve
    strengths = [
        skill for skill, score in skill_scores.items()
        if score >= 60
    ]

    improvement_areas = [
        skill for skill, score in skill_scores.items()
        if score < 60
    ]

    # Recommend suitable careers
    recommendations = []

    for role, required_skills in CAREER_ROLES.items():

        matched_skills = [
            skill for skill in required_skills
            if skill in student_skills
        ]

        missing_skills = [
            skill for skill in required_skills
            if skill not in student_skills
        ]

        match_percentage = round(
            len(matched_skills) / len(required_skills) * 100
        )

        recommendations.append({
            "career": role,
            "match_percentage": match_percentage,
            "matched_skills": matched_skills,
            "missing_skills": missing_skills
        })

    recommendations.sort(
        key=lambda item: item["match_percentage"],
        reverse=True
    )

    return {
        "student_name": student.name,
        "career_readiness": readiness,
        "total_skills": len(student_skills),
        "strengths": strengths,
        "improvement_areas": improvement_areas,
        "career_recommendations": recommendations,
        "method": "Rule-based skill matching"
    }
