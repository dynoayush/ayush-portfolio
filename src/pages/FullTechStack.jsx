import { Link } from "react-router-dom"
import {
  FaBrain,
  FaChartLine,
  FaCloud,
  FaCode,
  FaFilePdf,
  FaJava,
  FaLaptopCode,
  FaRobot,
  FaSearch,
  FaTerminal,
} from "react-icons/fa"
import {
  SiCplusplus,
  SiGit,
  SiGithub,
  SiGooglecloud,
  SiGooglecolab,
  SiHuggingface,
  SiIntellijidea,
  SiMysql,
  SiNumpy,
  SiOpenai,
  SiPandas,
  SiPycharm,
  SiPython,
  SiScikitlearn,
  SiSqlite,
  SiStreamlit,
  SiTensorflow,
  SiVercel,
} from "react-icons/si"
import { FaGoogle } from "react-icons/fa6"

const stackSections = [
  {
    title: "Programming Languages",
    description: "Core languages used to build scalable apps and ML systems.",
    items: [
      { name: "Python", icon: <SiPython /> },
      { name: "Java", icon: <FaJava /> },
      { name: "C++", icon: <SiCplusplus /> },
    ],
  },
  {
    title: "Deep Learning",
    description: "Neural-network focused workflows and architectures for AI development.",
    items: [
      { name: "TensorFlow", icon: <SiTensorflow /> },
      { name: "CNN", icon: <FaBrain /> },
      { name: "RNN", icon: <FaBrain /> },
      { name: "LSTM", icon: <FaBrain /> },
    ],
  },
  {
    title: "Machine Learning",
    description: "Practical ML tooling for experimentation, analysis, and production pipelines.",
    items: [
      { name: "Scikit-learn", icon: <SiScikitlearn /> },
      { name: "Pandas", icon: <SiPandas /> },
      { name: "NumPy", icon: <SiNumpy /> },
      { name: "Matplotlib", icon: <FaChartLine /> },
    ],
  },
  {
    title: "Computer Vision",
    description: "OCR and document understanding for real-world automation use cases.",
    items: [{ name: "Tesseract OCR", icon: <FaSearch /> }],
  },
  {
    title: "Data Processing",
    description: "Data extraction and transformation utilities for workflow automation.",
    items: [
      { name: "pdf2image", icon: <FaFilePdf /> },
      { name: "Regex", icon: <FaCode /> },
    ],
  },
  {
    title: "Databases",
    description: "Storage technologies used for structured and local persistence.",
    items: [
      { name: "MySQL", icon: <SiMysql /> },
      { name: "SQLite", icon: <SiSqlite /> },
    ],
  },
  {
    title: "Cloud & Deployment",
    description: "Cloud services and deployment platforms used in delivered projects.",
    items: [
      { name: "Azure", icon: <FaCloud /> },
      { name: "Google Cloud Platform", icon: <SiGooglecloud /> },
      { name: "Streamlit", icon: <SiStreamlit /> },
      { name: "HuggingFace", icon: <SiHuggingface /> },
      { name: "Vercel", icon: <SiVercel /> },
    ],
  },
  {
    title: "Version Control & Development Tools",
    description: "Daily development tools for coding, debugging, and collaboration.",
    items: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "VS Code", icon: <FaLaptopCode /> },
      { name: "Google Colab", icon: <SiGooglecolab /> },
      { name: "IntelliJ IDEA", icon: <SiIntellijidea /> },
      { name: "PyCharm", icon: <SiPycharm /> },
      { name: "Google Antigravity", icon: <FaCode /> },
    ],
  },
  {
    title: "AI Tools",
    description: "AI assistants and coding copilots used in ideation and development.",
    items: [
      { name: "GPT", icon: <SiOpenai /> },
      { name: "Gemini", icon: <FaGoogle /> },
      { name: "Claude", icon: <FaBrain /> },
      { name: "Lovable", icon: <FaRobot /> },
      { name: "Cursor", icon: <FaTerminal /> },
    ],
  },
]

function FullTechStack() {
  return (
    <div className="full-stack-page">
      <Link to="/" className="back-button">
        {"<-"} Back to Portfolio
      </Link>

      <h1 className="stack-title">
        My Complete <span>Tech Stack</span>
      </h1>
      <p className="stack-intro">
        A comprehensive overview of all technologies, frameworks, and tools I use,
        organized by category to show technical depth and practical delivery.
      </p>

      {stackSections.map((section) => (
        <section className="stack-section" key={section.title}>
          <h2>{section.title}</h2>
          <p className="stack-description">{section.description}</p>

          <div className="stack-grid">
            {section.items.map((item) => (
              <article key={item.name} className="stack-card">
                <div className="stack-icon-box">
                  <span className="stack-icon">{item.icon}</span>
                </div>
                <h3>{item.name}</h3>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default FullTechStack
