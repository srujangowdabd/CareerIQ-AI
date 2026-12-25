
import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  LockKeyhole,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";

const roadmapData = {
  "Machine Learning Engineer": [
    {
      week: "Week 1",
      title: "Python Programming Foundations",
      duration: "7 days",
      level: "Beginner",
      description: "Build a strong foundation in Python programming.",
      tasks: [
        "Learn Python variables and data types",
        "Understand conditional statements and loops",
        "Practise functions and modules",
        "Learn lists, tuples, dictionaries and sets",
        "Understand object-oriented programming",
      ],
      resource: "https://docs.python.org/3/tutorial/",
    },
    {
      week: "Week 2",
      title: "Data Analysis and Mathematics",
      duration: "7 days",
      level: "Beginner",
      description: "Learn to work with data and mathematical concepts.",
      tasks: [
        "Learn NumPy arrays",
        "Practise Pandas DataFrames",
        "Understand data cleaning",
        "Learn basic statistics",
        "Understand probability and linear algebra basics",
      ],
      resource: "https://pandas.pydata.org/docs/",
    },
    {
      week: "Week 3",
      title: "Machine Learning Fundamentals",
      duration: "7 days",
      level: "Intermediate",
      description: "Understand how machine learning algorithms work.",
      tasks: [
        "Understand supervised learning",
        "Learn linear regression",
        "Learn logistic regression",
        "Understand decision trees",
        "Learn model evaluation techniques",
      ],
      resource: "https://scikit-learn.org/stable/user_guide.html",
    },
    {
      week: "Week 4",
      title: "Model Building and Projects",
      duration: "7 days",
      level: "Intermediate",
      description: "Apply your knowledge through practical projects.",
      tasks: [
        "Build a classification model",
        "Build a regression model",
        "Learn model training and testing",
        "Understand overfitting and underfitting",
        "Complete a machine learning project",
      ],
      resource: "https://www.kaggle.com/learn",
    },
    {
      week: "Week 5",
      title: "Deep Learning Foundations",
      duration: "7 days",
      level: "Advanced",
      description: "Explore neural networks and deep learning.",
      tasks: [
        "Understand artificial neural networks",
        "Learn activation functions",
        "Understand forward and backward propagation",
        "Practise using PyTorch",
        "Build a simple neural network",
      ],
      resource: "https://pytorch.org/tutorials/",
    },
    {
      week: "Week 6",
      title: "Deployment and Portfolio",
      duration: "7 days",
      level: "Advanced",
      description: "Prepare your machine learning work for real-world use.",
      tasks: [
        "Learn Git and GitHub",
        "Understand APIs and model serving",
        "Build a simple ML application",
        "Deploy a project",
        "Document projects in your portfolio",
      ],
      resource: "https://fastapi.tiangolo.com/",
    },
  ],

  "Data Scientist": [
    {
      week: "Week 1",
      title: "Python and Data Foundations",
      duration: "7 days",
      level: "Beginner",
      description: "Learn programming and data manipulation.",
      tasks: [
        "Learn Python fundamentals",
        "Practise functions and loops",
        "Learn NumPy",
        "Learn Pandas",
        "Explore basic datasets",
      ],
      resource: "https://pandas.pydata.org/docs/",
    },
    {
      week: "Week 2",
      title: "Statistics and Mathematics",
      duration: "7 days",
      level: "Beginner",
      description: "Build the mathematical foundation for data science.",
      tasks: [
        "Understand mean, median and mode",
        "Learn variance and standard deviation",
        "Study probability",
        "Understand correlation",
        "Practise hypothesis testing basics",
      ],
      resource: "https://www.khanacademy.org/math/statistics-probability",
    },
    {
      week: "Week 3",
      title: "Data Visualization and SQL",
      duration: "7 days",
      level: "Intermediate",
      description: "Extract and communicate useful data insights.",
      tasks: [
        "Learn SQL queries",
        "Understand joins and grouping",
        "Practise Matplotlib",
        "Create charts and graphs",
        "Build a data analysis report",
      ],
      resource: "https://matplotlib.org/stable/tutorials/",
    },
    {
      week: "Week 4",
      title: "Machine Learning",
      duration: "7 days",
      level: "Intermediate",
      description: "Learn predictive modelling techniques.",
      tasks: [
        "Understand supervised learning",
        "Learn regression algorithms",
        "Learn classification algorithms",
        "Study clustering",
        "Evaluate model performance",
      ],
      resource: "https://scikit-learn.org/stable/user_guide.html",
    },
    {
      week: "Week 5",
      title: "Exploratory Data Analysis",
      duration: "7 days",
      level: "Advanced",
      description: "Discover patterns and relationships in real datasets.",
      tasks: [
        "Choose a real-world dataset",
        "Handle missing values",
        "Detect outliers",
        "Perform exploratory data analysis",
        "Present your findings",
      ],
      resource: "https://www.kaggle.com/learn",
    },
    {
      week: "Week 6",
      title: "Data Science Portfolio",
      duration: "7 days",
      level: "Advanced",
      description: "Build projects to demonstrate your capabilities.",
      tasks: [
        "Complete a data science project",
        "Create visual reports",
        "Document your methodology",
        "Upload projects to GitHub",
        "Prepare your portfolio",
      ],
      resource: "https://github.com/",
    },
  ],

  "AI Engineer": [
    {
      week: "Week 1",
      title: "Python Programming",
      duration: "7 days",
      level: "Beginner",
      description: "Build programming fundamentals.",
      tasks: [
        "Learn Python syntax",
        "Understand functions",
        "Practise data structures",
        "Learn object-oriented programming",
        "Practise problem solving",
      ],
      resource: "https://docs.python.org/3/tutorial/",
    },
    {
      week: "Week 2",
      title: "AI and Machine Learning Basics",
      duration: "7 days",
      level: "Beginner",
      description: "Understand artificial intelligence fundamentals.",
      tasks: [
        "Understand AI and machine learning",
        "Learn supervised learning",
        "Study regression and classification",
        "Explore model evaluation",
        "Build a basic ML model",
      ],
      resource: "https://scikit-learn.org/stable/",
    },
    {
      week: "Week 3",
      title: "Deep Learning",
      duration: "7 days",
      level: "Intermediate",
      description: "Learn how neural networks power AI applications.",
      tasks: [
        "Understand neural networks",
        "Learn activation functions",
        "Explore backpropagation",
        "Practise PyTorch",
        "Build a neural network",
      ],
      resource: "https://pytorch.org/tutorials/",
    },
    {
      week: "Week 4",
      title: "Natural Language Processing",
      duration: "7 days",
      level: "Intermediate",
      description: "Teach applications to process human language.",
      tasks: [
        "Understand text preprocessing",
        "Learn tokenization",
        "Explore word embeddings",
        "Build a text classification model",
        "Explore transformer models",
      ],
      resource: "https://huggingface.co/learn",
    },
    {
      week: "Week 5",
      title: "AI APIs and Application Development",
      duration: "7 days",
      level: "Advanced",
      description: "Connect AI models to useful applications.",
      tasks: [
        "Understand REST APIs",
        "Learn FastAPI fundamentals",
        "Connect a model to an API",
        "Build an AI-powered application",
        "Test your application",
      ],
      resource: "https://fastapi.tiangolo.com/",
    },
    {
      week: "Week 6",
      title: "AI Project and Deployment",
      duration: "7 days",
      level: "Advanced",
      description: "Create and deploy a complete AI project.",
      tasks: [
        "Select an AI project idea",
        "Prepare your dataset",
        "Build and test the model",
        "Create a user interface",
        "Deploy and document your project",
      ],
      resource: "https://huggingface.co/docs",
    },
  ],

  "Data Analyst": [
    {
      week: "Week 1",
      title: "Excel and Data Fundamentals",
      duration: "7 days",
      level: "Beginner",
      description: "Learn spreadsheet-based data analysis.",
      tasks: [
        "Understand rows and columns",
        "Learn basic Excel formulas",
        "Practise sorting and filtering",
        "Learn pivot tables",
        "Create a simple report",
      ],
      resource: "https://support.microsoft.com/excel",
    },
    {
      week: "Week 2",
      title: "SQL Fundamentals",
      duration: "7 days",
      level: "Beginner",
      description: "Learn how to retrieve information from databases.",
      tasks: [
        "Learn SELECT and WHERE",
        "Understand ORDER BY",
        "Learn GROUP BY",
        "Practise SQL joins",
        "Solve SQL practice problems",
      ],
      resource: "https://www.w3schools.com/sql/",
    },
    {
      week: "Week 3",
      title: "Python for Data Analysis",
      duration: "7 days",
      level: "Intermediate",
      description: "Use Python to analyse datasets.",
      tasks: [
        "Learn Python basics",
        "Understand NumPy",
        "Learn Pandas",
        "Clean datasets",
        "Perform basic analysis",
      ],
      resource: "https://pandas.pydata.org/docs/",
    },
    {
      week: "Week 4",
      title: "Data Visualization",
      duration: "7 days",
      level: "Intermediate",
      description: "Present data using clear visualizations.",
      tasks: [
        "Learn Matplotlib",
        "Create bar charts",
        "Create line charts",
        "Understand dashboards",
        "Build a visualization project",
      ],
      resource: "https://matplotlib.org/",
    },
    {
      week: "Week 5",
      title: "Business Intelligence",
      duration: "7 days",
      level: "Advanced",
      description: "Translate data into business insights.",
      tasks: [
        "Understand business KPIs",
        "Explore Power BI",
        "Build interactive dashboards",
        "Learn data storytelling",
        "Create a business report",
      ],
      resource: "https://learn.microsoft.com/power-bi/",
    },
    {
      week: "Week 6",
      title: "Portfolio and Practical Projects",
      duration: "7 days",
      level: "Advanced",
      description: "Demonstrate your data analysis skills.",
      tasks: [
        "Find a real-world dataset",
        "Perform data cleaning",
        "Analyse important trends",
        "Create a dashboard",
        "Publish your project portfolio",
      ],
      resource: "https://www.kaggle.com/learn",
    },
  ],
};

