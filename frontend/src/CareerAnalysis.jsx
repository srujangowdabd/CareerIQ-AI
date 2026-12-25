
import React, { useEffect, useMemo, useState } from "react";
import {
  Sparkles,
  Code2,
  Target,
  BriefcaseBusiness,
  ClipboardList,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  BrainCircuit,
  Award,
  BarChart3,
  Lightbulb,
} from "lucide-react";

// Default profile used when no saved profile is available
const defaultProfile = {
  name: "Srujan Gowda",
  education: "",
  branch: "",
  year: "",
  interests: [],
  skills: [],
};

function loadCareerProfile() {
  try {
    const saved = localStorage.getItem("careeriq_student_profile");

    if (saved) {
      return {
        ...defaultProfile,
        ...JSON.parse(saved),
      };
    }

    return defaultProfile;
  } catch (error) {
    console.error("Unable to load profile:", error);
    return defaultProfile;
  }
}

const careerRoles = [
  {
    title: "Machine Learning Engineer",
    description:
      "Build, train, and deploy machine learning models to solve real-world problems.",
    skills: ["Python", "Machine Learning", "SQL", "Deep Learning"],
    icon: BrainCircuit,
  },
  {
    title: "Data Scientist",
    description:
      "Analyze complex datasets and use statistical and machine learning techniques to discover insights.",
    skills: ["Python", "Machine Learning", "SQL", "Statistics"],
    icon: BarChart3,
  },
  {
    title: "AI Engineer",
    description:
      "Develop intelligent applications using AI models, programming, and modern APIs.",
    skills: ["Python", "Machine Learning", "Deep Learning", "APIs"],
    icon: Sparkles,
  },
  {
    title: "Data Analyst",
    description:
      "Transform raw data into useful insights through analysis and visualization.",
    skills: ["SQL", "Python", "Excel", "Data Visualization"],
    icon: TrendingUp,
  },
];

const skillLevelScores = {
  Beginner: 35,
  Intermediate: 60,
  Advanced: 82,
  Expert: 95,
};

function getSkillScore(level) {
  return skillLevelScores[level] || 0;
}

function getScoreColor(score) {
  if (score >= 75) return "#22c55e";
  if (score >= 50) return "#f59e0b";
  return "#ef4444";
}

function CareerAnalysis() {
  const [profile] = useState(loadCareerProfile);
  const [apiAnalysis, setApiAnalysis] = useState(null);
const [apiLoading, setApiLoading] = useState(true);
const [apiError, setApiError] = useState("");

  const [assessmentHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(
        "careeriq_assessment_results"
      );

      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Unable to load assessment history:", error);
      return [];
    }
  });
  // Send student profile to Python backend
