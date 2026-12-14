import { useEffect, useState } from "react";
import "./App.css";
import Chatbot from "./Chatbot";

const projects = [
  {
    name: "KnowledgeMind AI",
    type: "Enterprise RAG System",
    description:
      "A document intelligence application using retrieval-augmented generation, vector search, and Azure OpenAI.",
    tech: ["Python", "LangChain", "FAISS", "Azure OpenAI"],
  },
  {
    name: "AgentResearch AI",
    type: "Multi-Agent Research",
    description:
      "An AI research platform exploring agent collaboration, task planning, and automated information gathering.",
    tech: ["Python", "AI Agents", "LangGraph"],
  },
  {
    name: "VoiceDesk AI",
    type: "Voice AI Assistant",
    description:
      "A voice receptionist project combining conversational AI and automated customer interactions.",
    tech: ["Python", "Voice AI", "Streamlit"],
  },
];

const skills = [
  "Python",
  "SQL",
  "Generative AI",
  "Agentic AI",
  "LangChain",
  "LangGraph",
  "CrewAI",
  "RAG",
  "Graph RAG",
  "Azure OpenAI",
  "FAISS",
  "Qdrant",
  "FastAPI",
  "Streamlit",
  "Docker",
  "n8n",
  "MCP",
  "GitHub Actions",
];

export default function App() {
  return (
    <div className="site">
      <header className="navbar">
        <a className="logo" href="#home">
          SR<span>.</span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-button" href="#contact">
          Let's Connect ↗
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              BUILDING INTELLIGENT SYSTEMS
            </div>

            <p className="hero-intro">HELLO, I'M</p>

            <h1>
              SAI <span>REDDY.</span>
            </h1>

            <h2>
              Generative AI Engineer
              <br />
              <span>Agentic AI & Automation Developer</span>
            </h2>

            <p className="hero-description">
              I build intelligent AI applications, autonomous agents,
              retrieval-augmented generation systems, and automation workflows
              that turn complex problems into practical solutions.
            </p>

            <div className="hero-actions">
              <a
                className="secondary-button"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
               View Resume ↗
              </a>
              <a className="primary-button" href="#projects">
                Explore My Work <span>↗</span>
              </a>

              <a className="secondary-button" href="#contact">
                Contact Me
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>AI</strong>
                <span>Engineering</span>
              </div>
              <div>
                <strong>RAG</strong>
                <span>Applications</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Automation Focus</span>
              </div>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>
            <div className="art-core">
              <span>SR</span>
              <small>AI ENGINEER</small>
            </div>
            <div className="floating-tag tag-one">GEN AI</div>
            <div className="floating-tag tag-two">RAG</div>
            <div className="floating-tag tag-three">AGENTS</div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-heading">
            <p className="section-label">01 / INTRODUCTION</p>
            <h2>
              Engineering the <span>future of AI.</span>
            </h2>
          </div>

          <p className="about-text">
            I'm Sai Reddy, an aspiring Generative AI and Agentic AI Engineer
            focused on building practical AI-powered products. My work explores
            enterprise RAG, multi-agent systems, voice AI, intelligent
            automation, and cloud-based AI applications.
          </p>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <p className="section-label">02 / TECHNICAL EXPERTISE</p>
            <h2>
              My technology <span>stack.</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-chip" key={skill}>
                <span className="skill-dot"></span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p className="section-label">03 / SELECTED WORK</p>
            <h2>
              Featured <span>projects.</span>
            </h2>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-top">
                  <span>PROJECT 0{index + 1}</span>
                  <span>↗</span>
                </div>

                <div className="project-icon">
                  {index === 0 ? "◇" : index === 1 ? "✳" : "◉"}
                </div>

                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <a
            className="github-link"
            href="https://github.com/saireddy1916"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore all projects on GitHub ↗
          </a>
        </section>
        <GitHubProjects />
        <section className="section contact" id="contact">
          <p className="section-label">04 / GET IN TOUCH</p>
          <h2>
            Let's build something <span>remarkable.</span>
          </h2>

          <p>
            Interested in AI engineering, intelligent automation, or
            collaborating on an innovative project? Let's connect.
          </p>

          <div className="contact-actions">
             <a
              href="https://www.linkedin.com/in/venkata-siva-sai-reddy-0a3744377/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            {/* EMAIL BUTTON */}
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=saireddythippireddy74@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  ✉ Email Me ↗
</a>

{/* CONTACT NUMBER BUTTON */}
<a href="tel:+916302723957">
  ☎ +91 6302723957
</a>

{/* COPY EMAIL BUTTON */}
<button
  type="button"
  onClick={() => {
    navigator.clipboard.writeText("saireddythippireddy74@gmail.com");
    alert("Email copied!");
  }}
>
  Copy Email
</button>

{/* COPY PHONE NUMBER BUTTON */}
<button
  type="button"
  onClick={() => {
    navigator.clipboard.writeText("+916302723957");
    alert("Phone number copied!");
  }}
>
  Copy Phone Number
</button> 
             </a>
             <a
              href="https://github.com/saireddy1916"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Sai Reddy</span>
        <span>Designed with purpose. Built with React.</span>
      </footer>
      <Chatbot />
    </div>
  );
}

function GitHubProjects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRepositories() {
      try {
        const response = await fetch(
          "https://api.github.com/users/saireddy1916/repos?per_page=100&sort=updated"
        );

        if (!response.ok) {
          throw new Error("Unable to load GitHub repositories");
        }

        const data = await response.json();

        setRepos(
          data
            .filter((repo) => !repo.fork)
            .slice(0, 9)
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadRepositories();
  }, []);

  return (
    <section className="section" id="github">
      <div className="section-heading">
        <p className="section-label">04 / LIVE GITHUB</p>
        <h2>
          Explore my <span>repositories.</span>
        </h2>
      </div>

      {loading && <p>Loading GitHub projects...</p>}

      {error && <p>{error}</p>}

      <div className="projects-grid">
        {repos.map((repo) => (
          <article className="project-card" key={repo.id}>
            <div className="project-top">
              <span>GITHUB REPOSITORY</span>
              <span>↗</span>
            </div>

            <div className="project-icon">{"</>"}</div>

            <h3>{repo.name}</h3>

            <p className="project-description">
              {repo.description || "Explore the source code on GitHub."}
            </p>

            <div className="project-tech">
              {repo.language && <span>{repo.language}</span>}
              <span>★ {repo.stargazers_count}</span>
            </div>

            <a
              className="github-link"
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Repository ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}