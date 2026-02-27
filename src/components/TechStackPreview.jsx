import { Link } from "react-router-dom"
import { FaJava, FaGitAlt, FaCloud, FaBrain, FaPlus } from "react-icons/fa"
import { SiPython, SiMysql, SiTensorflow, SiGooglecloud } from "react-icons/si"

function TechStackPreview() {
  const techItems = [
    {
      name: "Python",
      description: "Core language for scripting, automation, and AI workflows.",
      icon: <SiPython />,
    },
    {
      name: "My SQL",
      description: "Relational database for structured, reliable data storage.",
      icon: <SiMysql />,
    },
    {
      name: "TensorFlow",
      description: "Machine learning framework for building and serving models.",
      icon: <SiTensorflow />,
    },
    {
      name: "Google Cloud Platform",
      description: "Cloud platform for deployment, storage, and ML services.",
      icon: <SiGooglecloud />,
    },
    {
      name: "Java",
      description: "Versatile language for backend systems and applications.",
      icon: <FaJava />,
    },
    {
      name: "Git",
      description: "Version control system for collaborative development.",
      icon: <FaGitAlt />,
    },
    {
      name: "Claude Code",
      description: "AI assistant for reasoning, coding, and content workflows.",
      icon: <FaBrain />,
    },
  ]

  return (
    <section id="tech-stack" className="tech-preview">
      <h2 className="section-title">
        Tech <span>Stack</span>
      </h2>
      <p className="tech-subtitle">
        I'm proficient in a range of modern technologies that empower me to build
        highly functional solutions. These are some of my main technologies.
      </p>

      <div className="tech-grid">
        {techItems.map((tech) => (
          <article className="tech-card" key={tech.name}>
            <div className="tech-icon-box">
              <span className="tech-icon">{tech.icon}</span>
            </div>
            <h3>{tech.name}</h3>
            <p>{tech.description}</p>
          </article>
        ))}

        <article className="tech-card explore-card">
          <div className="tech-icon-box">
            <span className="tech-icon">
              <FaPlus />
            </span>
          </div>
          <h3>View All Skills</h3>
          <p>Explore my full tech stack organized by categories.</p>
          <Link to="/full-tech-stack" className="explore-btn">
            Explore {"->"}
          </Link>
        </article>
      </div>
    </section>
  )
}

export default TechStackPreview