useEffect(() => {
  const analyzeCareer = async () => {
    try {
      setApiLoading(true);
      setApiError("");

      const skills = {};

      (Array.isArray(profile.skills) ? profile.skills : []).forEach(
        (skill) => {
          const name =
            typeof skill === "string" ? skill : skill.name;

          const level =
            typeof skill === "string" ? "Beginner" : skill.level || "Beginner";

          if (name) {
            skills[name] = level;
          }
        }
      );

      const response = await fetch(
        "http://127.0.0.1:8000/api/career-analysis",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: profile.name || "Student",
            skills,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Backend analysis request failed.");
      }

      const result = await response.json();
      setApiAnalysis(result);
    } catch (error) {
      console.error("Career analysis API error:", error);
      setApiError(error.message);
    } finally {
      setApiLoading(false);
    }
  };

  analyzeCareer();
}, [profile]);

  // Convert the student's skills into numerical scores
  const skillData = useMemo(() => {
    const skills = Array.isArray(profile.skills)
      ? profile.skills
      : [];

    return skills.map((skill) => {
      const level =
        typeof skill === "string"
          ? "Beginner"
          : skill.level || "Beginner";

      const name =
        typeof skill === "string"
          ? skill
          : skill.name || "Unknown Skill";

      return {
        name,
        level,
        score: getSkillScore(level),
      };
    });
  }, [profile]);

  // Calculate average skill score
  const averageSkillScore = useMemo(() => {
    if (skillData.length === 0) return 0;

    const total = skillData.reduce(
      (sum, skill) => sum + skill.score,
      0
    );

    return Math.round(total / skillData.length);
  }, [skillData]);

  // Calculate average assessment score
  const averageAssessmentScore = useMemo(() => {
    if (!Array.isArray(assessmentHistory) || assessmentHistory.length === 0) {
      return 0;
    }

    const validResults = assessmentHistory.filter(
      (item) => typeof item.score === "number"
    );

    if (validResults.length === 0) return 0;

    const total = validResults.reduce(
      (sum, item) => sum + item.score,
      0
    );

    return Math.round(total / validResults.length);
  }, [assessmentHistory]);

  // Calculate overall career readiness
  const readinessScore = useMemo(() => {
    if (assessmentHistory.length === 0) {
      return averageSkillScore;
    }

    return Math.round(
      averageSkillScore * 0.6 +
      averageAssessmentScore * 0.4
    );
  }, [
    averageSkillScore,
    averageAssessmentScore,
    assessmentHistory,
  ]);

  // Identify strengths and skill gaps
  const strengths = skillData.filter(
    (skill) => skill.score >= 60
  );

  const skillGaps = skillData.filter(
    (skill) => skill.score < 60
  );

  // Calculate how well the student's skills match each career
  const recommendedCareers = useMemo(() => {
    return careerRoles
      .map((career) => {
        const matchedSkills = career.skills.filter(
          (requiredSkill) =>
            skillData.some(
              (studentSkill) =>
                studentSkill.name.toLowerCase() ===
                requiredSkill.toLowerCase()
            )
        );

        const matchPercentage = Math.round(
          (matchedSkills.length / career.skills.length) * 100
        );

        return {
          ...career,
          matchedSkills,
          matchPercentage,
        };
      })
      .sort(
        (a, b) => b.matchPercentage - a.matchPercentage
      );
  }, [skillData]);

// Use Python backend results when available
const displayedReadiness = apiAnalysis
  ? apiAnalysis.career_readiness
  : readinessScore;

const displayedStrengths = apiAnalysis
  ? apiAnalysis.strengths.map((name) =>
      skillData.find(
        (skill) => skill.name.toLowerCase() === name.toLowerCase()
      ) || { name, level: "Intermediate", score: 60 }
    )
  : strengths;

const displayedGaps = apiAnalysis
  ? apiAnalysis.improvement_areas.map((name) =>
      skillData.find(
        (skill) => skill.name.toLowerCase() === name.toLowerCase()
      ) || { name, level: "Beginner", score: 35 }
    )
  : skillGaps;

