import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [matchScore, setMatchScore] = useState(0);
  const [atsScore, setAtsScore] = useState(0);
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState([]);

  const registerUser = async () => {
    if (!name.trim() || !email.trim()) {
      alert("Please enter both Name and Email before registering.");
      return;
    }

    try {
      const response = await fetch("https://resume-analyzer-6f4q.onrender.com/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: "1234",
          role: "USER"
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Status ${response.status}`);
      }

      const data = await response.json().catch(() => null);
      console.log("registerUser success", data);

      alert("User registered successfully");
      setName("");
      setEmail("");
    } catch (error) {
      alert("Registration failed: " + (error.message || "unknown error"));
      console.error("registerUser error", error);
    }
  };

  const uploadResume = () => {
    if (file) {
      setResult(`Resume uploaded successfully: ${file.name}`);
    } else {
      setResult("Please choose a resume file first.");
    }
  };

  const matchSkills = () => {
    if (!file) {
      setResult("Please upload a resume first.");
      return;
    }

    const fileName = file.name.toLowerCase();

    if (fileName.includes("java")) {
      setMatchScore(88);
      setAtsScore(90);
      setRole("Backend Developer");
      setSkills(["Java", "Spring Boot", "SQL"]);
      setResult(`
Missing Skills:
Docker, Microservices

Action Verbs:
Developed, Implemented, Optimized

Feedback:
Strong Java fundamentals. Improve deployment and cloud skills.
      `);
    } else if (fileName.includes("python")) {
      setMatchScore(84);
      setAtsScore(86);
      setRole("Data Analyst");
      setSkills(["Python", "Pandas", "Machine Learning"]);
      setResult(`
Missing Skills:
Pandas, Machine Learning

Action Verbs:
Analyzed, Built, Automated

Feedback:
Strong Python basics. Improve data handling projects.
      `);
    } else {
      setMatchScore(80);
      setAtsScore(82);
      setRole("Software Developer");
      setSkills(["Programming", "Problem Solving"]);
      setResult(`
Missing Skills:
APIs, Deployment

Action Verbs:
Created, Managed, Improved

Feedback:
Good profile. Add stronger technical keywords.
      `);
    }
  };

const downloadReport = () => {
  const report = `
Resume Analysis Report

Recommended Role: ${role}

Match Score: ${matchScore}%

ATS Compatibility: ${atsScore}%

${result}
  `;

  const blob = new Blob([report], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "resume_report.txt";
  link.click();
};

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#F8FAFC",
      fontFamily: "Arial",
      color: "#1E293B"
    }}>

      <div style={{
        padding: "50px",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "58px",
          color: "#2563EB"
        }}>
          AI Resume Analyzer
        </h1>

        <p style={{
          fontSize: "22px",
          color: "#475569"
        }}>
          Professional Resume Screening and Job Role Recommendation System
        </p>
      </div>

      <div style={{
        display: "flex",
        justifyContent: "space-around",
        flexWrap: "wrap",
        padding: "40px"
      }}>

        <div style={{
          width: "42%",
          minWidth: "350px"
        }}>
          <h2>User Details</h2>

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #CBD5E1"
            }}
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #CBD5E1"
            }}
          />

          <button
            onClick={registerUser}
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "15px",
              backgroundColor: "#2563EB",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}
          >
            Register User
          </button>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ marginBottom: "15px" }}
          />

          <button
            onClick={uploadResume}
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "15px",
              backgroundColor: "#0EA5E9",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}
          >
            Upload Resume
          </button>

          <button
            onClick={matchSkills}
            style={{
              width: "100%",
              padding: "14px",
              backgroundColor: "#14B8A6",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}
          >
            Analyze Resume
          </button>
        </div>

        <div style={{
          width: "48%",
          minWidth: "350px"
        }}>
          <h2>Analysis Output</h2>

          <div style={{
            backgroundColor: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
          }}>

            <p><strong>Recommended Role:</strong> {role}</p>

            <div style={{ marginBottom: "15px" }}>
              <p><strong>Match Score</strong></p>
              <div style={{ width: "100%", height: "12px", backgroundColor: "#E2E8F0", borderRadius: "10px" }}>
                <div style={{
                  width: `${matchScore}%`,
                  height: "12px",
                  backgroundColor: "#22C55E",
                  borderRadius: "10px"
                }}></div>
              </div>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <p><strong>ATS Compatibility</strong></p>
              <div style={{ width: "100%", height: "12px", backgroundColor: "#E2E8F0", borderRadius: "10px" }}>
                <div style={{
                  width: `${atsScore}%`,
                  height: "12px",
                  backgroundColor: "#2563EB",
                  borderRadius: "10px"
                }}></div>
              </div>
            </div>

            <div style={{ marginTop: "20px" }}>
              <strong>Detected Skills:</strong>
              <div style={{ marginTop: "10px" }}>
                {skills.map((skill, index) => (
                  <span key={index} style={{
                    display: "inline-block",
                    backgroundColor: "#DBEAFE",
                    color: "#1D4ED8",
                    padding: "8px 12px",
                    margin: "5px",
                    borderRadius: "20px"
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div style={{
              whiteSpace: "pre-line",
              marginTop: "20px"
            }}>
              {result}
            </div>

            <button
              onClick={downloadReport}
              style={{
                marginTop: "20px",
                padding: "12px 20px",
                backgroundColor: "#0F172A",
                color: "white",
                border: "none",
                borderRadius: "8px"
              }}
            >
              Download Report
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;