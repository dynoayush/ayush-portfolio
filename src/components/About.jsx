function About() {
  return (
    <section id="about" className="about-section" data-aos="fade-up">
      <div className="container about-container">
        <h2 className="about-heading">
          About <span>Me</span>
        </h2>

        <div className="about-grid">
          <div className="about-image-wrap">
            <img src="/profile2.jpg" alt="Ayush Majumder" className="about-image" />
          </div>

          <div className="about-content">
            <h3>AI/ML Engineer and Python Developer</h3>

            <p>
             I’m an AI and Machine Learning focused developer specializing in Python based systems, deep learning models, and scalable backend applications. I build real world solutions from data processing pipelines to deployed AI systems, balancing performance, usability, and clean architecture. My experience includes NLP pipelines, OCR driven platforms, semantic search engines, and cloud integrated applications designed for reliability and efficiency. 
            </p>

            <p>
              I bring a product oriented mindset, developing practical and impactful solutions such as document intelligence systems, retrieval platforms, and time series forecasting models. I’m continuously advancing my expertise in AI, cloud technologies, and scalable system design while applying strong problem solving skills to deliver production ready software from concept to deployment.
            </p>

            <a
              href="/Ayush_Majumder_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="about-resume-btn"
            >
              View My Resume
            </a>

            <div className="about-meta">
              <div>
                <h4>Education</h4>
                <p>B.Tech Computer Science & Engineering</p>
                <p>ITER, SOA University</p>
              </div>
              <div>
                <h4>Location</h4>
                <p>Bhubaneswar, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
