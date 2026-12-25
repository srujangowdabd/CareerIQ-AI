
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  BriefcaseBusiness,
  MapPin,
  Clock,
  Bookmark,
  BookmarkCheck,
  Target,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Filter,
  X,
} from "lucide-react";

const jobData = [
  {
    id: 1,
    title: "Junior Machine Learning Engineer",
    company: "TechNova AI",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4–7 LPA",
    skills: ["Python", "Machine Learning", "SQL", "Statistics"],
    description:
      "Work with machine learning models, prepare datasets, and develop intelligent applications.",
    applyUrl: "https://www.linkedin.com/jobs/",
  },
  {
    id: 2,
    title: "Data Analyst",
    company: "DataSphere",
    location: "Remote",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹3–5 LPA",
    skills: ["Python", "SQL", "Excel", "Data Visualization"],
    description:
      "Analyze datasets, build dashboards, and communicate business insights.",
    applyUrl: "https://www.linkedin.com/jobs/",
  },
  {
    id: 3,
    title: "AI Engineer Intern",
    company: "FutureAI Labs",
    location: "Bengaluru, India",
    type: "Internship",
    experience: "Internship",
    salary: "₹15K–25K/month",
    skills: ["Python", "Machine Learning", "Deep Learning", "APIs"],
    description:
      "Assist in building AI-powered applications and experimenting with modern AI models.",
    applyUrl: "https://www.linkedin.com/jobs/",
  },
  {
    id: 4,
    title: "Python Developer",
    company: "CodeCraft Solutions",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹3–6 LPA",
    skills: ["Python", "SQL", "APIs", "Git"],
    description:
      "Develop backend applications, integrate APIs, and work with databases.",
    applyUrl: "https://www.linkedin.com/jobs/",
  },
  {
    id: 5,
    title: "Deep Learning Intern",
    company: "NeuralWorks",
    location: "Remote",
    type: "Internship",
    experience: "Internship",
    salary: "₹10K–20K/month",
    skills: ["Python", "Deep Learning", "Machine Learning", "PyTorch"],
    description:
      "Explore neural networks, train deep learning models, and support AI research.",
    applyUrl: "https://www.linkedin.com/jobs/",
  },
  {
    id: 6,
    title: "Junior Data Scientist",
    company: "Insight Analytics",
    location: "Pune, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4–8 LPA",
    skills: ["Python", "Statistics", "Machine Learning", "SQL"],
    description:
      "Use statistical analysis and machine learning to solve data-driven problems.",
    applyUrl: "https://www.linkedin.com/jobs/",
  },
];

function getStudentSkills() {
  try {
    const profile = JSON.parse(
      localStorage.getItem("careeriq_student_profile") || "{}"
    );

    return Array.isArray(profile.skills)
      ? profile.skills.map((skill) =>
          typeof skill === "string" ? skill : skill.name
        ).filter(Boolean)
      : [];
  } catch {
    return [];
  }
}