const defaultCareer = "Machine Learning Engineer";

function getCareerGoal() {
  try {
    const profile = JSON.parse(
      localStorage.getItem("careeriq_student_profile") || "{}"
    );

    const goal = profile.careerGoal || defaultCareer;

    return roadmapData[goal] ? goal : defaultCareer;
  } catch {
    return defaultCareer;
  }
}

function loadProgress() {
  try {
    return JSON.parse(
      localStorage.getItem("careeriq_learning_progress") || "{}"
    );
  } catch {
    return {};
  }
}

function LearningRoadmap() {
  const [career, setCareer] = useState(getCareerGoal);
  const [completed, setCompleted] = useState(loadProgress);
  const [expandedWeek, setExpandedWeek] = useState(0);

useEffect(() => {
  const loadBackendProgress = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/learning-progress/Srujan%20Gowda"
      );

      if (!response.ok) {
        throw new Error("Could not load learning progress");
      }

      const data = await response.json();

      if (data.completed) {
        setCompleted(data.completed);

        localStorage.setItem(
          "careeriq_learning_progress",
          JSON.stringify(data.completed)
        );
      }

      if (data.career && roadmapData[data.career]) {
        setCareer(data.career);
      }
    } catch (error) {
      console.error("Learning progress loading error:", error);
    }
  };

  loadBackendProgress();
}, []);


  const roadmap = roadmapData[career];

  const allTasks = roadmap.flatMap((week, weekIndex) =>
    week.tasks.map((task, taskIndex) => ({
      id: `${career}-${weekIndex}-${taskIndex}`,
      task,
    }))
  );

  const completedCount = allTasks.filter((task) =>
    completed[task.id]
  ).length;

  const progress = Math.round(
    (completedCount / allTasks.length) * 100
  );

  const weeklyProgress = useMemo(
    () =>
      roadmap.map((week, weekIndex) => {
        const count = week.tasks.filter(
          (_, taskIndex) =>
            completed[`${career}-${weekIndex}-${taskIndex}`]
        ).length;

        return {
          completed: count,
          total: week.tasks.length,
          percentage: Math.round(
            (count / week.tasks.length) * 100
          ),
        };
      }),
    [roadmap, career, completed]
  );

  