const displayedCareers = apiAnalysis
  ? apiAnalysis.career_recommendations.map((item) => {
      const original = careerRoles.find(
        (role) => role.title.toLowerCase() === item.career.toLowerCase()
      );

      return {
        ...(original || {}),
        title: item.career,
        matchPercentage: item.match_percentage,
        matchedSkills: item.matched_skills,
        missingSkills: item.missing_skills,
        skills: [
          ...item.matched_skills,
          ...item.missing_skills,
        ],
      };
    })
  : recommendedCareers;


  const getReadinessLabel = () => {
    if (readinessScore >= 75) return "Strong";
    if (readinessScore >= 50) return "Developing";
    return "Needs Improvement";
  };

  const getReadinessDescription = () => {
    if (readinessScore >= 75) {
      return "Your current skill profile shows a good foundation for your selected career direction.";
    }

    if (readinessScore >= 50) {
      return "You have a developing foundation. Strengthening a few important skills can improve your career readiness.";
    }

    return "Start by building your technical foundation and completing assessments to understand your current strengths.";
  };

  return (
    <div className="career-analysis-page">
      <div className="career-disclaimer">
  <BrainCircuit size={16} />
  {apiLoading
    ? "Analyzing your profile with CareerIQ AI..."
    : apiError
    ? "Backend unavailable. Showing local analysis."
    : "Career analysis powered by the Python backend."}
</div>

      {/* PAGE HEADER */}
      <div className="career-page-header">
        <div>
          <div className="career-eyebrow">
            <Sparkles size={16} />
            AI-POWERED INSIGHTS
          </div>

          <h1>Career Analysis</h1>

          <p>
            Understand your skills, identify gaps, and explore
            career paths that match your current profile.
          </p>
        </div>

        <div className="career-header-icon">
          <BrainCircuit size={35} />
        </div>
      </div>

      {/* READINESS SCORE */}
      <div className="career-overview-grid">

        <div className="career-readiness-card">
          <div className="career-card-top">
            <div>
              <span className="career-card-label">
                CAREER READINESS SCORE
              </span>

              <h2>{displayedReadiness}%</h2>

              <span className="career-status">
                {getReadinessLabel()}
              </span>
            </div>

            <div className="career-score-icon">
              <Target size={25} />
            </div>
          </div>

          <div className="career-progress-track">
            <div
              className="career-progress-fill"
              style={{
                width: `${displayedReadiness}%`,
                background: getScoreColor(readinessScore),
              }}
            />
          </div>

          <p>{getReadinessDescription()}</p>
        </div>

        <div className="career-stat-card">
          <div className="career-stat-icon purple">
            <Code2 size={23} />
          </div>

          <span className="career-card-label">
            SKILLS ADDED
          </span>

          <h2>{skillData.length}</h2>

          <p>Skills in your profile</p>
        </div>

        <div className="career-stat-card">
          <div className="career-stat-icon blue">
            <ClipboardList size={23} />
          </div>

          <span className="career-card-label">
            ASSESSMENTS
          </span>

          <h2>{assessmentHistory.length}</h2>

          <p>Completed assessments</p>
        </div>

      </div>

      {/* PROFILE INSIGHTS */}
      <div className="career-section">

        <div className="career-section-heading">
          <div>
            <h2>Profile Insights</h2>
            <p>
              A summary of your current skills and assessment
              performance.
            </p>
          </div>
        </div>

        <div className="career-insights-grid">

          <div className="career-insight-card">
            <div className="career-insight-heading">
              <div className="career-insight-icon">
                <Code2 size={20} />
              </div>

              <div>
                <h3>Skill Strength</h3>
                <p>Average skill level</p>
              </div>
            </div>

            <div className="career-insight-number">
              {averageSkillScore}%
            </div>

            <div className="career-progress-track">
              <div
                className="career-progress-fill"
                style={{
                  width: `${averageSkillScore}%`,
                }}
              />
            </div>
          </div>

          <div className="career-insight-card">
            <div className="career-insight-heading">
              <div className="career-insight-icon blue">
                <ClipboardList size={20} />
              </div>

              <div>
                <h3>Assessment Performance</h3>
                <p>Average assessment score</p>
              </div>
            </div>

            <div className="career-insight-number">
              {averageAssessmentScore}%
            </div>

            <div className="career-progress-track">
              <div
                className="career-progress-fill blue-fill"
                style={{
                  width: `${averageAssessmentScore}%`,
                }}
              />
            </div>
          </div>

        </div>
      </div>

      {/* SKILL ANALYSIS */}
      <div className="career-section">

        <div className="career-section-heading">
          <div>
            <h2>Skill Analysis</h2>
            <p>
              Your current skill levels based on the information
              entered in your profile.
            </p>
          </div>
        </div>

        {skillData.length === 0 ? (
          <div className="career-empty-state">
            <Code2 size={35} />

            <h3>No skills added yet</h3>

            <p>
              Add your technical skills in My Profile to see
              your skill analysis here.
            </p>
          </div>
        ) : (
          <div className="career-skills-container">
            {skillData.map((skill, index) => (
              <div
                className="career-skill-row"
                key={`${skill.name}-${index}`}
              >
                <div className="career-skill-info">
                  <div>
                    <h4>{skill.name}</h4>
                    <span>{skill.level}</span>
                  </div>

                  <strong>{skill.score}%</strong>
                </div>

                <div className="career-progress-track">
                  <div
                    className="career-progress-fill"
                    style={{
                      width: `${skill.score}%`,
                      background: getScoreColor(skill.score),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* STRENGTHS AND GAPS */}
      <div className="career-strength-grid">

        <div className="career-strength-card">

          <div className="career-strength-heading">
            <div className="career-strength-icon">
              <CheckCircle2 size={21} />
            </div>

            <div>
              <h3>Your Strengths</h3>
              <p>Skills at intermediate level or above</p>
            </div>
          </div>

          {displayedStrengths.length === 0 ? (
            <p className="career-empty-text">
              No strengths identified yet. Add or improve your
              skills in your profile.
            </p>
          ) : (
            <div className="career-tag-list">
              {displayedStrengths.map((skill, index) => (
                <span key={`${skill.name}-${index}`}>
                  <CheckCircle2 size={14} />
                  {skill.name}
                </span>
              ))}
            </div>
          )}

        </div>

        <div className="career-gap-card">

          <div className="career-strength-heading">
            <div className="career-gap-icon">
              <AlertCircle size={21} />
            </div>

            <div>
              <h3>Areas to Improve</h3>
              <p>Skills currently at beginner level</p>
            </div>
          </div>

          {displayedGaps.length === 0 ? (
            <p className="career-empty-text">
              No skill gaps identified from your current profile.
            </p>
          ) : (
            <div className="career-tag-list gap-tags">
              {displayedGaps.map((skill, index) => (
                <span key={`${skill.name}-${index}`}>
                  <AlertCircle size={14} />
                  {skill.name}
                </span>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* CAREER RECOMMENDATIONS */}
      <div className="career-section">

        <div className="career-section-heading">
          <div>
            <h2>Recommended Career Paths</h2>
            <p>
              Career roles ranked by the skills currently listed
              in your profile.
            </p>
          </div>

          <div className="career-recommendation-label">
            <Sparkles size={15} />
            Career Matches
          </div>
        </div>

        <div className="career-recommendations-grid">

          {displayedCareers.map((career, index) => {
            const Icon = career.icon || BriefcaseBusiness;

            return (
              <div
                className="career-recommendation-card"
                key={career.title}
              >

                <div className="career-recommendation-top">
                  <div className="career-role-icon">
                    <Icon size={23} />
                  </div>

                  {index === 0 && (
                    <span className="career-top-match">
                      Top Match
                    </span>
                  )}
                </div>

                <h3>{career.title}</h3>

                <p>{career.description}</p>

                <div className="career-match-area">
                  <div className="career-match-info">
                    <span>Skill coverage</span>
                    <strong>{career.matchPercentage}%</strong>
                  </div>

                  <div className="career-progress-track">
                    <div
                      className="career-progress-fill"
                      style={{
                        width: `${career.matchPercentage}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="career-required-skills">
                  <span>Required skills</span>

                  <div className="career-tag-list">
                    {career.skills.map((skill) => {
                      const matched =
                        career.matchedSkills.includes(skill);

                      return (
                        <span
                          className={
                            matched
                              ? "career-required-tag matched"
                              : "career-required-tag"
                          }
                          key={skill}
                        >
                          {matched && (
                            <CheckCircle2 size={12} />
                          )}
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>

              </div>
            );
          })}

        </div>

        <p className="career-disclaimer">
          <Lightbulb size={16} />
          These recommendations use rule-based skill matching.
          They are preliminary indicators, not predictions of
          employment or guaranteed career outcomes.
        </p>

      </div>

      {/* ASSESSMENT HISTORY */}
      <div className="career-section">

        <div className="career-section-heading">
          <div>
            <h2>Assessment History</h2>
            <p>
              Review your previous assessment results.
            </p>
          </div>
        </div>

        {assessmentHistory.length === 0 ? (
          <div className="career-empty-state">
            <ClipboardList size={35} />

            <h3>No assessment history</h3>

            <p>
              Complete an assessment to see your results and
              performance here.
            </p>
          </div>
        ) : (
          <div className="career-history-list">

            {assessmentHistory.map((result, index) => (
              <div
                className="career-history-item"
                key={result.id || index}
              >

                <div className="career-history-icon">
                  <Award size={21} />
                </div>

                <div className="career-history-details">
                  <h4>
                    {result.title ||
                      result.name ||
                      `Assessment ${index + 1}`}
                  </h4>

                  <p>
                    {result.date
                      ? new Date(result.date).toLocaleDateString()
                      : "Completed assessment"}
                  </p>
                </div>

                <div className="career-history-score">
                  <strong>{result.score ?? 0}%</strong>
                  <span>Score</span>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* FINAL CAREER TIP */}
      <div className="career-tip-card">
        <div className="career-tip-icon">
          <Lightbulb size={25} />
        </div>

        <div>
          <h3>Your Next Step</h3>

          <p>
            Keep your profile updated, complete more assessments,
            and work on the skills required for your preferred
            career path. Consistent learning and practical
            projects will help strengthen your career profile.
          </p>
        </div>
      </div>

    </div>
  );
}

export default CareerAnalysis;
