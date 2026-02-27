function Projects() {
  return (
    <section id="projects" data-aos="fade-up">
      <div className="container">
        <h2>Projects</h2>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>DocIntel</h3>
            <p>
              OCR-powered document intelligence system for automated
              classification and structured key-field extraction.
            </p>
            <a
              href="https://github.com/dynoayush/DocIntel"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Code
            </a>
          </div>

          <div className="skill-card">
            <h3>CineGraphAI</h3>
            <p>
              Semantic retrieval system using embeddings and vector
              database for intelligent transcript search.
            </p>
            <a
              href="https://github.com/dynoayush/CineGraphAI"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Code
            </a>
          </div>

          <div className="skill-card">
            <h3>Diesel Price Prediction</h3>
            <p>
              Stacked LSTM time-series forecasting model for directional
              trend prediction.
            </p>
            <a
              href="https://github.com/dynoayush/Diesel-Price-Prediction-using-RNN"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Code
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;