function JobMatching() {
    const [backendMatches, setBackendMatches] = useState([]);
const [backendLoading, setBackendLoading] = useState(false);
const [backendError, setBackendError] = useState("");
useEffect(() => {
  const fetchJobMatches = async () => {
    try {
      setBackendLoading(true);
      setBackendError("");

      const profile = JSON.parse(
        localStorage.getItem("careeriq_student_profile") || "{}"
      );

      const skills = {};

      (Array.isArray(profile.skills) ? profile.skills : []).forEach(
        (skill) => {
          const name =
            typeof skill === "string" ? skill : skill.name;

          const level =
            typeof skill === "string"
              ? "Beginner"
              : skill.level || "Beginner";

          if (name) skills[name] = level;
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
        throw new Error("Unable to fetch backend job matches.");
      }

      const result = await response.json();
      setBackendMatches(result.career_recommendations || []);
    } catch (error) {
      setBackendError(error.message);
    } finally {
      setBackendLoading(false);
    }
  };

  fetchJobMatches();
}, []);
  const [studentSkills] = useState(getStudentSkills);
  const [search, setSearch] = useState("");
  const [experience, setExperience] = useState("All");
  const [jobType, setJobType] = useState("All");
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("careeriq_saved_jobs") || "[]"
      );
    } catch {
      return [];
    }
  });
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const jobsWithMatches = useMemo(() => {
    return jobData.map((job) => {
      const matchedSkills = job.skills.filter((required) =>
        studentSkills.some(
          (student) =>
            student.toLowerCase() === required.toLowerCase()
        )
      );

      const missingSkills = job.skills.filter(
        (required) => !matchedSkills.includes(required)
      );

      const match = Math.round(
        (matchedSkills.length / job.skills.length) * 100
      );

      return {
        ...job,
        matchedSkills,
        missingSkills,
        match,
      };
    });
  }, [studentSkills]);
  
  const filteredJobs = jobsWithMatches
    .filter((job) => {
      const query = search.toLowerCase();

      const matchesSearch =
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(query)
        );

      const matchesExperience =
        experience === "All" || job.experience === experience;

      const matchesType =
        jobType === "All" || job.type === jobType;

      const matchesSaved =
        !showSavedOnly || savedJobs.includes(job.id);

      return (
        matchesSearch &&
        matchesExperience &&
        matchesType &&
        matchesSaved
      );
    })
    .sort((a, b) => b.match - a.match);


  const toggleSave = (id) => {
    const updated = savedJobs.includes(id)
      ? savedJobs.filter((jobId) => jobId !== id)
      : [...savedJobs, id];

    setSavedJobs(updated);

    localStorage.setItem(
      "careeriq_saved_jobs",
      JSON.stringify(updated)
    );
  };

  const averageMatch =
    jobsWithMatches.length > 0
      ? Math.round(
          jobsWithMatches.reduce((sum, job) => sum + job.match, 0) /
            jobsWithMatches.length
        )
      : 0;

  return (
    <div className="job-page">

      <div className="job-page-header">
        <div>
          <span className="job-eyebrow">
            <Sparkles size={15} /> CAREER OPPORTUNITY CENTER
          </span>
          <h1>Job Matching</h1>
          <p>
            Discover opportunities that match your skills and career goals.
          </p>
        </div>

        <div className="job-header-icon">
          <BriefcaseBusiness size={34} />
        </div>
      </div>

      <div className="job-stats-grid">
        <div className="job-stat-card">
          <span>Available Opportunities</span>
          <h2>{jobData.length}</h2>
          <p>Sample job listings</p>
        </div>

        <div className="job-stat-card">
          <span>Average Skill Match</span>
          <h2>{averageMatch}%</h2>
          <p>Across listed opportunities</p>
        </div>

        <div className="job-stat-card">
          <span>Saved Jobs</span>
          <h2>{savedJobs.length}</h2>
          <p>Your bookmarked opportunities</p>
        </div>
      </div>

      <div className="job-search-panel">
        <div className="job-search-box">
          <Search size={19} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job title, company or skill..."
          />
          {search && (
            <button onClick={() => setSearch("")}>
              <X size={16} />
            </button>
          )}
        </div>

        <div className="job-filter-row">
          <div className="job-filter">
            <Filter size={16} />
            <select
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              <option value="All">All experience levels</option>
              <option value="Entry Level">Entry Level</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="job-filter">
            <BriefcaseBusiness size={16} />
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
            >
              <option value="All">All job types</option>
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <button
            className={`job-saved-filter ${showSavedOnly ? "active" : ""}`}
            onClick={() => setShowSavedOnly(!showSavedOnly)}
          >
            <Bookmark size={16} />
            Saved jobs ({savedJobs.length})
          </button>
        </div>
      </div>

      <div className="job-results-heading">
        <div>
          <h2>
            {showSavedOnly ? "Your Saved Jobs" : "Recommended Opportunities"}
          </h2>
          <p>{filteredJobs.length} opportunities found</p>
        </div>
      </div>

      <div className="job-listings">
        {filteredJobs.length === 0 ? (
          <div className="job-empty-state">
            <Search size={32} />
            <h3>No matching jobs found</h3>
            <p>Try changing your search or filters.</p>
            <button
              onClick={() => {
                setSearch("");
                setExperience("All");
                setJobType("All");
                setShowSavedOnly(false);
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <article className="job-card" key={job.id}>
              <div className="job-card-top">
                <div className="job-company-icon">
                  <BriefcaseBusiness size={22} />
                </div>

                <div className="job-title-area">
                  <h3>{job.title}</h3>
                  <strong>{job.company}</strong>
                </div>

                <div className="job-match-badge">
                  <Target size={15} />
                  {job.match}% match
                </div>

                <button
                  className="job-bookmark"
                  onClick={() => toggleSave(job.id)}
                  aria-label="Save job"
                >
                  {savedJobs.includes(job.id) ? (
                    <BookmarkCheck size={20} />
                  ) : (
                    <Bookmark size={20} />
                  )}
                </button>
              </div>

              <p className="job-description">{job.description}</p>

              <div className="job-meta">
                <span><MapPin size={14} /> {job.location}</span>
                <span><Clock size={14} /> {job.type}</span>
                <span>{job.experience}</span>
                <span>{job.salary}</span>
              </div>

              <div className="job-match-section">
                <div className="job-match-label">
                  <strong>Skill compatibility</strong>
                  <span>{job.match}%</span>
                </div>

                <div className="job-match-track">
                  <div style={{ width: `${job.match}%` }} />
                </div>
              </div>

              <div className="job-skills-section">
                <div className="job-skills-heading">
                  <CheckCircle2 size={15} />
                  Matching skills
                </div>

                <div className="job-skill-tags">
                  {job.matchedSkills.length > 0 ? (
                    job.matchedSkills.map((skill) => (
                      <span className="job-skill-matched" key={skill}>
                        <CheckCircle2 size={12} /> {skill}
                      </span>
                    ))
                  ) : (
                    <span className="job-no-skills">
                      No matching skills yet
                    </span>
                  )}
                </div>

                <div className="job-skills-heading missing-heading">
                  <AlertCircle size={15} />
                  Skills to develop
                </div>

                <div className="job-skill-tags">
                  {job.missingSkills.map((skill) => (
                    <span className="job-skill-missing" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="job-card-footer">
                <span>Sample opportunity · Verify details before applying</span>
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore jobs <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="job-disclaimer">
        <Sparkles size={17} />
        These are sample opportunities for demonstration. Match scores are
        calculated using the skills saved in your profile. They are not
        live vacancy data or employer-provided compatibility scores.
      </div>

    </div>
  );
}

export default JobMatching;