const toggleTask = async (id) => {
  const updated = {
    ...completed,
    [id]: !completed[id],
  };

  setCompleted(updated);

  localStorage.setItem(
    "careeriq_learning_progress",
    JSON.stringify(updated)
  );

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/learning-progress/Srujan%20Gowda",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          career,
          completed: updated,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Could not save learning progress");
    }

    console.log("Learning progress saved to backend!");
  } catch (error) {
    console.error("Learning progress saving error:", error);
  }
};


  const changeCareer = (value) => {
    setCareer(value);
    setExpandedWeek(0);
  };

  return (
    <div className="roadmap-page">

      <div className="roadmap-header">
        <div>
          <span className="roadmap-eyebrow">
            <Sparkles size={15} /> PERSONALIZED LEARNING CENTER
          </span>

          <h1>Learning Roadmap</h1>

          <p>
            Follow a structured learning path to build skills
            and move closer to your career goals.
          </p>
        </div>

        <div className="roadmap-header-icon">
          <GraduationCap size={35} />
        </div>
      </div>

      <div className="roadmap-career-selector panel">
        <div className="roadmap-selector-icon">
          <Target size={22} />
        </div>

        <div className="roadmap-selector-content">
          <span>YOUR SELECTED CAREER PATH</span>

          <select
            value={career}
            onChange={(e) => changeCareer(e.target.value)}
          >
            {Object.keys(roadmapData).map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <p>
            Your learning roadmap updates based on your selected career.
          </p>
        </div>
      </div>

      <div className="roadmap-overview-grid">

        <div className="roadmap-overview-card main-progress-card">
          <div className="roadmap-progress-top">
            <div>
              <span>OVERALL LEARNING PROGRESS</span>
              <h2>{progress}%</h2>
              <p>
                {completedCount} of {allTasks.length} tasks completed
              </p>
            </div>

            <div className="roadmap-trophy-icon">
              <Trophy size={25} />
            </div>
          </div>

          <div className="roadmap-progress-track">
            <div style={{ width: `${progress}%` }} />
          </div>

          <div className="roadmap-progress-footer">
            <span>Keep learning consistently!</span>
            <strong>{allTasks.length - completedCount} tasks remaining</strong>
          </div>
        </div>

        <div className="roadmap-overview-card">
          <div className="roadmap-small-icon">
            <BookOpen size={22} />
          </div>
          <span>TOTAL WEEKS</span>
          <h2>{roadmap.length}</h2>
          <p>Structured learning plan</p>
        </div>

        <div className="roadmap-overview-card">
          <div className="roadmap-small-icon blue">
            <CheckCircle2 size={22} />
          </div>
          <span>COMPLETED TASKS</span>
          <h2>{completedCount}</h2>
          <p>Successfully completed</p>
        </div>

      </div>

      <div className="roadmap-section-heading">
        <div>
          <h2>Your Learning Journey</h2>
          <p>
            Complete each task to track your learning progress.
          </p>
        </div>

        <span className="roadmap-plan-label">
          <BrainCircuit size={15} /> 6-WEEK PLAN
        </span>
      </div>

      <div className="roadmap-timeline">

        {roadmap.map((week, weekIndex) => {
          const stats = weeklyProgress[weekIndex];
          const isExpanded = expandedWeek === weekIndex;
          const isComplete = stats.percentage === 100;

          return (
            <div
              className={`roadmap-week-card ${isExpanded ? "expanded" : ""}`}
              key={`${career}-${week.week}`}
            >

              <button
                className="roadmap-week-header"
                onClick={() =>
                  setExpandedWeek(isExpanded ? -1 : weekIndex)
                }
              >
                <div className="roadmap-week-number">
                  {isComplete ? (
                    <CheckCircle2 size={23} />
                  ) : (
                    <span>{weekIndex + 1}</span>
                  )}
                </div>

                <div className="roadmap-week-info">
                  <span>{week.week} · {week.duration}</span>
                  <h3>{week.title}</h3>
                  <p>{week.description}</p>
                </div>

                <div className="roadmap-week-status">
                  <strong>{stats.percentage}%</strong>
                  <span>{stats.completed}/{stats.total} tasks</span>
                </div>

                <span className="roadmap-expand">
                  {isExpanded ? "−" : "+"}
                </span>
              </button>

              <div className="roadmap-week-progress">
                <div style={{ width: `${stats.percentage}%` }} />
              </div>

              {isExpanded && (
                <div className="roadmap-week-content">

                  <div className="roadmap-level-label">
                    <span className={`level-${week.level.toLowerCase()}`}>
                      {week.level}
                    </span>
                    <span>
                      <Clock size={13} /> Estimated duration: {week.duration}
                    </span>
                  </div>

                  <h4>Learning tasks</h4>

                  <div className="roadmap-task-list">
                    {week.tasks.map((task, taskIndex) => {
                      const id = `${career}-${weekIndex}-${taskIndex}`;
                      const isDone = Boolean(completed[id]);

                      return (
                        <button
                          className={`roadmap-task ${isDone ? "completed" : ""}`}
                          key={id}
                          onClick={() => toggleTask(id)}
                        >
                          {isDone ? (
                            <CheckCircle2 size={19} />
                          ) : (
                            <Circle size={19} />
                          )}

                          <span>{task}</span>

                          {isDone && (
                            <small>Completed</small>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <a
                    className="roadmap-resource-link"
                    href={week.resource}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BookOpen size={16} />
                    Explore learning resources
                    <ExternalLink size={14} />
                  </a>

                </div>
              )}

            </div>
          );
        })}

      </div>

      <div className="roadmap-tip-card">
        <div className="roadmap-tip-icon">
          <Lightbulb size={23} />
        </div>

        <div>
          <h3>Learning Tip</h3>
          <p>
            Consistency matters more than speed. Practise regularly,
            build small projects, and apply what you learn to real-world
            problems. Your progress is saved automatically.
          </p>
        </div>
      </div>

    </div>
  );
}

export default LearningRoadmap;
