

import { useState } from "react";
import CareerAnalysis from "./CareerAnalysis";
import JobMatching from "./JobMatching";
import LearningRoadmap from "./LearningRoadmap";
import {
  UserRound,
  GraduationCap,
  Code2,
  Target,
  Save,
  Plus,
  Trash2,
  LayoutDashboard,
  ClipboardList,
  Sparkles,
  BriefcaseBusiness,
  BookOpen,
  Bell,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import "./App.css";

/* =====================================
   NAVIGATION
===================================== */

const navigation = [
  {
    section: "WORKSPACE",
    items: [
      { name: "Overview", icon: LayoutDashboard },
      { name: "My Profile", icon: UserRound },
      { name: "Assessments", icon: ClipboardList },
    ],
  },
  {
    section: "INTELLIGENCE",
    items: [
      { name: "Career Analysis", icon: Sparkles },
      { name: "Job Matching", icon: BriefcaseBusiness },
      { name: "Learning Roadmap", icon: BookOpen },
    ],
  },
];

const skills = [
  { name: "Python", score: 82, color: "#8175f5" },
  { name: "Machine Learning", score: 68, color: "#5a9cf5" },
  { name: "SQL", score: 75, color: "#31b9b0" },
  { name: "Communication", score: 61, color: "#e7a65b" },
];

const jobs = [
  { role: "Junior ML Engineer", company: "Technology & AI", match: 86 },
  { role: "Data Analyst", company: "Data & Analytics", match: 79 },
  { role: "Python Developer", company: "Software Engineering", match: 74 },
];

/* =====================================
   PROFILE DEFAULT DATA
===================================== */

const defaultProfile = {
  name: "Srujan Gowda",
  email: "",
  phone: "",
  location: "",
  university: "",
  degree: "B.Tech",
  specialization: "Artificial Intelligence & Machine Learning",
  graduationYear: "",
  cgpa: "",
  careerGoal: "Machine Learning Engineer",
  github: "",
  linkedin: "",
};

function loadProfile() {
  try {
    const saved = localStorage.getItem("careeriq_student_profile");
    return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

/* =====================================
   STUDENT PROFILE MODULE
===================================== */

function StudentProfile() {
  const [profile, setProfile] = useState(loadProfile);

  const [studentSkills, setStudentSkills] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("careeriq_student_profile") || "{}"
      );
      return saved.skills || [
        { name: "Python", level: "Intermediate" },
        { name: "Machine Learning", level: "Beginner" },
      ];
    } catch {
      return [
        { name: "Python", level: "Intermediate" },
        { name: "Machine Learning", level: "Beginner" },
      ];
    }
  });

  const [newSkill, setNewSkill] = useState("");
  const [saved, setSaved] = useState(false);

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
  };

  const addSkill = () => {
    const value = newSkill.trim();

    if (!value) return;

    if (
      studentSkills.some(
        (skill) => skill.name.toLowerCase() === value.toLowerCase()
      )
    ) {
      alert("This skill already exists.");
      return;
    }

    setStudentSkills((previous) => [
      ...previous,
      { name: value, level: "Beginner" },
    ]);

    setNewSkill("");
    setSaved(false);
  };

  const removeSkill = (index) => {
    setStudentSkills((previous) =>
      previous.filter((_, i) => i !== index)
    );
    setSaved(false);
  };

  const completionFields = [
    profile.name,
    profile.email,
    profile.phone,
    profile.location,
    profile.university,
    profile.graduationYear,
    profile.cgpa,
    profile.github,
    profile.linkedin,
  ];

  const completion = Math.round(
    (completionFields.filter(Boolean).length / completionFields.length) * 100
  );

  const handleSave = () => {
    localStorage.setItem(
      "careeriq_student_profile",
      JSON.stringify({
        ...profile,
        skills: studentSkills,
      })
    );
    setSaved(true);
  };

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <div>
          <p className="eyebrow">STUDENT INFORMATION</p>
          <h1>My Profile</h1>
          <p className="subheading">
            Manage your academic background, skills and career interests.
          </p>
        </div>

        <div className="profile-badge">
          <UserRound size={16} />
          Student Profile
        </div>
      </div>

      <section className="profile-hero panel">
        <div className="profile-avatar-large">SG</div>

        <div className="profile-hero-info">
          <h2>{profile.name}</h2>
          <p>{profile.specialization}</p>
          <span>
            <GraduationCap size={15} />
            {profile.degree}
          </span>
        </div>

        <div className="profile-completion">
          <span>PROFILE COMPLETION</span>
          <strong>{completion}%</strong>
          <div className="profile-completion-track">
            <div style={{ width: `${completion}%` }} />
          </div>
          <small>Complete your information to improve your career analysis.</small>
        </div>
      </section>

      <div className="profile-form-grid">
        <section className="panel profile-section">
          <div className="profile-section-title">
            <UserRound size={19} />
            <div>
              <h3>Personal Information</h3>
              <p>Your basic contact details</p>
            </div>
          </div>

          <div className="profile-fields">
            {[
              ["name", "Full name", "text"],
              ["email", "Email address", "email"],
              ["phone", "Phone number", "tel"],
              ["location", "City / Location", "text"],
            ].map(([field, label, type]) => (
              <label className="profile-field" key={field}>
                {label}
                <input
                  type={type}
                  value={profile[field]}
                  onChange={(e) => updateProfile(field, e.target.value)}
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              </label>
            ))}
          </div>
        </section>

        <section className="panel profile-section">
          <div className="profile-section-title">
            <GraduationCap size={19} />
            <div>
              <h3>Academic Information</h3>
              <p>Your educational background</p>
            </div>
          </div>

          <div className="profile-fields">
            <label className="profile-field">
              University / College
              <input
                value={profile.university}
                onChange={(e) => updateProfile("university", e.target.value)}
                placeholder="Enter college name"
              />
            </label>

            <label className="profile-field">
              Degree
              <select
                value={profile.degree}
                onChange={(e) => updateProfile("degree", e.target.value)}
              >
                <option>B.Tech</option>
                <option>B.E.</option>
                <option>B.Sc.</option>
                <option>BCA</option>
                <option>M.Tech</option>
                <option>Other</option>
              </select>
            </label>

            <label className="profile-field">
              Specialization
              <input
                value={profile.specialization}
                onChange={(e) =>
                  updateProfile("specialization", e.target.value)
                }
              />
            </label>

            <label className="profile-field">
              Graduation year
              <input
                type="number"
                min="2020"
                max="2040"
                value={profile.graduationYear}
                onChange={(e) =>
                  updateProfile("graduationYear", e.target.value)
                }
                placeholder="e.g. 2027"
              />
            </label>

            <label className="profile-field">
              Current CGPA
              <input
                type="number"
                min="0"
                max="10"
                step="0.01"
                value={profile.cgpa}
                onChange={(e) => updateProfile("cgpa", e.target.value)}
                placeholder="e.g. 8.25"
              />
            </label>
          </div>
        </section>

        <section className="panel profile-section">
          <div className="profile-section-title">
            <Code2 size={19} />
            <div>
              <h3>Technical Skills</h3>
              <p>Add your technical competencies</p>
            </div>
          </div>

          <div className="skill-input-row">
            <input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSkill()}
              placeholder="Enter a skill, e.g. SQL"
            />
            <button className="primary-button" onClick={addSkill}>
              <Plus size={15} /> Add
            </button>
          </div>

          <div className="profile-skill-list">
            {studentSkills.map((skill, index) => (
              <div className="profile-skill-item" key={`${skill.name}-${index}`}>
                <span>{skill.name}</span>

                <select
                  value={skill.level}
                  onChange={(e) => {
                    setStudentSkills((previous) =>
                      previous.map((item, i) =>
                        i === index
                          ? { ...item, level: e.target.value }
                          : item
                      )
                    );
                    setSaved(false);
                  }}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>Expert</option>
                </select>

                <button
                  className="remove-skill"
                  onClick={() => removeSkill(index)}
                  aria-label={`Remove ${skill.name}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}

            {studentSkills.length === 0 && (
              <p className="empty-skills">No skills added yet.</p>
            )}
          </div>
        </section>

        <section className="panel profile-section">
          <div className="profile-section-title">
            <Target size={19} />
            <div>
              <h3>Career Preferences</h3>
              <p>Define your professional direction</p>
            </div>
          </div>

          <label className="profile-field">
            Preferred career role
            <select
              value={profile.careerGoal}
              onChange={(e) => updateProfile("careerGoal", e.target.value)}
            >
              <option>Machine Learning Engineer</option>
              <option>Data Scientist</option>
              <option>Data Analyst</option>
              <option>AI Engineer</option>
              <option>Python Developer</option>
              <option>Software Engineer</option>
              <option>Full Stack Developer</option>
            </select>
          </label>

          <label className="profile-field">
            GitHub profile
            <input
              type="url"
              value={profile.github}
              onChange={(e) => updateProfile("github", e.target.value)}
              placeholder="https://github.com/username"
            />
          </label>

          <label className="profile-field">
            LinkedIn profile
            <input
              type="url"
              value={profile.linkedin}
              onChange={(e) => updateProfile("linkedin", e.target.value)}
              placeholder="https://linkedin.com/in/username"
            />
          </label>
        </section>
      </div>

      <div className="profile-actions">
        <span>
          {saved
            ? "Profile saved in this browser."
            : "Remember to save your profile changes."}
        </span>

        <button className="primary-button" onClick={handleSave}>
          <Save size={16} />
          {saved ? "Saved" : "Save profile"}
        </button>
      </div>
    </div>
  );
}

/* =====================================
   ASSESSMENT QUESTION BANK
===================================== */

const assessmentCatalog = {
  aptitude: {
    title: "Aptitude Assessment",
    category: "LOGICAL & NUMERICAL REASONING",
    description: "Evaluate your reasoning and problem-solving ability.",
    duration: "10–15 minutes",
    questions: [
      {
        question: "A train travels 120 km in 2 hours. What is its average speed?",
        options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"],
        answer: 2,
        explanation: "Average speed = Distance / Time = 120 / 2 = 60 km/h.",
      },
      {
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "30", "32"],
        answer: 3,
        explanation: "Each number is multiplied by 2. The next number is 32.",
      },
      {
        question: "If 5 workers complete a task in 10 days, how many days would 10 workers take at the same rate?",
        options: ["2 days", "5 days", "10 days", "20 days"],
        answer: 1,
        explanation: "Total work = 5 × 10 = 50 worker-days. 50 / 10 = 5 days.",
      },
      {
        question: "Which number is different from the others?",
        options: ["9", "16", "25", "30"],
        answer: 3,
        explanation: "9, 16 and 25 are perfect squares. 30 is not.",
      },
      {
        question: "A product costs ₹800. Its price increases by 25%. What is the new price?",
        options: ["₹900", "₹950", "₹1,000", "₹1,100"],
        answer: 2,
        explanation: "25% of 800 = 200. New price = ₹1,000.",
      },
    ],
  },

  technical: {
    title: "Technical Assessment",
    category: "PYTHON & MACHINE LEARNING",
    description: "Test your programming and foundational AI/ML knowledge.",
    duration: "10–15 minutes",
    questions: [
      {
        question: "Which Python data structure stores key-value pairs?",
        options: ["List", "Tuple", "Dictionary", "Set"],
        answer: 2,
        explanation: "A Python dictionary stores information as key-value pairs.",
      },
      {
        question: "Which library is commonly used for data manipulation in Python?",
        options: ["Pandas", "Pygame", "Tkinter", "Turtle"],
        answer: 0,
        explanation: "Pandas provides DataFrame and Series structures for data manipulation.",
      },
      {
        question: "What is the main purpose of a training dataset in machine learning?",
        options: [
          "To store passwords",
          "To teach a model patterns",
          "To design a website",
          "To connect a database",
        ],
        answer: 1,
        explanation: "A model learns patterns and relationships from training data.",
      },
      {
        question: "Which algorithm is commonly used for classification?",
        options: [
          "Linear Regression",
          "Logistic Regression",
          "K-Means only",
          "PCA",
        ],
        answer: 1,
        explanation: "Logistic Regression is a commonly used classification algorithm.",
      },
      {
        question: "What does SQL primarily help us do?",
        options: [
          "Train neural networks",
          "Style web pages",
          "Manage and query databases",
          "Create Python loops",
        ],
        answer: 2,
        explanation: "SQL is used to query and manage relational databases.",
      },
    ],
  },
};

/* =====================================
   ASSESSMENT MODULE
===================================== */

function AssessmentModule() {
  const [stage, setStage] = useState("selection");
  const [assessmentType, setAssessmentType] = useState("aptitude");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("careeriq_assessment_results") || "[]"
      );
    } catch {
      return [];
    }
  });

  const assessment = assessmentCatalog[assessmentType];
  const questions = assessment.questions;
  const question = questions[currentQuestion];

  const startAssessment = (type) => {
    setAssessmentType(type);
    setAnswers({});
    setCurrentQuestion(0);
    setResult(null);
    setStage("quiz");
  };

  const selectAnswer = (index) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: index,
    }));
  };

  
const finishAssessment = async () => {
  const correct = questions.reduce(
    (total, item, index) =>
      total + (answers[index] === item.answer ? 1 : 0),
    0
  );

  const newResult = {
    id: Date.now(),
    title: assessment.title,
    score: Math.round((correct / questions.length) * 100),
    correct,
    total: questions.length,
    date: new Date().toLocaleDateString(),
  };

  const updatedHistory = [newResult, ...history].slice(0, 10);

  // Save locally
  localStorage.setItem(
    "careeriq_assessment_results",
    JSON.stringify(updatedHistory)
  );

  setHistory(updatedHistory);
  setResult(newResult);
  setStage("result");

  // Save to Python backend
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/assessment-results/Srujan%20Gowda",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newResult),
      }
    );

    if (!response.ok) {
      throw new Error("Could not save assessment result");
    }

    console.log("Assessment saved to backend successfully!");
  } catch (error) {
    console.error("Assessment backend error:", error);
  }
};


  const answeredCount = Object.keys(answers).length;

  if (stage === "selection") {
    return (
      <div className="assessment-page">
        <div className="assessment-heading">
          <div>
            <p className="eyebrow">CAREER DEVELOPMENT CENTER</p>
            <h1>Assessments</h1>
            <p className="subheading">
              Discover your strengths through structured assessments.
            </p>
          </div>
          <span className="assessment-status">● Assessment center active</span>
        </div>

        <section className="assessment-intro panel">
          <div className="assessment-intro-icon">
            <BrainCircuit size={24} />
          </div>
          <div>
            <span>YOUR GROWTH STARTS HERE</span>
            <h2>Understand your capabilities. Improve your readiness.</h2>
            <p>
              Complete assessments to identify strengths and areas that need
              improvement.
            </p>
          </div>
        </section>

        <div className="assessment-section-heading">
          <div>
            <h2>Available assessments</h2>
            <p>Select an assessment to begin.</p>
          </div>
          <span className="demo-tag">INITIAL VERSION</span>
        </div>

        <div className="assessment-cards">
          <div className="panel assessment-card">
            <div className="assessment-card-icon aptitude-icon">
              <BrainCircuit size={23} />
            </div>
            <span className="assessment-category">LOGICAL REASONING</span>
            <h3>Aptitude Assessment</h3>
            <p>
              Test numerical ability, logical thinking and problem-solving
              skills.
            </p>
            <div className="assessment-meta">
              <span><Clock3 size={13} /> 10–15 minutes</span>
              <span>5 questions</span>
            </div>
            <button
              className="primary-button assessment-start"
              onClick={() => startAssessment("aptitude")}
            >
              Start assessment →
            </button>
          </div>

          <div className="panel assessment-card">
            <div className="assessment-card-icon technical-icon">
              <Code2 size={23} />
            </div>
            <span className="assessment-category">TECHNICAL KNOWLEDGE</span>
            <h3>Technical Assessment</h3>
            <p>
              Evaluate Python, database and fundamental machine learning
              knowledge.
            </p>
            <div className="assessment-meta">
              <span><Clock3 size={13} /> 10–15 minutes</span>
              <span>5 questions</span>
            </div>
            <button
              className="primary-button assessment-start"
              onClick={() => startAssessment("technical")}
            >
              Start assessment →
            </button>
          </div>

          <div className="panel assessment-card assessment-coming">
            <div className="assessment-card-icon communication-icon">
              <Target size={23} />
            </div>
            <span className="assessment-category">WORKPLACE READINESS</span>
            <h3>Communication Assessment</h3>
            <p>
              Evaluate workplace communication and professional
              decision-making.
            </p>
            <div className="assessment-meta">
              <span>Coming soon</span>
              <span>Under development</span>
            </div>
            <button className="assessment-disabled" disabled>
              Coming soon
            </button>
          </div>
        </div>

        <section className="panel assessment-history">
          <div className="assessment-section-heading">
            <div>
              <h2>Assessment history</h2>
              <p>Your previously completed assessments.</p>
            </div>
          </div>

          {history.length === 0 ? (
            <div className="assessment-empty">
              <ClipboardList size={25} />
              <strong>No completed assessments yet</strong>
              <p>Your results will appear here after your first assessment.</p>
            </div>
          ) : (
            <div className="assessment-history-list">
              {history.map((item) => (
                <div className="assessment-history-row" key={item.id}>
                  <div>
                    <strong>{item.title}</strong>
                    <small>
                      {item.date} · {item.correct}/{item.total} correct
                    </small>
                  </div>
                  <strong className="history-score">{item.score}%</strong>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  if (stage === "quiz") {
    return (
      <div className="assessment-page">
        <button
          className="assessment-back"
          onClick={() => setStage("selection")}
        >
          <ChevronLeft size={15} /> Back to assessments
        </button>

        <div className="quiz-container panel">
          <div className="quiz-header">
            <div>
              <p className="eyebrow">{assessment.category}</p>
              <h1>{assessment.title}</h1>
              <p>{assessment.description}</p>
            </div>
            <span className="quiz-counter">
              {currentQuestion + 1} / {questions.length}
            </span>
          </div>

          <div className="quiz-progress">
            <div
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <div className="quiz-question-area">
            <span className="question-number">
              QUESTION {String(currentQuestion + 1).padStart(2, "0")}
            </span>

            <h2>{question.question}</h2>

            <div className="quiz-options">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  className={`quiz-option ${
                    answers[currentQuestion] === index ? "selected" : ""
                  }`}
                  onClick={() => selectAnswer(index)}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                  {answers[currentQuestion] === index && (
                    <CheckCircle2 size={17} className="option-check" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="quiz-footer">
            <span>
              {answeredCount} of {questions.length} answered
            </span>

            <div>
              {currentQuestion > 0 && (
                <button
                  className="quiz-secondary-button"
                  onClick={() =>
                    setCurrentQuestion((previous) => previous - 1)
                  }
                >
                  Previous
                </button>
              )}

              {currentQuestion < questions.length - 1 ? (
                <button
                  className="primary-button"
                  onClick={() =>
                    setCurrentQuestion((previous) => previous + 1)
                  }
                >
                  Next question <ChevronRight size={15} />
                </button>
              ) : (
                <button
                  className="primary-button"
                  disabled={answeredCount !== questions.length}
                  onClick={finishAssessment}
                >
                  Submit assessment
                </button>
              )}
            </div>
          </div>

          {answeredCount !== questions.length && (
            <p className="quiz-hint">
              Answer all questions before submitting your assessment.
            </p>
          )}
        </div>
      </div>
    );
  }

  if (stage === "result" && result) {
    return (
      <div className="assessment-page">
        <div className="result-container panel">
          <div className="result-symbol">
            <CheckCircle2 size={28} />
          </div>

          <p className="eyebrow">ASSESSMENT COMPLETED</p>
          <h1>Your results are ready.</h1>
          <p className="subheading">{result.title}</p>

          <div className="result-score">
            <strong>{result.score}%</strong>
            <span>Overall score</span>
          </div>

          <div className="result-details">
            <div>
              <strong>{result.correct}</strong>
              <span>Correct answers</span>
            </div>
            <div>
              <strong>{result.total - result.correct}</strong>
              <span>Incorrect answers</span>
            </div>
            <div>
              <strong>{result.total}</strong>
              <span>Total questions</span>
            </div>
          </div>

          <div className="result-feedback">
            <strong>Performance feedback</strong>
            <p>
              {result.score >= 80
                ? "Excellent work! You demonstrated strong understanding. Continue practising to maintain your performance."
                : result.score >= 60
                ? "Good effort! You have a solid foundation. Review the questions you missed and practise regularly."
                : "This is an opportunity to improve. Review the fundamentals and attempt another assessment after practising."}
            </p>
          </div>

          <div className="result-actions">
            <button
              className="quiz-secondary-button"
              onClick={() => startAssessment(assessmentType)}
            >
              Try again
            </button>
            <button
              className="primary-button"
              onClick={() => setStage("selection")}
            >
              Back to assessments →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

/* =====================================
   OTHER MODULE PLACEHOLDER
===================================== */

function ComingSoon({ title }) {
  return (
    <div className="panel" style={{ padding: 30, textAlign: "center" }}>
      <Sparkles size={32} color="#a99aff" />
      <h2>{title}</h2>
      <p style={{ color: "#929db1", fontSize: 12 }}>
        This intelligence module is currently under development.
      </p>
      <span className="demo-tag">COMING IN THE NEXT DEVELOPMENT PHASE</span>
    </div>
  );
}

/* =====================================
   MAIN APPLICATION
===================================== */

function App() {
  const [active, setActive] = useState("Overview");
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>
              CareerIQ<span>AI</span>
            </h2>
            <small>CAREER INTELLIGENCE</small>
          </div>
        </div>

        <div className="workspace-label">YOUR WORKSPACE</div>

        {navigation.map((group) => (
          <div className="nav-group" key={group.section}>
            <p className="nav-heading">{group.section}</p>

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`nav-item ${
                    active === item.name ? "active" : ""
                  }`}
                  onClick={() => setActive(item.name)}
                >
                  <span className="nav-icon">
                    <Icon size={17} />
                  </span>

                  {item.name}

                  {item.name === "Assessments" && (
                    <span className="nav-dot" />
                  )}
                </button>
              );
            })}
          </div>
        ))}

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <strong>Career growth starts here.</strong>
            <p>Build skills. Track progress. Get career ready.</p>
          </div>

          <div className="profile-mini">
            <div className="avatar">S</div>
            <div>
              <strong>Srujan Gowda</strong>
              <small>Career Explorer</small>
            </div>
            <span className="more">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>{active}</strong>
          </div>

          
<div className="top-actions">
  <span className="status">
    <i /> System operational
  </span>

  <div className="header-action-wrapper">
    <button
      className="notification"
      aria-label="Notifications"
      onClick={() => setShowNotifications(!showNotifications)}
    >
      <Bell size={17} />
    </button>

    {showNotifications && (
      <div className="notification-panel">
        <h3>Notifications</h3>
        <p>Your CareerIQ activity will appear here.</p>

        <div className="notification-item">
          <CheckCircle2 size={17} />
          <span>CareerIQ dashboard is ready.</span>
        </div>

        <div className="notification-item">
          <BookOpen size={17} />
          <span>Continue your learning roadmap.</span>
        </div>

        <button
          className="notification-close"
          onClick={() => setShowNotifications(false)}
        >
          Close
        </button>
      </div>
    )}
  </div>

  <button
    className="avatar top-avatar"
    aria-label="Open profile"
    onClick={() => {
      setShowNotifications(false);
      setActive("My Profile");
    }}
  >
    S
  </button>
</div>

        </header>

        {active === "My Profile" ? (
          <div className="dashboard">
            <StudentProfile />
          </div>
       ) : active === "Assessments" ? (
  <div className="dashboard">
    <AssessmentModule />
  </div>

) : active === "Career Analysis" ? (
  <div className="dashboard">
    <CareerAnalysis />
  </div>
  ) : active === "Job Matching" ? (
  <div className="dashboard">
    <JobMatching />
  </div>
  ) : active === "Learning Roadmap" ? (
  <div className="dashboard">
    <LearningRoadmap />
  </div>

) : active !== "Overview" ? (
  <div className="dashboard">
    <div className="welcome-row">
      <div>
        <p className="eyebrow">CAREER INTELLIGENCE CENTER</p>
        <h1>{active}</h1>
        <p className="subheading">
          Your career journey, backed by data and intelligence.
        </p>
      </div>

      <ComingSoon title={active} />
    </div>
  </div>
) : (
          <div className="dashboard">
            <section className="welcome-row">
              <div>
                <p className="eyebrow">STUDENT INTELLIGENCE CENTER</p>
                <h1>Good evening, Srujan.</h1>
                <p className="subheading">
                  Your career journey, backed by data and intelligence.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => setActive("Assessments")}
              >
                <span>＋</span> Start assessment
              </button>
            </section>

            <section className="insight-banner">
              <div className="insight-symbol">✧</div>
              <div className="insight-copy">
                <span>CAREERIQ INSIGHT</span>
                <h3>
                  Your next opportunity starts with understanding your strengths.
                </h3>
                <p>
                  Complete your profile and assessments to unlock your
                  personalized career analysis.
                </p>
              </div>
              <button onClick={() => setActive("My Profile")}>
                Complete profile ↗
              </button>
            </section>

            <section className="section-title">
              <div>
                <h2>Career overview</h2>
                <p>A snapshot of your current career readiness.</p>
              </div>
              <span className="demo-tag">DEMO DATA</span>
            </section>

            <section className="metrics-grid">
              <div className="metric-card">
                <div className="metric-top">
                  <span>Career readiness</span>
                  <span className="metric-icon purple">✧</span>
                </div>
                <h2>76<span>/100</span></h2>
                <div className="metric-bottom">
                  <span className="positive">↑ 8.4%</span>
                  <span>Readiness index</span>
                </div>
                <div className="progress-track">
                  <div style={{ width: "76%" }} />
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-top">
                  <span>Skills assessed</span>
                  <span className="metric-icon blue">⌘</span>
                </div>
                <h2>12<span>/16</span></h2>
                <div className="metric-bottom">
                  <span className="positive">75%</span>
                  <span>Assessment coverage</span>
                </div>
                <div className="progress-track blue-track">
                  <div style={{ width: "75%" }} />
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-top">
                  <span>Job role matches</span>
                  <span className="metric-icon green">◎</span>
                </div>
                <h2>08</h2>
                <div className="metric-bottom">
                  <span className="positive">3 strong matches</span>
                </div>
                <div className="metric-note">
                  Across your selected career interests
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-top">
                  <span>Learning progress</span>
                  <span className="metric-icon orange">↗</span>
                </div>
                <h2>64<span>%</span></h2>
                <div className="metric-bottom">
                  <span className="positive">On track</span>
                  <span>Current roadmap</span>
                </div>
                <div className="progress-track orange-track">
                  <div style={{ width: "64%" }} />
                </div>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel skills-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Skill proficiency</h3>
                    <p>Your current assessed competencies</p>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setActive("Career Analysis")}
                  >
                    View analysis ↗
                  </button>
                </div>

                <div className="skills-list">
                  {skills.map((skill) => (
                    <div className="skill-row" key={skill.name}>
                      <div className="skill-label">
                        <span>{skill.name}</span>
                        <strong>{skill.score}%</strong>
                      </div>
                      <div className="skill-track">
                        <div
                          style={{
                            width: `${skill.score}%`,
                            background: skill.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="skills-footer">
                  <span>● Assessed skills</span>
                  <span>Illustrative scores</span>
                </div>
              </div>

              <div className="panel jobs-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recommended career paths</h3>
                    <p>Roles aligned with your skill profile</p>
                  </div>
                  <span className="sparkle">✧</span>
                </div>

                <div className="job-list">
                  {jobs.map((job, index) => (
                    <div className="job-row" key={job.role}>
                      <div className={`job-icon job-${index}`}>
                        {["⌘", "▥", "〈〉"][index]}
                      </div>
                      <div className="job-info">
                        <strong>{job.role}</strong>
                        <small>{job.company}</small>
                      </div>
                      <div className="job-match">
                        <strong>{job.match}%</strong>
                        <small>Match</small>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  className="full-button"
                  onClick={() => setActive("Job Matching")}
                >
                  Explore career matches →
                </button>
              </div>
            </section>

            <footer className="dashboard-footer">
              <span>CareerIQ AI · Career Intelligence Platform</span>
              <span>Early development preview · v0.1.0</span>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
