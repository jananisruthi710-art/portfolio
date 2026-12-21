
function Projects() {
  return (
    <section className="projects-section">

      <h2 className="section-heading">My Projects</h2>

      <p className="section-description">
        Some of the projects I have worked on.
      </p>

      <div className="projects-grid">

        {/* PROJECT 1 */}
        <div className="project-card">

          <div className="project-number">01</div>

          <h3>Healzo AI Smart Healthcare Platform</h3>

          <p>
            An AI-powered healthcare platform designed to
            simplify healthcare services through prescription
            analysis, lab report analysis and AI chatbot support.
          </p>

          <div className="project-tags">
            <span>React.js</span>
            <span>Node.js</span>
            <span>Ollama</span>
            <span>AI</span>
          </div>
          <div className="project-links">
  <a
    href="https://healix-ai-nine.vercel.app/"
    target="_blank"
    rel="noreferrer"
  >
    Live Demo
  </a>

  <a
    href="https://github.com/jananisruthi710-art/Healix-AI"
    target="_blank"
    rel="noreferrer"
  >
    GitHub
  </a>
</div>

        </div>

                {/* PROJECT 2 */}
        <div className="project-card">

          <div className="project-number">02</div>

          <h3>TN House Price Prediction</h3>

          <p>
            A machine learning project that predicts Tamil Nadu
            house prices based on location, square feet and BHK,
            deployed live using Streamlit.
          </p>

          <div className="project-tags">
            <span>Python</span>
            <span>Scikit-learn</span>
            <span>Streamlit</span>
            <span>Machine Learning</span>
          </div>

          <div className="project-links">
            <a
              href="https://tn-house-prediction-d7trdmqsfever5mvh4iejl.streamlit.app/"
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/jananisruthi710-art/Tn-house-prediction"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* PROJECT 3 */}
        <div className="project-card">

          <div className="project-number">03</div>

          <h3>Personal Portfolio Website</h3>

          <p>
            A responsive personal portfolio website to
            showcase my technical skills, educational
            background and projects.
          </p>

          <div className="project-tags">
            <span>React.js</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>

        </div>
        <div className="project-card">
  <span className="project-number">04</span>
  <h3>Healix AI Smart Healthcare Platform </h3>
  <p>
    AI-powered health assistant web app with a chat interface,
    built using React and a local Ollama model.
  </p>

  <div className="project-tags">
    <span>React</span>
    <span>Vite</span>
    <span>Node.js</span>
    <span>Ollama</span>
  </div>

  <div className="project-links">
    <a
      href="https://healix-ai-nine.vercel.app/"
      target="_blank"
      rel="noreferrer"
    >
      Live Demo
    </a>

    <a
      href="https://github.com/jananisruthi710-art/Healix-AI"
      target="_blank"
      rel="noreferrer"
    >
      GitHub
    </a>
  </div>
</div>

      </div>
    </section>
  );
}

export default Projects;
